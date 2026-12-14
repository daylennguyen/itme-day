# Video QA with ffprobe / ffmpeg

Every video cited in a case study or public article must pass landscape QA before staging.

## Landscape check

```bash
ffprobe -v error -select_streams v:0 -show_entries stream=width,height -of csv=p=0 path/to/clip.mp4
# Expected: width > height (e.g. 1920,1080 or 1280,720 or 854,480)
```

Reject portrait (`height > width`) for any 16:9 pipeline work.

## Publication stills

Extract 2–4 frames at fixed timestamps into the case media folder:

```bash
ffmpeg -y -ss 01 -i clip.mp4 -frames:v 1 md/learnings/media/<case-id>/fig02_frame_01s.jpg
ffmpeg -y -ss 02.5 -i clip.mp4 -frames:v 1 md/learnings/media/<case-id>/fig03_frame_02_5s.jpg
ffmpeg -y -ss 04.5 -i clip.mp4 -frames:v 1 md/learnings/media/<case-id>/fig04_frame_04_5s.jpg
```

Also verify audio when dialogue or SFX matter:

```bash
ffprobe -v error -select_streams a:0 -show_entries stream=codec_name,channels -of csv=p=0 path/to/clip.mp4
```

## Related

- Extraction SOP in `md/learnings/README.md`
- `md/learnings/topics/higgsfield-authorized-runs.md`
- Article: `content/articles/prove-the-clip/index.mdx`
