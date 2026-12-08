# Photorealistic AR character assets

This folder is reserved for the approved, licensed, photorealistic GLB character assets used by `/ar-cinematic.html`.

## Required files

- `mary.glb` — full-body Mary, historically inspired first-century Judean clothing
- `joseph.glb` — full-body Joseph, historically inspired clothing and staff
- `infant-jesus.glb` — swaddled infant, separate model
- `shepherd-01.glb`, `shepherd-02.glb` — separate full-body shepherds
- `magi-01.glb`, `magi-02.glb`, `magi-03.glb` — separate gift-bearers (Matthew names three gifts, not the number of visitors; these three are only a visual design choice if used)
- `sheep.glb`, `ox.glb`, `donkey.glb` — optional animals

## Asset quality requirements

Use genuine photorealistic human/animal models, not low-poly, toy, cartoon, carved-wood or porcelain-statue assets. Prefer PBR materials, 2K or 4K base-colour/normal/roughness maps, natural anatomy, realistic fabric folds and hair. Keep each character as a separate GLB, with its origin at ground contact and its forward direction documented.

Target character height: about 0.61 m (2 ft) for the physical cutouts. The AR page uses an adjustable height-fit component; final positions must be calibrated against a straight-on photograph and a measured reference dimension from the real installation.

## Licensing

Only add assets that Ambroli Church has permission to use and redistribute in this public repository. Record creator, source URL, license, and any attribution in `ASSET-LICENSES.md`. Do not copy models from a marketplace just because a preview is visible.

## Current status

No photorealistic character files are included yet. The AR page has a loader and calibration controls, but it will show an asset-pending state until these GLBs are supplied.
