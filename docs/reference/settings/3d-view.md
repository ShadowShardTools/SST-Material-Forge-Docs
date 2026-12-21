---
title: 3D View
description: The 3D View page's settings — Map limit, Stream 3D View maps and Occlusion culling — with their defaults, their choices, what they cost and when to change them.
sidebar_position: 3
---

How every 3D View draws the scene, on this machine. The gizmos are not here: each 3D View has its own, set from the **Gizmos** button on its bar (see [Gizmos](../../concepts/scenes/shading-and-gizmos.md#gizmos)), and how each shades the scene is set on its own bar too.

![The Settings window on its 3D View page: Map limit and Stream 3D View maps under Maps, and Occlusion culling under Performance](/img/guide/settings/3d-view.png)

Every setting here applies at once, in every 3D View of every window. **Reset page…** at the top puts them all back to their defaults (see [Putting settings back](index.md#reset)).

| Setting | Default | Section |
| --- | --- | --- |
| [Map limit](#map-limit) | Auto | Maps |
| [Stream 3D View maps](#stream-3d-view-maps) | On | Maps |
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

### Stream 3D View maps {#stream-3d-view-maps}

Each material's maps are shown at the size the picture needs, not at the material's own: about one texel a pixel, by how near each surface is, how large it shows, and how often its material repeats over it. A wall across the room is shown at 512 × 512 while the one beside the camera is at 2048 × 2048, and a material nothing in the picture shows is held at 128 × 128 (64 × 64 when the graphics card is short of memory). Sizes never go past the material's own Resolution or the [Map limit](#map-limit). Twice a second the 3D View also checks what its pixels actually read: a surface seen edge on, or mostly hidden behind another, is held at the smaller size its pixels read rather than the size its distance suggests. **Render Image** does not use this check, so its pictures are the same whenever they are taken.

- **Control:** checkbox. **Default:** on.
- **Applies:** at once, in every 3D View.

**How sizes change:** a surface that comes nearer is sharpened at once, the largest on screen first. One still in view that goes further away keeps its size while there is room for it; one out of view steps down a size every five seconds towards the smallest, so turning back soon finds it as it was. Saved maps keep smaller copies of themselves too, from a quarter of the material's size down to 64 × 64, so a material shown far away reads only those, never its full maps. Materials shown from their saved maps are read in turn, a few at a time and the largest on screen first, so flying through a scene of many materials keeps the editor responsive rather than reading them all at once.

**Within the graphics card's memory:** every map the 3D Views hold counts against the share of the graphics card's memory they are given. When they would pass it, sizes are let go one step at a time — first those kept larger than their surfaces now need, then surfaces out of view, the longest unseen first (down to 64 × 64), then the largest on screen — until everything fits. A surface on screen shown smaller than it needs is said once, in a notice; it sharpens again as soon as there is room. A height map is never made smaller: it moves the surface, and both views must put it in the same place. A material edited in tiles at 8192 is shown at its full size, as before. **Render Image** waits until every material it shows is at a size above what its pixels need before it takes its picture.

**Materials nobody has open:** once a material has been evaluated and you are not editing it — its graph is not open in a Graph panel, the Node View or Properties — it is shown from its saved maps at the size the 3D Views need, and what evaluating it held on the graphics card is let go. Walking up to it sharpens it from those maps; nothing is evaluated again until you open it or change something it uses. With [Save evaluated materials in projects](editor.md#save-evaluated-materials-in-projects) off, its maps are kept in memory for this, never in the project.

**Materials no camera faces:** a material in the scene that no 3D View's camera faces — a little wider than the picture, so one just off its edge counts — and that has no saved maps at its current settings is not evaluated until a camera turns to it. In a Ray Traced view every material counts as faced, as its rays reach them all. Those it faces are evaluated nearest first, two at a time, so the surfaces filling the picture come in first. **Render Image** evaluates and waits for the materials its own camera faces; while light or reflection probes bake, every material is held at the size their captures need — twice the largest reflection probe's **Resolution**, or 256 × 256 for light probes — never more than its own, so a bake is the same wherever the 3D View's camera stands and a scene of many materials bakes within the graphics card's memory. A bake waits for every material to come in at that size before it captures anything.

**Ray Traced:** the Ray Traced view sizes maps by what its camera sees as well, surfaces hidden behind others included, and holds every material out of its view at 256 × 256, as reflections and bounced light still read it. Small materials share the ray tracer's memory, so a scene of many materials fits where it would not have before. While the picture is still, no size steps down, as that would start the picture again.

**Ray Traced, far away:** the ray tracer keeps smaller levels of every material's maps up to 4096 × 4096 too, made as the 3D View's are (colors averaged as light, Roughness raised for the bumps averaged away), and each ray reads the level that fits how wide a patch of the surface it covers: a camera ray by its pixel, a bounced one the wider the rougher the surface it bounced from. Finely detailed surfaces far away settle with less noise in fewer samples. The levels take a third more of the ray tracer's memory; maps of 8192 × 8192 keep their full size only, as their levels would pass what one texture may take.

**Made smaller as they look:** a map shown smaller — and every smaller level the 3D View keeps of it for surfaces further off — is averaged as it would look, not only as its numbers average. Colors are averaged as light, so fine detail keeps its brightness rather than turning darker (black and white pixels make a light gray, not a middle one). A normal map's directions are averaged, and the bumps they no longer show make Roughness rise instead, so a bumpy surface far away stays as rough as it looked rather than turning smooth and shiny (OpenPBR materials in the Raster view keep their Roughness as it is: their normals are kept as two values, which say nothing of the bumps averaged away). A material with **Alpha Clip** keeps the share of the surface its threshold kept at full size, so leaves, wires and fences do not thin out or vanish in the distance; the edge of what is kept is dithered. Streamed or not, colors in the Ray Traced and Raster pictures are as bright as with every map whole.

**What it costs:** a surface may look soft for a moment as you fly towards it. The **Map size** channel of the 3D View's **Debug** shading shows the size each part needs (see [Shading](../panels/3d-view/shading.md)).

**When to change it:** turn it off to see every map at its material's size whatever the distance, or to compare; leave it on for scenes of many materials, which otherwise hold every map whole on the graphics card.

## Performance {#performance}

### Occlusion culling {#occlusion-culling}

The 3D View's Raster cameras and every reflection probe capture skip the models, and the parts of them, hidden behind others. The picture is the same, and a scene of many models — a room of rooms — draws faster. Shadows still come from everything, and the Ray Traced view is not affected.

- **Control:** checkbox. **Default:** on.
- **Applies:** at once, in every 3D View.

**What it costs:** what hides what is read from the frames just drawn, so as the camera moves fast, a model coming out from behind another can, rarely, appear a frame late.

**When to change it:** turn it off if a model ever pops in late as you orbit, or to compare speeds; leave it on otherwise — a scene of a few models loses nothing by it.
