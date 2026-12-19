from __future__ import annotations

import json
import os
import re
import shutil
import subprocess
import tempfile
from pathlib import Path
from datetime import timedelta

import streamlit as st

APP_DIR = Path(__file__).parent
WORKSPACE = Path(os.environ.get("NATIVITY_DUB_WORKSPACE", APP_DIR / "workspace"))
WORKSPACE.mkdir(parents=True, exist_ok=True)

CHARACTERS = ["Mary", "Joseph", "Shepherds", "Three Wise Men"]
DEFAULT_MODEL = "base"
NLLB_MODEL = "facebook/nllb-200-distilled-600M"


def run_cmd(args: list[str]) -> subprocess.CompletedProcess:
    return subprocess.run(args, check=True, capture_output=True, text=True)


def require_binary(name: str) -> str:
    path = shutil.which(name)
    if not path:
        raise RuntimeError(f"{name} was not found. Install it and restart the app.")
    return path


def safe_name(name: str) -> str:
    return re.sub(r"[^A-Za-z0-9_-]+", "_", name).strip("_").lower()


@st.cache_resource(show_spinner=False)
def load_asr(model_size: str):
    from faster_whisper import WhisperModel
    # CPU/int8 is the most conservative option for an 8 GB Apple Silicon Mac.
    return WhisperModel(model_size, device="cpu", compute_type="int8")


@st.cache_resource(show_spinner=False)
def load_translator():
    import torch
    from transformers import AutoTokenizer, AutoModelForSeq2SeqLM
    tokenizer = AutoTokenizer.from_pretrained(NLLB_MODEL)
    model = AutoModelForSeq2SeqLM.from_pretrained(
        NLLB_MODEL,
        torch_dtype=torch.float32,
        low_cpu_mem_usage=True,
    )
    model.eval()
    return tokenizer, model


def transcribe(video_path: Path, model_size: str):
    model = load_asr(model_size)
    segments, info = model.transcribe(
        str(video_path), language="en", vad_filter=True,
        beam_size=3, word_timestamps=False
    )
    rows = []
    for seg in segments:
        text = (seg.text or "").strip()
        if text:
            rows.append({"start": float(seg.start), "end": float(seg.end), "english": text, "marathi": ""})
    return rows, info


def translate_text(text: str) -> str:
    import torch
    tokenizer, model = load_translator()
    tokenizer.src_lang = "eng_Latn"
    inputs = tokenizer(text, return_tensors="pt", truncation=True, max_length=512)
    with torch.no_grad():
        generated = model.generate(
            **inputs,
            forced_bos_token_id=tokenizer.convert_tokens_to_ids("mar_Deva"),
            max_new_tokens=180,
            num_beams=3,
        )
    return tokenizer.batch_decode(generated, skip_special_tokens=True)[0].strip()


def make_srt(rows: list[dict], path: Path):
    import srt
    subs = []
    for i, row in enumerate(rows, 1):
        line = (row.get("marathi") or "").strip()
        if not line:
            continue
        start = max(0.0, float(row["start"]))
        end = max(start + 0.25, float(row["end"]))
        subs.append(srt.Subtitle(
            index=i,
            start=timedelta(seconds=start),
            end=timedelta(seconds=end),
            content=line,
        ))
    path.write_text(srt.compose(subs), encoding="utf-8")


def synthesize_piper(text: str, wav_path: Path, model_path: Path, config_path: Path):
    require_binary("piper")
    if not model_path.exists() or not config_path.exists():
        raise FileNotFoundError("Choose an existing Marathi Piper .onnx model and matching .onnx.json config.")
    subprocess.run(
        ["piper", "--model", str(model_path), "--config", str(config_path),
         "--output_file", str(wav_path)],
        input=text, text=True, check=True, capture_output=True
    )


def build_narration(rows: list[dict], out_wav: Path, model_path: Path, config_path: Path):
    require_binary("ffmpeg")
    clips = []
    temp_dir = Path(tempfile.mkdtemp(prefix="nativity_tts_"))
    try:
        for i, row in enumerate(rows):
            phrase = (row.get("marathi") or "").strip()
            if not phrase:
                continue
            wav = temp_dir / f"line_{i:03d}.wav"
            synthesize_piper(phrase, wav, model_path, config_path)
            clips.append((float(row["start"]), wav))
        if not clips:
            raise ValueError("No Marathi lines to synthesize. Translate or enter Marathi text first.")

        # Place each spoken line at its original English start time. Small clips are
        # padded into a single timeline; overlaps are mixed rather than concatenated.
        inputs = []
        filters = []
        for i, (start, wav) in enumerate(clips):
            inputs += ["-i", str(wav)]
            delay_ms = max(0, int(start * 1000))
            filters.append(f"[{i}:a]adelay={delay_ms}|{delay_ms}[a{i}]")
        labels = "".join(f"[a{i}]" for i in range(len(clips)))
        filters.append(f"{labels}amix=inputs={len(clips)}:duration=longest:normalize=0,alimiter=limit=0.95[out]")
        cmd = ["ffmpeg", "-y"]
        cmd += inputs
        cmd += ["-filter_complex", ";".join(filters), "-map", "[out]", "-ar", "44100", str(out_wav)]
        run_cmd(cmd)
    finally:
        shutil.rmtree(temp_dir, ignore_errors=True)


