---
Author: chessdr0id
Name: Seven Motorola devices on chessdr0id 1.0
Date: 2026-12-14
---

The **1.0 (Opening Move)** build is now available for seven Motorola devices: `harpia`, `athene`, `osprey`, `surnia`, `otus`, `merlin`, and `lux`.

## What is in the package

- System-side chessdr0id files for the target device
- Google Sans option, debug tools, and the wallpaper prompt during install
- An uninstall package generated alongside the main zip
- Bootanimation built for each screen resolution

## Device notes

All current 1.0 profiles target **Android API 24–25**, so install a LineageOS 14.1-based ROM before flashing. `merlin` and `lux` also list LineageOS 17.1 upstream, but that branch is API 29 and is outside the supported range. `otus` is on the older MSM8610 platform where LineageOS support stops at 14.1.

## Theme overlays

Pass `--build-overlays` to `./build.sh` to compile the SystemUI clock and status bar RROs on the host and bundle them into `/system/overlay`. The recovery installer only copies them; `aapt2`, `apksigner`, `keytool`, and `android.jar` are used during the build.

Check the [build guide](../build.html) for commands and host requirements, and the device pages for per-device details.
