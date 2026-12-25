---
title: Making a texture tile
description: Keeping a material tileable from its first node to its export, checking it for seams, and the nodes and settings that break tiling.
sidebar_position: 9
---

A tileable texture repeats without a seam: its left edge carries on into its right, its top into its bottom. Most of what the editor makes tiles by itself, so the work is mostly in not breaking it — and in mending the images that arrive from outside with seams of their own. For a material built step by step, see the tutorial [A tiling brick material](../tutorials/tiling-material.md).

## What tiles by itself {#what-tiles-by-itself}

- **Every noise.** All the 2D Noise nodes tile at any setting: their **Scale** counts whole cells across the image, and each finer octave is rounded to whole cells too (see [2D Noise](../concepts/node-families/noise.md)).
- **The patterns.** Checkerboard and Grid fill the image with whole cells; Shape and Scatter bring a shape that crosses an edge back in at the opposite one; Bricks tiles with an even row count where rows are offset (see [Shapes and patterns](../concepts/node-families/shapes-and-patterns.md)).
- **Splines.** A curve that runs off one edge carries on from the other wherever a spline node's **Tile** is on, as it is to begin with (see [2D Splines](../concepts/node-families/splines.md)).
- **Filters that read their neighbours** — blurs, Height to Normal, Height to AO and the rest — wrap round the edges while their **Sampling** is **Repeat**, the default, so what they do at one edge matches the other.
- **Tile It**, **Anti-Tile** and **Make Seamless** give a tiling result by design (below).

## Check it for seams {#check-for-seams}

- **Tile 3×3** in the bar at the foot of the Node View shows the image repeated three times each way, so a seam shows as a line or a jump between copies. Turn it on for the material's final maps, and for any node you suspect. The **Grid** in its **Gizmos** menu marks where each copy's edges are.
- In the 3D View, raise a model's **Tiling** in its material slot so the material repeats across it: a seam shows as a repeating line on the surface. A plane or cube shows it best.
- Look at the **Normal** and **Height** as well as the color. A height map can meet itself in value but not in slope, which a normal map then shows as a crease.

## Mend an image that does not tile {#mend-an-image}

A photo or a scan imported as a texture has edges that do not meet. Wire it through **Make Seamless** (Transform):

| Mode | What it does | Use it for |
| --- | --- | --- |
| **Blend** | Cross-fades the image with a copy of itself shifted half a tile, only near the edges, over **Width**; **Seam Noise** wobbles the band so it stops reading as straight lines | Most photos and scans: the middle is left as it was |
| **Mirror** | Reflects the image so opposite edges read the same pixels: exact, but the whole image is squeezed to half its size each way and shown four times, mirrored | Patterns where a symmetrical result is fine |

Do this before anything else reads the image, so every map made from it tiles too.

## Repeat without showing the repeat {#hide-the-repeat}

- **Tile It** repeats an image in a grid of whole copies, each varied as you choose: mirrored, flipped, turned by quarter turns, shrunk or shifted at random, rows offset for a half-brick bond. The result tiles.
- **Anti-Tile** covers a large surface with copies of an already tileable image, each shifted and turned at random and blended into its neighbours, so the eye finds no grid. Its input must tile first: a seam in it shows inside every copy.

## What breaks tiling {#what-breaks-tiling}

Tiling breaks where a node reaches past an edge and finds something other than the opposite edge, or moves the image by something other than whole repeats:

- **Sampling set to Mirror, Black, White or Transparent.** Every node that reads a texture has it, under **Sampling**: anything but **Repeat** says the image has an edge, so a blur or a filter darkens, lightens, fades or reflects along it. Keep Repeat for tiling textures, and a border only for decals and trims (see [Working in coordinates](../concepts/node-families/coordinates-and-sampling.md)).
- **Scales and turns that are not whole repeats.** A **UV Transform** scaled by 1.5, or turned by anything but a quarter turn, cuts the repeat part way. **Skew** keeps tiling only at whole-number amounts. **Polar Transform** and **Swirl** bend the image round a center, and **Perspective Pin** draws it into a shape, which no longer meets at the edges.
- **Crop** and **Auto Crop** stretch or cut out a rectangle, and **Mirror** folding about a line away from the middle reads past the edge.
- **Patterns with odd counts.** A Checkerboard with an odd number of columns puts two squares of one shade side by side at the seam; Bricks with a **Row Offset** and an odd number of rows breaks its bond at the top and bottom.
- **A spline node with Tile turned off**: a curve that runs off one edge does not come back at the other.
- **Text and drawings** near an edge: check them with Tile 3×3 before building on them.
- **An image that does not tile**, wired in without Make Seamless.

When one of these is what you want — a turned layer of detail over a tiling base — put it before a node that makes the result tile again, such as Tile It, or check its edges with Tile 3×3 before going on.

## A tiling material on a model {#on-a-model}

A material that tiles can repeat across a large model: set its slot's **Tiling** and **Offset** in the model's Properties (see [Meshes](../concepts/scenes/models.md#meshes)), and the model's own texture coordinates do the rest. Maps baked from a model are laid out on its unwrapped UVs instead, and are not meant to tile.
