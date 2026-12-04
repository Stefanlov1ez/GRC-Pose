# Runnable posterior demo

This demo replays the GRC-Pose posterior and geometric fusion stages on one bundled, self-collected marker sequence. It includes the exact per-sequence checkpoint, 96-frame candidate support, the geometric parent trajectory, and RGB-derived motion edges. The original RGB video, MCAP, camera files, and upstream SAM3/SAM3D/VGGT weights are not included.

The checkpoint is adapted to this sequence and is **not a universal pretrained model**. This small demo starts after SAM3D/VGGT feature extraction and correspondence solving. It is meant to verify the released posterior code and checkpoint end to end; it does not run the raw-video preprocessing pipeline.

## Environment

Install the CPU demo environment with Conda or Mamba:

```bash
conda env create -f environment.yml
conda activate grc-pose-demo
```

For an NVIDIA GPU with a CUDA 12.1 compatible driver, use:

```bash
conda env create -f environment.gpu.yml
conda activate grc-pose-demo-gpu
```

The bundled demo requires Python 3.11, NumPy 1.26.4, and PyTorch 2.5.1. It uses the Python and PyTorch APIs only; the full raw-video pipeline has additional dependencies listed in [upstream model setup](../docs/UPSTREAM_MODELS.md).

## Run

From the repository root:

```bash
python demo/run_precomputed_demo.py --device auto
```

Use `--device cpu` to force CPU execution or `--device cuda:0` to require the first NVIDIA GPU. The runner loads the included posterior weights, computes 96 frame-level posterior updates, applies the support-contained geometric fusion, and writes one 4 × 4 pose matrix per frame under `demo/output/fused/marker_demo_96f/ob_in_cam/`.

The reference fused poses are in [`reference/marker_demo_fused_poses.jsonl`](reference/marker_demo_fused_poses.jsonl). The runner prints the maximum absolute difference from that reference. Small numeric differences can occur across PyTorch versions and devices.

Verify the bundled weight and data files with:

```bash
sha256sum -c demo/SHA256SUMS
```

## Demo assets and weights

- [`assets/marker_demo_96f/candidates.jsonl`](assets/marker_demo_96f/candidates.jsonl): 96 frames × 16 precomputed candidate poses and matcher features.
- [`assets/marker_demo_96f/parent/`](assets/marker_demo_96f/parent/): geometry-only parent poses used for self-supervision and support containment.
- [`assets/marker_demo_96f/motion.json`](assets/marker_demo_96f/motion.json): RGB-derived adjacent-frame motion edges.
- [`weights/marker_demo_posterior_seed41.pt`](weights/marker_demo_posterior_seed41.pt): 5.1 MB sequence-adapted posterior state dict, generated with seed 41 and 48 adaptation epochs.
- [`assets/marker_demo_96f/manifest.json`](assets/marker_demo_96f/manifest.json): sample provenance and protocol summary.

This checkpoint was adapted on the same sequence's geometric candidate support and parent trajectory. No ground-truth pose labels or external pose tracks were used. Applying it to another video is outside this checkpoint's scope; new videos require their own upstream candidate support and recording-local adaptation.
