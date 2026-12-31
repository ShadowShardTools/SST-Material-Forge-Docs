---
title: Graphs and evaluation
description: How a graph is turned into maps on the GPU, what is evaluated and when, what is kept, and how inputs, settings and maps differ.
sidebar_position: 6
---

A material is a graph of nodes, and **evaluating** it is running those nodes to make its maps. This page explains how that happens, so you can tell why a change shows at once, why a large graph stays within memory, and why a material you are not looking at costs nothing. The numbers — sizes, memory amounts, the settings that change them — are on [Resolution and GPU memory](./resolution-and-gpu-memory.md).

## Every node runs on the GPU {#every-node-on-the-gpu}

Each node is a small program that runs on your graphics card, one pixel at a time, and gives one or more outputs: an image at the node's resolution, or something that is not an image — a curve, a matrix, a structure of several images. There is no slower path on the processor. **Text** and **SVG** are the exceptions in part: they lay out type and drawings on the processor first, then hand the result to the GPU like any other image. [Custom nodes](../reference/shader-language.md) are compiled for the GPU too, and run as the built-in ones do.

A node runs after every node it reads. Where several orders would do, the editor picks the one that holds the fewest results at once — it finishes one branch of the graph before starting the next — so what a graph needs at a time depends on how wide it is, not on how many nodes it has.

## What is evaluated, and when {#what-is-evaluated}

The editor evaluates only what someone is looking at:

| Who looks | What is evaluated |
| --- | --- |
| A Graph panel showing the material | Every node, so each has its thumbnail and the Node View can show any of them |
| A 3D View showing the material on a model | The channels its shading draws — in Solid, only the Height where the surface is displaced and the Opacity where it is see-through |
| A bake of a material's maps, Render Image, the command line | What the maps or the picture need, and nothing else |
| Nobody | Nothing |

A material nobody looks at is never evaluated — not in the background, not when the project is saved — nor one in the scene that no 3D View's camera faces, until one turns to it (the scene's **Stream maps**: see [Scene](../reference/properties/scene.md#stream-maps)). If the project kept its maps from the last time it was evaluated (**Settings → Editor → Save evaluated materials in projects**, on to begin with), those are shown instead, so a scene full of materials opens at once and only a material that has changed since is evaluated again.

When you change something, only the node you changed and the nodes downstream of it run again; everything upstream keeps its result. While you drag a slider, what it changes renders at a lower size for the moment and at full size as you let go (see [Resolution and GPU memory](./resolution-and-gpu-memory.md)). The foot of each Graph panel says how long the graph last took to evaluate, or that it is evaluating now, and the **GPU cost heatmap** button in the graph's header shows on each node how much GPU time it took — the place to look when a graph feels slow.

A node that cannot be evaluated shows a red badge; select it and Properties says why (see [Troubleshooting](../reference/troubleshooting.md#when-something-goes-wrong)).

## What is kept {#what-is-kept}

- **Thumbnails** are taken as each node renders, and kept.
- **Intermediate results** are let go as soon as nothing left to render needs them. The ones most costly to make again are kept longest, and some of those are moved into your computer's memory rather than thrown away. How much the graph's results may hold on the card is **Settings → Editor → GPU memory for node outputs**.
- **One-value results** — a Constant, an input's value, a blend or math node fed only such values, an Output channel set to one value — are held as that single value rather than an image of it, and cost next to nothing. Such a node says *Uniform* under its thumbnail.
- **Only the material you are editing** keeps its intermediate results. Every other material keeps just its finished maps, for the 3D View — and once it is kept as evaluated, not even those on the graphics card: the 3D View shows it from the kept maps at the size its picture needs (the scene's **Stream maps**: see [Scene](../reference/properties/scene.md#stream-maps)).
- **The finished maps** of every material evaluated are kept in the project file when it is saved, so it opens without evaluating them again (see [Saving, opening and exporting](../how-to/saving-and-exporting.md)).

## Resolution, precision and bit depth {#resolution-and-precision}

Each material and subgraph has its own **resolution**, 64 to 8192, which every node in it renders at unless the node sets a size of its own; a subgraph used in a material renders at that material's size. Its **precision** — 16-bit float by default, 32-bit float, or 8-bit — is how each result is held between nodes, and a node's own **Bit Depth** can hold that one node apart. Exports are baked at their own size and at the precision their format needs, whatever the material is set to. All of this is explained on [Resolution and GPU memory](./resolution-and-gpu-memory.md).

## Large images in tiles {#large-images-in-tiles}

A material at 4096 or 8192 can need more memory at once than node outputs may hold. Then the editor shows it at 2048 while you edit, and once your edits settle renders it at full size a part at a time, in tiles, the status bar saying **Refining** and which tile it is on. An export or bake too large for the card is cut into tiles the same way, and the image comes out exactly as it would whole. Most nodes read only near each pixel and are cut into tiles; the few that may read anywhere in the image — a warp, a transform, Find Islands, an automatic range — are rendered whole first, and the tiles read their result. See [Resolution and GPU memory](./resolution-and-gpu-memory.md) and [Saving, opening and exporting](../how-to/saving-and-exporting.md).

## Inputs, settings and maps {#inputs-settings-and-maps}

Three words that are easy to mix up:

| Word | What it is | Where you set it |
| --- | --- | --- |
| **Setting** | A value of one node — a noise's Scale, a blur's Radius | The node's Properties |
| **Input** | A value of the whole material or subgraph — a wear amount, a tint, a switch — read by as many nodes as you like, and the port a subgraph's node shows | The **Inputs** panel; the material's **Settings** and presets in its Properties |
| **Map** | An image: what a node outputs, what a port carries, and what a material gives on each channel of its Output | Wires between ports |

They meet in two places. A setting with a plug beside it can show a port and be **set by a wired map**, pixel by pixel ([Driving settings with images](../how-to/driving-settings-with-images.md)), or by an input, as one value everywhere ([Material settings and presets](../how-to/material-settings-and-presets.md)). And a material's inputs are what someone who uses it changes, without opening its graph.

When a wire joins ports of different kinds, the value is converted on the way: a color read by a grayscale port gives its luminance, and a grayscale image read by a color port gives the same value in red, green and blue. The colors of ports, and the range of values they carry, are on [Ports and values](./ports-and-values.md).

### One seed for the whole material {#material-seed}

The material's **Seed**, a setting of its **Output**, varies every node at once. Each node's own **Seed** that is not exposed is mixed with it, so changing that one number gives another version of the whole material — other bricks, other noise, other scatter — with nothing else touched. At 0, its default, each node is exactly as its own seed makes it.

- A node's Seed still sets that node apart from the others: two noises of different seeds stay different under every material Seed.
- **Expose** a node's Seed to keep it as it is: an exposed Seed is the node's own, or what is wired to it, whatever the material's Seed is.
- A subgraph's node has a Seed of its own, which follows the material's in the same way; the nodes inside the subgraph follow that one, so two copies of a subgraph differ, and each changes with the material.
