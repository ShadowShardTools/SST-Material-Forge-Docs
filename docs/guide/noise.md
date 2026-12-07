---
title: 2D Noise
sidebar_position: 13
description: The rules every noise node shares, from range and tiling to octaves and warp, and which noise to reach for.
---

The noise nodes share one set of rules, so what you learn on one holds on the rest:

- **They run 0 to 1.** A value noise leaves as **Pivot** + **Amplitude** × the noise, clamped to 0 to 1: at the defaults that is the noise's own range, **Amplitude** is contrast and **Pivot** is balance. Worley's four channels each fill 0 to 1 too.
- **They tile.** Every lattice wraps, so a noise meets itself across the texture's edges at any setting. In a material On model over several UDIM tiles it meets the next tile instead, and wraps at the edges of the whole set of tiles (see Working over a model's surface).
- **Scale** is cells per repeat — in a material over several UDIM tiles, cells across one tile — on a slider that runs from one cell to as many as the image has pixels; a finer noise would only alias.
- **Octaves** add finer detail, each **Lacunarity** times as fine and **Diminish** times as strong, without losing contrast as they add up. An octave finer than the image can show fades out, so a 256-pixel preview looks like the 4K bake rather than a noisier one.
- **Shape**: **Warp** bends the noise with a noise of its own, **Warp Scale** times as fine and **Warp Detail** octaves deep; **Stretch** draws its cells into rows or columns, as far as 64 times.
- **Channels** gives up to four independent noises at once, one per channel, from one node.

Which to reach for: **Fractal** for clouds, dirt and any organic variation (Ridged and Billow octaves for crests and lobes); **Worley** for cells, stones and cracks, with octaves for crystal and crackle and a Metric for round, diamond or square cells; **White** for grain, one value a pixel at the largest Scale, Gaussian for film and sensor grain; **Blue** for even dithering and stippling; **Anisotropic** for brushed metal, wood and fibre; **Gabor** for local, oriented streaks such as sanding and weave; **Wave** for interference, ripples and moiré; **Flake** for metallic paint; **Curl** to warp other images into swirls.
