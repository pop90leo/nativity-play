#!/bin/bash
set -euo pipefail

ROOT="$HOME/Ambroli-Nativity-Animation"
LP="$ROOT/LivePortrait"
INPUTS="$ROOT/inputs"
LOG="$ROOT/install.log"

mkdir -p "$ROOT" "$INPUTS"
exec > >(tee -a "$LOG") 2>&1

echo "=== Ambroli Nativity Mac setup ==="
echo "Install location: $ROOT"

ARCH="$(uname -m)"
if [[ "$ARCH" != "arm64" ]]; then
  echo "ERROR: This setup expects Apple Silicon (arm64). Detected: $ARCH"
  exit 1
fi

if ! command -v brew >/dev/null 2>&1; then
  echo "Homebrew is required. Install it from https://brew.sh/ and rerun."
  exit 1
fi

echo "Installing required tools..."
brew install python@3.10 ffmpeg git-lfs

PYTHON="$(brew --prefix python@3.10)/bin/python3.10"
if [[ ! -x "$PYTHON" ]]; then
  PYTHON="$(command -v python3.10 || true)"
fi
if [[ -z "$PYTHON" || ! -x "$PYTHON" ]]; then
  echo "ERROR: python3.10 was not found after Homebrew installation."
  exit 1
fi

git lfs install

if [[ ! -d "$LP/.git" ]]; then
  git clone https://github.com/KlingAIResearch/LivePortrait.git "$LP"
else
  echo "LivePortrait clone already exists; keeping it."
fi

cd "$LP"
"$PYTHON" -m venv .venv
source .venv/bin/activate
python -m pip install --upgrade pip setuptools wheel
pip install -r requirements_macOS.txt

if ! command -v hf >/dev/null 2>&1; then
  pip install -U "huggingface_hub[cli]"
fi

if [[ ! -f pretrained_weights/liveportrait/base_models/appearance_feature_extractor.pth ]]; then
  echo "Downloading official LivePortrait pretrained weights..."
  hf download KlingTeam/LivePortrait --local-dir pretrained_weights --exclude "*.git*" "README.md" "docs"
else
  echo "Model weights appear to be present; skipping download."
fi

echo "Downloading Ambroli Mary source artwork..."
curl -L --fail --retry 3 \
  "https://raw.githubusercontent.com/pop90leo/nativity-play/main/public/characters/mary_baby_manger.webp" \
  -o "$INPUTS/mary_full.webp"

echo "Downloading the previously approved Mary motion-reference clip..."
curl -L --fail --retry 3 \
  "https://v3b.fal.media/files/b/0ab5a0fc/LW0ttQCixFKr0kqvhQe1__minimax-h3.mp4" \
  -o "$INPUTS/mary_motion_reference.mp4"

cat > "$ROOT/run-mary.sh" <<'RUN'
#!/bin/bash
set -euo pipefail
ROOT="$HOME/Ambroli-Nativity-Animation"
LP="$ROOT/LivePortrait"
source "$LP/.venv/bin/activate"
SOURCE="$ROOT/inputs/mary_source.jpg"
DRIVING="$ROOT/inputs/mary_motion_reference.mp4"

if [[ ! -f "$SOURCE" ]]; then
  echo "Missing $SOURCE"
  echo "Open $ROOT/inputs/mary_full.webp in Preview, crop Mary's face and shoulders to a near-square image, and export as mary_source.jpg."
  exit 1
fi
if [[ ! -f "$DRIVING" ]]; then
  echo "Missing driving clip: $DRIVING"
  exit 1
fi

cd "$LP"
PYTORCH_ENABLE_MPS_FALLBACK=1 python inference.py \
  -s "$SOURCE" \
  -d "$DRIVING" \
  --flag_crop_driving_video
echo "Finished. Check $LP/animations/ for the generated MP4."
open "$LP/animations"
RUN
chmod +x "$ROOT/run-mary.sh"

echo ""
echo "=== Setup completed ==="
echo "Workstation: $ROOT"
echo "Next: crop $INPUTS/mary_full.webp in Preview and export as $INPUTS/mary_source.jpg"
echo "Then run: $ROOT/run-mary.sh"
echo "Full install log: $LOG"
