# Batch animation workflow

The batch runner is `run-all-characters.sh`. It reuses the existing local LivePortrait installation and downloads the current artwork for Mary, Joseph, the shepherd and the Magi.

## One-time preparation

From Terminal:

```bash
cd ~/nativity-play/mac-animation
git pull
chmod +x run-all-characters.sh
mkdir -p ~/Ambroli-Nativity-Animation/inputs
```

If your local repository is in a different folder, open that folder in Terminal and run `git pull` there.

The script downloads these images into `~/Ambroli-Nativity-Animation/inputs/` when missing:

- `mary_full.webp`
- `joseph_full.webp`
- `shepherd_full.webp`
- `magi_full.webp`

## Prepare each character once

Use Preview to crop each character's face and shoulders to a near-square image. Save the crops with these exact names in the inputs folder:

- `mary_source.jpg`
- `joseph_source.jpg`
- `shepherd_source.jpg`
- `magi_source.jpg`

Mary's existing `mary_source.jpg` can be reused. The original Mary artwork is a composite, so her crop should exclude baby Jesus and Joseph.

Each character also needs its own driving video, named:

- `mary_motion_reference.mp4`
- `joseph_motion_reference.mp4`
- `shepherd_motion_reference.mp4`
- `magi_motion_reference.mp4`

A driving video supplies the facial movement and expression. Use a separate suitable reference for each character; do not use Mary's clip for everyone. Keep the face visible, mostly frontal, and well lit.

## Run the batch

```bash
cd ~/nativity-play/mac-animation
./run-all-characters.sh
```

The script checks each character independently. It animates characters whose source crop and driving video are both present, and reports which ones are skipped because an input is missing. It reuses the installed model and does not rerun installation or overwrite Mary's source files.

Outputs are organised under:

```
~/Ambroli-Nativity-Animation/outputs/
  mary/
  joseph/
  shepherd/
  magi/
```

## Important limitations

- This is batch inference, not automatic creation of the driving performances. A suitable driving video is still required for each character.
- LivePortrait expects one clearly visible face in each source crop. The current Magi artwork contains multiple people; do not animate the group image as one face. Prepare individual portraits if each Magus needs independent facial animation.
- Keep source crops, driving videos, model weights and generated videos on your Mac. Do not commit them to the public GitHub repository.
- On an 8 GB Apple Silicon Mac, process one character at a time and close other applications to reduce memory pressure.
