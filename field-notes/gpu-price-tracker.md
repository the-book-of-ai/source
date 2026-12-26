# United Compute GPU Price Tracker (to investigate)

- **URL:** https://unitedcompute.ai/gpu-price-tracker
- **Status:** To investigate
- **Checked:** 2026-12-26 01:04 UTC

## What it is

Live cloud GPU rental price and stock tracker covering **75/79** rentable GPUs across **65 clouds**, with checks reported every 15 minutes. Each GPU links to a dedicated detail page (e.g., `/gpu-price-tracker/h100-sxm`) and each provider links to a cloud profile (e.g., `/gpu-clouds/vast-ai`).

This is from the same site (`unitedcompute.ai`) referenced in `appendices/_gpu_gallery.qmd` for the GPU trading card snapshots.

## Snapshot (2026-12-26 01:04 UTC)

| GPU | VRAM | Clouds | Best quote | 7-day range ($/hr) | Notes |
| --- | --- | --- | --- | --- | --- |
| H100 SXM | 80 GB | 21 | Vast.ai | $2.09–$3.02 | Table shows $1.94 (IN STOCK); header says from $2.88/h |
| H200 SXM | 141 GB | 19 | Vast.ai | $3.50–$4.59 | IN STOCK ($3.23) |
| B200 SXM | 180 GB | 13 | Daytona | $6.60–$7.49 | HIGH STOCK ($7.49) |
| B300 SXM | 288 GB | 12 | Vast.ai | $7.70–$8.25 | IN STOCK ($6.89) |
| RTX 4090 | 24 GB | 25 | Clore.ai | $0.28–$0.35 | HIGH STOCK ($0.20) |
| RTX 5090 | 32 GB | 25 | Clore.ai | $0.45–$0.50 | HIGH STOCK ($0.39) |
| AMD MI300X | 192 GB | 3 | Hot Aisle | $2.99–$2.99 | HIGH STOCK ($2.99) |
| AMD MI355X | 288 GB | 1 | Daytona | $6.20–$6.20 | HIGH STOCK ($6.20) |
| GB200 | 186 GB | 1 | Vast.ai | — | LOW STOCK ($9.39) |
| GB300 | 288 GB | 1 | Vast.ai | — | LOW STOCK ($9.75) |
| AMD MI325X | 256 GB | 0 | — | — | SOLD OUT in snapshot |
| B300 PC | 288 GB | 0 | — | — | SOLD OUT in snapshot |

## Things to investigate

- How United Compute sources, normalizes, and verifies prices (on-demand vs. spot vs. reseller/P2P marketplaces like Vast.ai and Clore.ai).
- Why the page header (`from $2.88/h at Vast.ai`) differs from the H100 SXM table row (`$1.94` / 7-day range `$2.09–$3.02`).
- Whether there is a public API, JSON feed, or clear license/attribution policy we can cite or consume.
- Whether to link it from `appendices/_gpu_gallery.qmd` (currently plain text `unitedcompute.ai`) or `chapters/03-running-a-model.qmd`.
