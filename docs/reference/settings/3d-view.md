---
title: 3D View
description: The 3D View page's settings — Map limit and Occlusion culling — with their defaults, their choices, what they cost and when to change them.
sidebar_position: 3
---

How every 3D View draws the scene, on this machine. The gizmos are not here: each 3D View has its own, set from the **Gizmos** button on its bar (see [Gizmos](../../concepts/scenes/shading-and-gizmos.md#gizmos)), and how each shades the scene is set on its own bar too.

![The Settings window on its 3D View page: Map limit under Maps, and Occlusion culling under Performance](/img/guide/settings/3d-view.png)

Both settings apply at once, in every 3D View of every window. **Reset page…** at the top puts both back to their defaults (see [Putting settings back](index.md#reset)).

| Setting | Default | Section |
| --- | --- | --- |
| [Map limit](#map-limit) | Auto | Maps |
| [Occlusion culling](#occlusion-culling) | On | Performance |

## Maps {#maps}

### Map limit {#map-limit}

The largest size the 3D View shows a material's maps at. Larger maps are averaged down to it for the 3D View alone: a material keeps its own resolution, and its exports, bakes and saved maps use it, whatever this says.

- **Choices:** **Auto**, **2048 × 2048**, **4096 × 4096** or **8192 × 8192**.
- **Default:** Auto. The list says what Auto gives on this machine, as "Auto (4096 × 4096 on this GPU)".
- **Applies:** at once, in every 3D View.

**What Auto gives:** 8192 × 8192 on GPUs likely to have 12 GB of memory or more, 4096 × 4096 on 6 GB or more, and 2048 × 2048 otherwise — and on a GPU nothing is known of, or a software renderer. As for [GPU memory for node outputs](editor.md#gpu-memory-for-node-outputs), the amount is estimated, as the browser engine never tells the editor how much memory a card has.

**What it costs:** the 3D View keeps a copy of every map it shows. A copy at 4096 holds four times the memory of one at 2048, and one at 8192 sixteen times. Copies above 2048 share one amount of GPU memory — a third of what the card is likely to have, a quarter on integrated graphics; a GPU nothing is known of gets none, so its copies stay at 2048. A material whose copies do not fit is shown at the largest size that does, or 2048, until room frees; the first time that happens in a session a notice says "Some 3D View maps are shown at …". The amount also shrinks as the rest of what the editor holds on the graphics card grows: as node outputs, images or bakes fill the card, the largest copies step down by themselves — 8192 to 4096 to 2048 — rather than run it out, and step back up once room returns.

**When to change it:**

- **2048 × 2048** on integrated graphics or a card with little memory, or when a scene of many large materials is slow to draw.
- **8192 × 8192** on a large card when you need to judge 8k detail up close in the 3D View. To look at one node's image at full size instead, the Node View has a **Resolution** of its own, up to 8192 × 8192 (see [Node View](../panels/node-view/index.md)).
- Auto suits most machines.

See [Resolution and GPU memory](../../concepts/resolution-and-gpu-memory.md).

## Performance {#performance}

### Occlusion culling {#occlusion-culling}

The 3D View's Raster cameras and every reflection probe capture skip the models, and the parts of them, hidden behind others. The picture is the same, and a scene of many models — a room of rooms — draws faster. Shadows still come from everything, and the Ray Traced view is not affected.

- **Control:** checkbox. **Default:** on.
- **Applies:** at once, in every 3D View.

**What it costs:** what hides what is read from the frames just drawn, so as the camera moves fast, a model coming out from behind another can, rarely, appear a frame late.

**When to change it:** turn it off if a model ever pops in late as you orbit, or to compare speeds; leave it on otherwise — a scene of a few models loses nothing by it.
