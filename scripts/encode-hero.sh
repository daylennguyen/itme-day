#!/usr/bin/env bash
# Re-encode the scroll-scrubbed hero from a source clip.
#   scripts/encode-hero.sh "path/to/source.mp4"
# Writes:
#   public/hero/scrub.mp4   desktop: whole clip, 1920 wide, letterbox bars cropped, 24 fps, keyframe every 6 frames (fast seeks)
#   public/hero/frames/NNNN.webp phones: whole clip sped to 15 s, 12 fps, 720x1280 centre crop (180 frames)
#   app/hero/poster.png          first frame, used as the still and the loading poster
set -euo pipefail

src="${1:?usage: scripts/encode-hero.sh <source.mp4>}"
# The source clip has letterbox bars baked in (1920x816 picture inside 1920x1080).
# Override with CROP=w:h:x:y if a new clip differs; find it with:
#   ffmpeg -ss 20 -i source.mp4 -t 3 -vf cropdetect=24:2:0 -f null -
crop="${CROP:-1920:816:0:132}"
out=public/hero
mkdir -p "$out/frames"

duration=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$src")

ffmpeg -y -i "$src" -an \
  -vf "fps=24,crop=${crop}" \
  -c:v libx264 -preset slow -crf 26 -pix_fmt yuv420p \
  -g 6 -keyint_min 6 -sc_threshold 0 -movflags +faststart \
  "$out/scrub.mp4"

rm -f "$out"/frames/*.webp
ffmpeg -y -i "$src" -an \
  -vf "crop=${crop},setpts=PTS*15/${duration},fps=12,crop=ih*9/16:ih,scale=720:1280:flags=lanczos" \
  -frames:v 180 -c:v libwebp -quality 70 \
  "$out/frames/%04d.webp"

ffmpeg -y -i "$src" -frames:v 1 -vf "crop=${crop}" app/hero/poster.png

du -sh "$out/scrub.mp4" "$out/frames"
