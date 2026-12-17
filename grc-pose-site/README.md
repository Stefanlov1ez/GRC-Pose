# GRC-Pose Project Page

Project page: <https://stefanlov1ez.github.io/GRC-Pose/>

Repository: <https://github.com/Stefanlov1ez/GRC-Pose>

This directory is the GitHub Pages artifact for GRC-Pose. It contains the project page, the paper figures and videos, and a lazy-loaded single-frame 3D inspector.

## Preview locally

From the repository root:

```bash
cd grc-pose-site
python -m http.server 4173
```

Open <http://127.0.0.1:4173/>. The 3D inspector loads after clicking **Explore in 3D** and uses the bundled browser viewer under `interactive-3d/`.

## Video presentation

The 86-second project film opens the page below the title. The 3D tracking section follows the paper supplement layout: RGB input and object information on the left, reconstructed scene and aligned generated geometry on the right. The highlight is a continuous 12-second excerpt (14–26 s) of the supplementary 3D tracking video.

The four benchmark comparison clips retain their complete source canvases, frames, playback timing, method labels, and embedded metrics. They are transcoded to H.264 with `faststart` for browser playback.

The two self-collected examples are continuous excerpts from task-scale videos:

| Example | Source interval | Duration | Retained presentation |
| --- | --- | --- | --- |
| Marker | 34.8–43.0 s | 8.2 s | Cap removal and writing; RGB inset, generated object, 3D scene, camera trajectory |
| Cup | 99.0–107.4 s | 8.4 s | Pouring and hand interaction; RGB inset, generated objects, 3D scene, camera trajectory |

Both excerpts retain their original 1920 × 1080 canvas, 10 fps, and presentation layout. The manifest records source descriptions and edit intervals without exposing machine-specific paths.

To regenerate web media, provide the original supplementary directory and self-collected source video:

```bash
python grc-pose-site/scripts/prepare_video_media.py \
  --ffmpeg /path/to/ffmpeg \
  --supplementary-dir /path/to/supplementary/videos \
  --self-demo /path/to/self-collected-demo.mp4
```

The preparation helper requires `ffmpeg` and Pillow (`python -m pip install Pillow`).

Drag the divider to compare two tiles of the same benchmark frame. The All methods link opens the original comparison video. The 3D inspector loads its WebGL and data bundle only when activated.
