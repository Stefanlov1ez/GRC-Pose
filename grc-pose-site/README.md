# GRC-Pose Project Page

Project page: <https://stefanlov1ez.github.io/GRC-Pose/>

Repository: <https://github.com/Stefanlov1ez/GRC-Pose>

This directory is the GitHub Pages artifact for GRC-Pose. It contains the project page, the paper figures and videos, and an interactive 3D gallery with 16 recorded keyframes per example.

## Preview locally

From the repository root:

```bash
cd grc-pose-site
python -m http.server 4173
```

Open <http://127.0.0.1:4173/>. In **3D Demo**, choose an **Example** and drag **Keyframe** to inspect its RGB image, point cloud and tracked meshes.

## Video presentation

The 94-second project film appears under **TL;DR**. At 76 seconds, the whiteboard and pouring clips show the original RGB video, a close-up of the projected SAM 3D mesh, and the reconstructed scene. From 84 to 88 seconds, colored trails follow points on the surfaces of a white mug, a coffee pot, a toy dinosaur and a bamboo plate. Each inset shows a synchronized RGB close-up. The lower row projects the same poses onto the camera views as 3D boxes and coordinate axes.

The separate 3D tracking highlight covers 14–26 seconds of the supplementary video. It shows the RGB input and a close-up of the tracked object next to the reconstructed scene.

The four benchmark comparison clips retain their complete source canvases, frames, playback timing, method labels, and embedded metrics. They are transcoded to H.264 with `faststart` for browser playback.

The two self-collected examples are continuous excerpts from task-scale videos:

| Example | Source interval | Duration | Retained presentation |
| --- | --- | --- | --- |
| Marker | 34.8–43.0 s | 8.2 s | Cap removal and writing; RGB inset, generated object, 3D scene, camera trajectory |
| Cup | 99.0–107.4 s | 8.4 s | Pouring and hand interaction; RGB inset, generated objects, 3D scene, camera trajectory |

Both excerpts retain their original 1920 × 1080 canvas at 10 fps, with the RGB input, segmentation, and object close-up beside the 3D view. The manifest records source descriptions and edit intervals without exposing machine-specific paths.

To transcode the original source clips into a separate checkout, provide the supplementary directory and self-collected source video. The script writes the original layouts and does not recreate the edited film or custom crops.

```bash
python grc-pose-site/scripts/prepare_video_media.py \
  --ffmpeg /path/to/ffmpeg \
  --supplementary-dir /path/to/supplementary/videos \
  --self-demo /path/to/self-collected-demo.mp4
```

The preparation helper requires `ffmpeg` and Pillow (`python -m pip install Pillow`).

Choose a baseline to compare synchronized videos side by side. Select **Wipe** to drag the divider across the same frame. The 3D viewer loads point clouds in small groups as you move through the sequence.
