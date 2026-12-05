# EventVLA: Where Actions Meet the World

**Training-time gripper-event supervision for continuous vision-language-action policies.**

EventVLA predicts the 3D tool-center-point (TCP) position of each arm's next gripper event from shared multimodal features. These spatial targets help ground continuous action learning in task-critical interaction locations. The auxiliary branch is used only during training: no extra prefix tokens or inference overhead are introduced.

![EventVLA overview](assets/architecture.png)

## Project website

[Explore the EventVLA project page](https://augwrite.github.io/EventVLA/) for the method, interactive results, and demonstration analysis. Website source is in [`site/`](site/); see [website maintenance instructions](docs/website.md).

## Release status

This repository is being prepared for the EventVLA code release. Implementation and usage instructions will be added here as they become available.

| Resource | Status |
| --- | --- |
| Paper / arXiv | Link to be added |
| Dataset | Link and access instructions to be added |
| Code | Release in preparation |

## Overview

- **Per-arm event targets:** each arm independently selects its next demonstrated gripper event.
- **Compact spatial supervision:** a lightweight auxiliary head predicts the event's 3D TCP position from the existing VLA prefix.
- **Unchanged deployment:** the auxiliary branch is removed at inference, retaining the continuous action-generation path.

## Repository layout

```text
EventVLA/
├── assets/     # Figures used in this README
├── docs/       # Paper, dataset, and release information
└── site/       # GitHub Pages project website
```

Training, evaluation, and data preparation instructions will accompany the implementation.

## Paper and data

See [docs/resources.md](docs/resources.md) for the paper and dataset release status. The arXiv link and dataset links will be added once available.

## Citation

Citation details and BibTeX will be added when the arXiv preprint is available.
