---
Author: bangkkuser
Name: Why evert (Moto G6 Plus) was dropped from chessdr0id 2.0
Date: 2026-12-16
---

We removed `evert` (Moto G6 Plus) from chessdr0id 2.0. It was on the original planning list, but after reviewing the device requirements we decided it does not fit this release.

## Why

- **A/B with recovery-in-boot (RoB).** evert has no dedicated recovery partition; the custom recovery shares the boot image with the kernel. That adds kernel/recovery conflict risk and makes recovery fragile across ROM updates.
- **No official LineageOS 15.1.** The Moto G6 Plus shipped with Android 8.0 and was updated to Android 9, but official LineageOS support for evert starts at 17.1 (Android 10). There is no official 15.1 build for the 2.0 target.
- **Keep 2.0 predictable.** 2.0 (Gambit) targets Android 8.0–8.1 (API 26–27); supporting an A/B/RoB device with no official Android 8 base would add too much risk for this release.

## What changed

- The `evert` profile was removed from chessbu1ld.
- The evert device page and catalog entry were removed from the wiki.
- 2.0 now supports 11 devices. `merlin` remains available as an **experimental** profile because LineageOS 15.1 for it is unofficial/experimental.

If evert support returns in the future, it makes more sense as a separate release targeting a newer Android baseline with a compatible recovery setup. Check the [build guide](../build.html) and the [2.0 release notes](?p=2026-12-16-chessdr0id-2.0-released.md).
