# Ambroli Nativity — Mac animation workstation

This folder contains a local setup workflow for LivePortrait on Apple Silicon.

## Important
- LivePortrait runs on your Mac, not GitHub Pages.
- The official project warns Apple Silicon inference may be substantially slower than an RTX 4090.
- Do not commit model weights, input portraits, driving videos, or generated MP4s to this repository.
- Mary’s existing character artwork is a composite (Mary, baby and manger). For best face animation, make a close, square crop of Mary's face and shoulders in Preview and save it as `inputs/mary_source.jpg`.
- The approved Mary video is downloaded as a driving clip. It is only a motion reference; LivePortrait will animate your cropped source portrait from its facial movement.

## Setup
1. Open Terminal.
2. Run:
   ```bash
   git clone https://github.com/pop90leo/nativity-play.git
   cd nativity-play/mac-animation
   chmod +x install-mac.sh run-mary.sh
   ./install-mac.sh
   ```
3. When setup finishes, crop Mary from the downloaded image:
   - Open `inputs/mary_full.webp` in Preview.
   - Use rectangular selection around Mary's head and shoulders, excluding Joseph and baby Jesus.
   - Make the crop approximately square, with the full hair/veil and chin visible.
   - Choose Tools → Crop, then File → Export and save as `inputs/mary_source.jpg`.
4. Run `./run-mary.sh`.
5. Output is saved by LivePortrait in `LivePortrait/animations/`.

## What install-mac.sh does
- Checks Apple Silicon.
- Installs Homebrew dependencies (Python 3.10, FFmpeg, Git LFS).
- Creates an isolated Python 3.10 environment.
- Clones the official KlingAIResearch/LivePortrait project.
- Installs the project's Apple Silicon requirements.
- Downloads official pretrained weights from Hugging Face.
- Downloads Ambroli's current Mary artwork and the previously approved Mary motion clip.

## Troubleshooting
- If `python3.10` is unavailable, install it with Homebrew and rerun setup.
- If Hugging Face asks for authentication or rate-limits the download, retry later; no token is required for the public model repository under normal access.
- If inference reports no face detected, redo the square crop so Mary's face is large, frontal, and unobstructed.
- The first inference can be slow on an 8 GB Apple Silicon Mac. Close other applications and use a lower-resolution square crop.
- This workflow does not yet create the remaining character animations. Once Mary's output is satisfactory, use the same process for Joseph, the shepherd, and a single image containing all three Magi.

## References
- Official project: https://github.com/KlingAIResearch/LivePortrait
- Official model weights: https://huggingface.co/KlingTeam/LivePortrait
