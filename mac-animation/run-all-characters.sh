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

# Fetch the approved character artwork from the Nativity repository.
download_if_missing "$BASE/mary_baby_manger.webp" "$INPUTS/mary_full.webp"
download_if_missing "$BASE/joseph.webp" "$INPUTS/joseph_full.webp"
download_if_missing "$BASE/shepherd.webp" "$INPUTS/shepherd_full.webp"
download_if_missing "$BASE/magi.webp" "$INPUTS/magi_full.webp"

echo
echo "=== Ambroli Nativity batch animation ==="
echo "Inputs: $INPUTS"
echo "Outputs: $OUTPUTS"
echo
echo "For each character, provide:"
echo "  <character>_source.jpg"
echo "  <character>_motion_reference.mp4"
echo
echo "Source crops should show ONE clear face, head and shoulders."
echo "Do not use Mary's driving clip for the other characters."
echo

characters=(mary joseph shepherd magi)
ready=0
skipped=0
failed=0

for character in "${characters[@]}"; do
  source="$INPUTS/${character}_source.jpg"
  driving="$INPUTS/${character}_motion_reference.mp4"
  output_dir="$OUTPUTS/$character"
  mkdir -p "$output_dir"

  if [[ ! -s "$source" || ! -s "$driving" ]]; then
    echo "SKIP $character:"
    [[ -s "$source" ]] || echo "  Missing source crop: $source"
    [[ -s "$driving" ]] || echo "  Missing driving video: $driving"
    skipped=$((skipped + 1))
    continue
  fi

  echo
  echo "=== Animating: $character ==="
  if (
    cd "$LP"
    PYTORCH_ENABLE_MPS_FALLBACK=1 python inference.py \
      -s "$source" \
      -d "$driving" \
      --flag_crop_driving_video
  ); then
    # Preserve LivePortrait's original output; copy new MP4s into a character folder.
    latest_mp4="$(find "$LP/animations" -type f -name '*.mp4' -print 2>/dev/null | while IFS= read -r f; do stat -f '%m %N' "$f"; done | sort -nr | head -1 | cut -d' ' -f2-)"
    if [[ -n "${latest_mp4:-}" && -f "$latest_mp4" ]]; then
      cp "$latest_mp4" "$output_dir/${character}_animation.mp4"
      echo "Saved: $output_dir/${character}_animation.mp4"
    else
      echo "Inference finished, but no MP4 was found under $LP/animations."
      failed=$((failed + 1))
      continue
    fi
    ready=$((ready + 1))
  else
    echo "FAILED: $character. See the error above."
    failed=$((failed + 1))
  fi
done

echo
echo "=== Batch summary ==="
echo "Generated: $ready"
echo "Skipped (missing inputs): $skipped"
echo "Failed: $failed"
echo "Character outputs: $OUTPUTS"
open "$OUTPUTS"