def mux_video(video: Path, narration: Path, output: Path):
    require_binary("ffmpeg")
    # The original audio is replaced to avoid English dialogue leaking through.
    run_cmd([
        "ffmpeg", "-y", "-i", str(video), "-i", str(narration),
        "-map", "0:v:0", "-map", "1:a:0", "-c:v", "copy",
        "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart",
        str(output)
    ])


st.set_page_config(page_title="Nativity Marathi Dubbing Studio", page_icon="🎬", layout="wide")
st.title("Nativity Marathi Dubbing Studio")
st.caption("Local-first dubbing workspace · English to Standard Mumbai Marathi · character POV")

with st.sidebar:
    st.header("Local model settings")
    asr_size = st.selectbox("Whisper transcription model", ["tiny", "base", "small"], index=1)
    st.caption("On an 8 GB Mac, start with Base / CPU / INT8.")
    piper_model = Path(st.text_input("Marathi Piper model (.onnx)", "models/mr_IN-manas-medium.onnx")).expanduser()
    piper_config = Path(st.text_input("Matching Piper config (.onnx.json)", "models/mr_IN-manas-medium.onnx.json")).expanduser()
    st.caption("A real Marathi Piper voice model is required. A Hindi voice is not an acceptable substitute.")
    st.divider()
    st.write("All processing is local after model files are downloaded.")

st.warning(
    "Review every Marathi translation before export. This first version replaces the original audio; "
    "it does not yet separate background music from English speech."
)

st.subheader("1 · Add the four English character videos")
uploads = {}
cols = st.columns(2)
for idx, character in enumerate(CHARACTERS):
    with cols[idx % 2]:
        uploads[character] = st.file_uploader(
            f"{character} English video",
            type=["mp4", "mov", "m4v"],
            key=f"upload_{safe_name(character)}"
        )

if "projects" not in st.session_state:
    st.session_state.projects = {}

st.subheader("2 · Transcribe and translate")
st.write("Process each video, then edit the Marathi lines to ensure natural delivery and biblical accuracy.")
for character in CHARACTERS:
    upload = uploads.get(character)
    if upload is None:
        continue
    key = safe_name(character)
    with st.expander(f"{character} · {upload.name}", expanded=True):
        source_dir = WORKSPACE / key
        source_dir.mkdir(parents=True, exist_ok=True)
        video_path = source_dir / f"source{Path(upload.name).suffix.lower()}"
        if not video_path.exists() or st.session_state.get(f"uploaded_{key}") != upload.name:
            video_path.write_bytes(upload.getbuffer())
            st.session_state[f"uploaded_{key}"] = upload.name

        if st.button(f"Transcribe {character}", key=f"transcribe_{key}"):
            try:
                with st.spinner("Transcribing locally. The first run may download the Whisper model..."):
                    rows, info = transcribe(video_path, asr_size)
                st.session_state.projects[key] = rows
                st.success(f"Found {len(rows)} speech segments · detected language: {info.language}")
            except Exception as exc:
                st.error(str(exc))

        rows = st.session_state.projects.get(key)
        if rows:
            if st.button(f"Translate {character} to Marathi", key=f"translate_{key}"):
                try:
                    with st.spinner("Loading local translation model and translating..."):
                        for row in rows:
                            row["marathi"] = translate_text(row["english"])
                    st.session_state.projects[key] = rows
                    st.success("Draft translation ready. Please review it line by line.")
                except Exception as exc:
                    st.error(f"Translation failed: {exc}")

            edited = []
            for i, row in enumerate(rows):
                st.markdown(f"**{i+1}. {row['start']:.2f}s – {row['end']:.2f}s**")
                st.text_area("English source", row["english"], key=f"en_{key}_{i}", disabled=True, height=60)
                mr = st.text_area("Marathi dialogue (editable)", row.get("marathi", ""),
                                  key=f"mr_{key}_{i}", height=80)
                edited.append({**row, "marathi": mr})
            st.session_state.projects[key] = edited

            if st.button(f"Generate Marathi dub for {character}", key=f"generate_{key}"):
                try:
                    with st.spinner("Generating local Marathi speech and synchronising the video..."):
                        narration = source_dir / "marathi_narration.wav"
                        srt_path = source_dir / "marathi_subtitles.srt"
                        output = source_dir / f"{key}_marathi.mp4"
                        build_narration(edited, narration, piper_model, piper_config)
                        make_srt(edited, srt_path)
                        mux_video(video_path, narration, output)
                    st.success("Dub exported.")
                    st.video(str(output))
                    st.download_button("Download Marathi MP4", output.read_bytes(), file_name=output.name, mime="video/mp4")
                    st.download_button("Download Marathi subtitles", srt_path.read_text(encoding="utf-8"),
                                       file_name=srt_path.name, mime="text/plain")
                except Exception as exc:
                    st.error(f"Export failed: {exc}")

st.divider()
st.subheader("3 · Production checklist")
st.markdown(
    "- [ ] Marathi script reviewed by a fluent speaker\n"
    "- [ ] Biblical names and meaning verified\n"
    "- [ ] Character voice and pronunciation reviewed\n"
    "- [ ] No clipped or overlapping dialogue\n"
    "- [ ] Final MP4 watched from beginning to end\n"
    "- [ ] Background music mixed separately if required"
)
st.caption("Your uploaded videos and outputs are stored in the local workspace folder, not sent to this repository.")
