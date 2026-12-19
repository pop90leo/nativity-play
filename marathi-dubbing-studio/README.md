# Nativity Marathi Dubbing Studio

A local Mac application for preparing Marathi first-person dubs of the four Nativity character videos. This folder is deliberately separate from the existing AR website. It does not change the website's HTML, JavaScript, assets, build configuration, or deployment workflow.

## What it does
- Accepts Mary, Joseph, Shepherds and Three Wise Men videos.
- Transcribes English speech locally with faster-whisper.
- Produces an editable Marathi draft with a local NLLB translation model.
- Generates Marathi narration locally with Piper (voice model must be installed).
- Exports MP4s with the original picture and replacement Marathi audio.
- Exports SRT subtitles.

## Important production notes
- First run requires internet to download model weights. After that, inference can run locally.
- Translation must be reviewed by a Marathi speaker for biblical accuracy before final export.
- The first version replaces the video's audio with Marathi narration. It does not yet isolate background music from the English dialogue. Keep a separate music/instrumental track if you need it mixed under the dub.
- Piper Marathi voice availability and pronunciation must be tested on the target Mac before promising broadcast quality.
- The app does not upload videos to a third-party service.

## Mac setup (Apple Silicon)
1. Install Python 3.11 and FFmpeg:
   `brew install python@3.11 ffmpeg`
2. Open Terminal and enter this folder:
   `cd nativity-play/marathi-dubbing-studio`
3. Create and activate an environment:
   `python3.11 -m venv .venv && source .venv/bin/activate`
4. Install dependencies:
   `pip install --upgrade pip`
   `pip install -r requirements.txt`
5. Install a Marathi Piper voice model and its matching JSON config. Set the paths in the app sidebar. The app expects a Piper-compatible Marathi model; don't choose a Hindi model as a substitute.
6. Start:
   `streamlit run app.py`

The app runs locally at http://localhost:8501. Video files and generated outputs remain on your Mac in the configured workspace.

## Model choices
- ASR: faster-whisper multilingual model (start with `base` on an 8 GB Mac; use `small` only if memory permits).
- Translation: `facebook/nllb-200-distilled-600M`, English `eng_Latn` to Marathi `mar_Deva`.
- TTS: local Piper Marathi voice model selected by the user.

## Current scope
This is a local first-pass production tool, not a one-click guarantee of production-ready dubbing. Review the Marathi script, voice pronunciation, pacing and mix for every character before approving exports.
