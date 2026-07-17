#!/bin/sh
set -eu

SOURCE_DIR="${1:-public/cinematic-source-frames}"
OUTPUT_DIR="public/cinematic-sequence"

command -v ffmpeg >/dev/null 2>&1 || {
  echo "ffmpeg is required to generate the cinematic sequence." >&2
  exit 1
}

test -f "$SOURCE_DIR/ezgif-frame-001.jpg" || {
  echo "No frames found at $SOURCE_DIR/ezgif-frame-001.jpg" >&2
  exit 1
}

mkdir -p "$OUTPUT_DIR/desktop" "$OUTPUT_DIR/mobile"

ffmpeg -hide_banner -loglevel warning -stats -framerate 30 \
  -i "$SOURCE_DIR/ezgif-frame-%03d.jpg" \
  -vf "scale=1280:720:flags=lanczos,tile=2x2:padding=0:margin=0" \
  -an -fps_mode vfr -c:v libwebp -quality 68 -compression_level 6 \
  "$OUTPUT_DIR/desktop/atlas-%03d.webp"

ffmpeg -hide_banner -loglevel warning -stats -framerate 30 \
  -i "$SOURCE_DIR/ezgif-frame-%03d.jpg" \
  -vf "scale=720:405:flags=lanczos,tile=2x2:padding=0:margin=0" \
  -an -fps_mode vfr -c:v libwebp -quality 60 -compression_level 6 \
  "$OUTPUT_DIR/mobile/atlas-%03d.webp"

ffmpeg -hide_banner -loglevel error -i "$SOURCE_DIR/ezgif-frame-001.jpg" \
  -vf "scale=1280:720:flags=lanczos" -frames:v 1 -c:v libwebp \
  -quality 72 -compression_level 6 "$OUTPUT_DIR/poster-first.webp"

ffmpeg -hide_banner -loglevel error -i "$SOURCE_DIR/ezgif-frame-200.jpg" \
  -vf "scale=1280:720:flags=lanczos" -frames:v 1 -c:v libwebp \
  -quality 72 -compression_level 6 "$OUTPUT_DIR/poster-final.webp"
