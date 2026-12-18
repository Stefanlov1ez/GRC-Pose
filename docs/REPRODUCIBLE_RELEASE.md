# Reproducing the tracking demo

Run from the repository root after [installation and model setup](../README.md#installation).

```bash
sha256sum -c demo/SHA256SUMS
python run_demo.py
python demo/check_tracking.py
python visualize.py --export-only
```

The [sample](../demo/assets/marker) contains 12 consecutive RGB frames and prepared observations. The default profile builds a bank of 24 hypotheses per frame. [The check](../demo/check_tracking.py) verifies both geometric branches in every frame, unique ranks, all 17 input features from Eq. A2, membership of the reference pose in the bank, and finite homogeneous transforms at each stage. The [output guide](../demo/README.md#outputs) lists the intermediate files.

## How the demo selects a pose

1. [GeoCorr-Matcher](../mot_adapter/scripts/geocorr.py) estimates local matches for each proposal. PnP and Kabsch generate separate branches. The [union](../mot_adapter/support.py) retains candidates from both branches before scoring them against the [surface atlas](../mot_adapter/scripts/surface_atlas.py).
2. The [solver](../mot_adapter/models/solver_coupled_correspondence_mot_v2.py) fits a bounded update on even-indexed anchors and measures the change in residual on odd-indexed anchors. It separately solves on all anchors for pose refinement. One pose per rank enters the fixed bank. [LoFTR](../mot_adapter/scripts/dense_evidence.py) measures render-to-frame alignment at that pose.
3. The [memory model](../mot_adapter/scripts/surface_memory.py) uses 64 surface anchors and momentum 0.95. This demo uses the highest posterior candidate in the fixed bank as the reference for adaptation and fusion. The memory model also exports its continuous estimate separately. With `--no-memory`, a dynamic program selects the reference by score and temporal continuity.
4. The [motion estimator](../mot_adapter/scripts/motion.py) uses 512-pixel crops and an inlier threshold of 3% of the mesh bounding-box diagonal. Unreliable edges are skipped. The [posterior](../mot_adapter/models/amortized_geometric_posterior_mot_v24.py) adapts over the full recording. [Fusion](../mot_adapter/scripts/fuse_standard_video_pose_subspaces.py) preserves reference translation and scale and limits rotation changes by posterior uncertainty and support. On this short clip the final pose can be very close to the reference. Check `rotation_weight_mean` in `mot/grc_pose_fused/subspace_fusion_summary.json`.

## Independent checkpoint replay

```bash
python demo/run_precomputed_demo.py
```

This check uses [96 frames of precomputed support](../demo/README.md#checkpoint-replay) and the corresponding recording-specific checkpoint. It compares the output against saved matrices with an absolute tolerance of 0.001. It needs no DINOv3 or LoFTR download.

The samples contain no ground-truth poses. They test the tracking implementation and checkpoint replay. The [paper](../grc-pose-site/assets/paper/GRC-Pose.pdf) uses dataset-specific preprocessing, alignment, budgets and evaluation protocols. These demos do not reproduce the benchmark tables or the strict causal evaluation.
