# GRC-Pose release structure

This release follows four recurring patterns in established 6D pose repositories: an explicit environment, a named weight/model zoo, a small runnable example, and a clear boundary around upstream data and checkpoints.

| Reference implementation | Public release pattern used as a reference |
| --- | --- |
| [FoundationPose](https://github.com/NVlabs/FoundationPose) | Separate Docker and Conda setup; explicit model/demo-data download; one-command model-based demo. Its README cites [BundleSDF](https://github.com/NVlabs/BundleSDF). |
| [MegaPose](https://github.com/megapose6d/megapose6d) | Conda or Docker setup, a model zoo, a download command for pretrained weights, and a concrete inference tutorial. |
| [BundleSDF](https://github.com/NVlabs/BundleSDF) | Specifies the demo input folder layout and run command, while documenting restrictions on redistributing upstream components. |
| [SAM-6D](https://github.com/JiehongLin/SAM-6D) | Documents checkpoints, Docker setup, the RGB/depth/camera/CAD input contract, and a custom-data demo command. |

As a citation-oriented sample, OpenAlex reported approximately 1,113 citations for FoundationPose, 346 for MegaPose, 319 for BundleSDF, and 289 for SAM-6D when checked on 2026-12-04. Counts change over time; see the [FoundationPose](https://api.openalex.org/works/https://doi.org/10.1109/cvpr52733.2024.01692), [MegaPose](https://api.openalex.org/works/https://doi.org/10.48550/arXiv.2212.06870), [BundleSDF](https://api.openalex.org/works/https://doi.org/10.1109/cvpr52729.2023.00066), and [SAM-6D](https://api.openalex.org/works/https://doi.org/10.1109/cvpr52733.2024.02636) records.

## What this release makes runnable

The repository includes a CPU-capable, single-command posterior demo with its matching sequence-adapted checkpoint and precomputed candidate/geometry inputs. The exact invocation and expected files are in [`demo/README.md`](../demo/README.md). This exercises the released neural posterior and its support-contained fusion.

The demo begins after object generation, scene reconstruction, and candidate construction. Those upstream components use separate model repositories and checkpoints. Their weights are not copied into this repository: obtain them from the official sources, follow each source project's access terms and license, and prepare the GRC-Pose candidate/support inputs before running the full raw-video pipeline.

## Release boundaries

- The included posterior checkpoint is adapted to the bundled marker sequence. It is a replay checkpoint for this sample, not a universal checkpoint for novel objects.
- The included demo inputs are self-collected sequence features and geometry. The raw MCAP and camera frames are excluded.
- The project-page videos are qualitative visualizations. They are not needed to run the posterior demo.
- The benchmark metrics in the root README are paper results; they are not produced by the bundled 96-frame sample command.

The full paper, supplementary material, protocols, and result tables remain the sources for benchmark reproduction.
