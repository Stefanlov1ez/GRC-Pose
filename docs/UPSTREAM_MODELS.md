# Upstream models and weight access

The repository's included demo runs the GRC-Pose posterior and geometric fusion stages from precomputed candidate support. It does not download or redistribute the large upstream foundation-model checkpoints that produce segmentation, object geometry, scene geometry, and dense features from raw video.

For a raw-RGB reproduction, obtain the required code and checkpoints from their official sources and follow their current setup, access, and license terms:

| Upstream component | Official source | Role in the raw-video pipeline |
| --- | --- | --- |
| SAM 3 | [facebookresearch/sam3](https://github.com/facebookresearch/sam3) | Video object masks |
| SAM 3D Objects | [facebookresearch/sam-3d-objects](https://github.com/facebookresearch/sam-3d-objects) | Single-view object geometry prior |
| VGGT | [facebookresearch/vggt](https://github.com/facebookresearch/vggt) | Feed-forward scene geometry and camera estimates |
| DINOv3 | [facebookresearch/dinov3](https://github.com/facebookresearch/dinov3) | Dense visual descriptors |

The reference research repositories follow the same separation. [FoundationPose](https://github.com/NVlabs/FoundationPose) publishes separate Docker/Conda setup, checkpoint and demo-data downloads, and a runnable demo. [MegaPose](https://github.com/megapose6d/megapose6d) provides a model zoo, a checkpoint download command, and an inference tutorial. [BundleSDF](https://github.com/NVlabs/BundleSDF) documents its example-data layout and explicitly calls out upstream license limits. [SAM-6D](https://github.com/JiehongLin/SAM-6D) gives a custom-input contract and checkpoint/Docker instructions. Their papers had approximately 1,113, 346, 319, and 289 citations respectively in the OpenAlex lookup performed on 2026-12-04; counts change over time. OpenAlex records: [FoundationPose](https://api.openalex.org/works/https://doi.org/10.1109/cvpr52733.2024.01692), [MegaPose](https://api.openalex.org/works/https://doi.org/10.48550/arXiv.2212.06870), [BundleSDF](https://api.openalex.org/works/https://doi.org/10.1109/cvpr52729.2023.00066), and [SAM-6D](https://api.openalex.org/works/https://doi.org/10.1109/cvpr52733.2024.02636).

The official upstream checkpoints are not bundled here. They are several gigabytes in total, may require account access or license acceptance, and have their own redistribution terms. The sequence-adapted posterior checkpoint required by the included demo is small and is bundled under [`demo/weights/`](../demo/weights/).
