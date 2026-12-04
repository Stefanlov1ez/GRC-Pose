# GRC-Pose Single-Frame 3D Inspector

The browser-native inspector includes three representative single-frame examples. Each view shows the RGB input, RGB-colored VGGT scene points, camera geometry, and the SAM3D object mesh placed by GRC-Pose.

From this directory, run:

```bash
python app_3d.py --host 127.0.0.1 --port 7863
```

Then open <http://127.0.0.1:7863>. The local server uses Python's standard library; the browser requires WebGL.
