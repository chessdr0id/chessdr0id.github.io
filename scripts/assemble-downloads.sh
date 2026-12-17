#!/usr/bin/env bash
set -euo pipefail

parts_root="${1:-$PWD/release-parts}"
out_root="${2:-$PWD/_site}"

shopt -s nullglob
for device_dir in "$parts_root"/*; do
    [ -d "$device_dir" ] || continue
    device="$(basename "$device_dir")"
    for first_part in "$device_dir"/*.part-00; do
        base="${first_part%.part-00}"
        filename="$(basename "$base")"
        out_dir="$out_root/downloads/device/$device"
        mkdir -p "$out_dir"
        cat "$base".part-* > "$out_dir/$filename"
        if [ -f "$out_dir/$filename.sha256" ]; then
            (cd "$out_dir" && sha256sum -c "$filename.sha256")
        fi
        printf 'assembled %s/%s\n' "$device" "$filename"
    done
done
