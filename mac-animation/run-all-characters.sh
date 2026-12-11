#!/bin/bash
set -euo pipefail

ROOT="$HOME/Ambroli-Nativity-Animation"
LP="$ROOT/LivePortrait"
INPUTS="$ROOT/inputs"
OUTPUTS="$ROOT/outputs"

if [[ ! -d "$LP" ]]; then
  echo "LivePortrait installation not found at: $LP"
  exit 1
fi
if [[ ! -f "$LP/.venv/bin/activate" ]]; then
  echo "LivePortrait virtual environment not found. Run the setup first."
  exit 1
fi

mkdir -p "$INPUTS" "$OUTPUTS"
source "$LP/.venv/bin/activate"
BASE="https://raw.githubusercontent.com/pop90leo/nativity-play/main/public/characters"

download_if_missing() {
  local url="$1"
  local dest="$2"
  if [[ ! -s "$dest" ]]; then
    echo "Downloading $(basename "$dest")..."
    curl -L --fail --retry 3 "$url" -o "$dest"
  fi
}

download_if_missing "$BASE/mary_baby_manger.webp" "$INPUTS/mary_full.webp"
download_if_missing "$BASE/joseph.webp" "$INPUTS/joseph_full.webp"
download_if_missing "$BASE/shepherd.webp" "$INPUTS/shepherd_full.webp"
download_if_missing "$BASE/magi.webp" "$INPUTS/magi_full.webp"

echo
echo "=== Ambroli Nativity batch animation ==="
echo "Existing character outputs are preserved and skipped."
echo "Set FORCE=1 to regenerate existing outputs."
echo "Each character needs a face crop and its OWN driving video."

characters=(mary joseph shepherd magi)
ready=0
skipped=0
failed=0

for character in "${characters[@]}"; do
  source="$INPUTS/${character}_source.jpg"
  driving="$INPUTS/${character}_motion_reference.mp4"
  output_dir="$OUTPUTS/$character"
  final_output="$output_dir/${character}_animation.mp4"
  mkdir -p "$output_dir"

  if [[ -s "$final_output" && "${FORCE:-0}" != "1" ]]; then
    echo "KEEP $character: existing output preserved at $final_output"
    skipped=$((skipped + 1))
    continue
  fi

  if [[ ! -s "$source" || ! -s "$driving" ]]; then
    echo "SKIP $character:"
    [[ -s "$source" ]] || echo "  Missing source crop: $source"
    [[ -s "$driving" ]] || echo "  Missing driving video: $driving"
    skipped=$((skipped + 1))
    continue
  fi

  echo
  echo "=== Animating: $character ==="
  started_at="$(date +%s)"
  if (
    cd "$LP"
    PYTORCH_ENABLE_MPS_FALLBACK=1 python inference.py \
      -s "$source" \
      -d "$driving" \
      --flag_crop_driving_video
  ); then
    latest_meta="$(find "$LP/animations" -type f -name '*.mp4' -print 2>/dev/null | while IFS= read -r f; do stat -f '%m %N' "$f"; done | sort -nr | head -1 || true)"
    latest_time="${latest_meta%% *}"
    latest_mp4="${latest_meta#* }"
    if [[ -n "${latest_mp4:-}" && -f "$latest_mp4" && "${latest_time:-0}" -ge "$((started_at - 2))" ]]; then
      cp "$latest_mp4" "$final_output"
      echo "Saved: $final_output"
      ready=$((ready + 1))
    else
      echo "Inference finished, but a newly updated MP4 could not be identified."
      echo "Check: $LP/animations"
      failed=$((failed + 1))
    fi
  else
    echo "FAILED: $character. See the error above."
    failed=$((failed + 1))
  fi
done

echo
echo "=== Batch summary ==="
echo "Generated: $ready"
echo "Kept or skipped: $skipped"
echo "Failed: $failed"
echo "Character outputs: $OUTPUTS"
open "$OUTPUTS"
