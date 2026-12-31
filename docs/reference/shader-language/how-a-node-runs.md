---
title: How a node runs
description: What a custom node is to the GPU — every pixel at once, the uv coordinates, pixel centers, resolution, edges, precision, which passes are drawn, and how the code becomes ports and settings.
sidebar_position: 2
---

A custom node does not run like a program, top to bottom, once. Its code describes **one pixel**, and the GPU works out every pixel of the image at the same moment, each with its own copy of the code. Knowing that makes most of the language's rules obvious, and most mistakes easy to find.

## Every pixel at once {#every-pixel-at-once}

A function marked `[Output]` or `[Pass]` is called once for every pixel of the image it draws. A 2048 × 2048 image is four million calls, run thousands at a time. Each call knows only:

- `uv`, where its pixel is;
- the node's settings, the same for every pixel;
- the images it may read — its inputs, and the passes drawn before it — anywhere it likes;
- the built-in values `Resolution`, `TexelSize`, `ImageSize`, `TexelStep` and `Iteration`.

It cannot see what another pixel's call is working out, nor leave anything for it. So:

- **There are no global variables.** A variable outside a function would be shared by four million calls at once. Globals are inputs, settings and constants only, and all three are read-only.
- **A pixel's neighbours are read, not shared.** To use what lies around a pixel, read the image there: `Source.Sample(uv + float2(TexelSize, 0))`. To use what the node itself worked out around it, draw that into a [pass](syntax.md#passes-and-outputs) first and read the pass.
- **There is no recursion**, and loops have a budget (see [Limits and performance](limits.md)): the GPU has no stack to recurse on, and a loop that never ended would stop every program using it.
- **Every pixel is written.** There is no `discard`: return the value the pixel should have. (A [material shader](material-shaders.md#holes) has one, to cut holes in a surface.)

## Coordinates {#coordinates}

`uv` runs from 0 to 1 across the image: `u` (`uv.x`) from the left edge to the right, `v` (`uv.y`) from the **top** edge to the bottom. It is always the whole image's position, whatever size the image is drawn at, so a node written in `uv` draws the same picture at every resolution.

A pixel's `uv` is its **center**: for the pixel in column `x` and row `y` of an image `ImageSize` pixels wide and high, `uv` is `(x + 0.5, y + 0.5) / ImageSize` — exactly. The first pixel of a 256-pixel image is at `uv.x` 0.001953125, not 0; the last at 0.998046875, not 1.

```hlsl shot=how-pixels
[Node("Pixel Checker", Category = "Examples", Description = "Each pixel's column and row, alternating, in cells of 32 pixels.")]

[Param("Cell", 1, 64)] int Cell = 32;

[Output("Out")] float Main(float2 uv) {
    int2 pixel = int2(floor(uv * ImageSize));    // the pixel's column and row, from 0
    int2 cell = pixel / Cell;
    return (cell.x + cell.y) % 2 == 0 ? 0.9 : 0.1;
}
```

![Pixel Checker: a checkerboard of light and dark squares](/img/guide/custom-nodes/how-pixels.png)

- `floor(uv * ImageSize)` is the pixel's column and row; `(pixel + 0.5) / ImageSize` turns them back into `uv`.
- `TexelStep` is `1 / ImageSize`: one pixel along each side as a distance in `uv`. `uv + float2(TexelStep.x, 0)` is the center of the next pixel to the right.
- A pattern drawn in pixels, as this one is, changes with the resolution: at 512 × 512 it has twice the squares of 256 × 256. A pattern drawn in `uv` does not.

## Resolution {#resolution}

`Resolution` is the longer side of the image being drawn, in pixels — its width and its height when the image is square, as most are. It is the node's working resolution: the material's, or the node's own if it has one (see [Resolution and GPU memory](../../concepts/resolution-and-gpu-memory.md)). Every pass and output of a node is drawn at that size.

A material may be wider than it is tall, or taller (see [Materials that are not square](../../concepts/resolution-and-gpu-memory.md#not-square)). Its images are drawn in its shape: `ImageSize` is their width and height, and `TexelStep` one pixel along each side, while `Resolution` and `TexelSize` stay the longer side's. `uv` still runs from 0 to 1 along each side, so a node written in `uv` stretches with the image; one that counts pixels counts them with `ImageSize` and steps them with `TexelStep`.

An image wired in may be another size. `.Sample` and `.SamplePoint` read it by `uv`, so they need not care; `.Load` counts its pixels, so `Load(int2(x, y))` reads pixel `x`, `y` of the image being read, not of the one being drawn.

Write distances in `uv` (a fraction of the image) when the look should stay the same at every resolution — a ring's width, a warp's strength. Write them in `TexelStep` (or `TexelSize`) steps when they are about pixels — a one-pixel outline, a blur of 4 pixels — remembering that 4 pixels is half as far across the image at twice the resolution.

## Edges and tiling {#edges}

A read may land outside the image: `uv` past 0 or 1, a `Load` past the last pixel. The node's **Sampling** setting decides what it finds there:

| Sampling | Past the edge |
| --- | --- |
| **Repeat** (the default) | The image again, from the other side: a read just past the right edge finds the left edge's pixels. |
| **Black** | Black, with alpha 1. |
| **White** | White, with alpha 1. |
| **Transparent** | Black, with alpha 0. |

With **Repeat**, a node that reads only images that tile, and whose own pattern repeats exactly across `uv` 0 to 1, gives an image that tiles too. For a pattern of its own, that means whole numbers of repeats: `frac(uv * 8)`, `noise(uv * 8, 8, seed)`, a grid of `Cells` cells with `Cells` a whole number. [Make a texture tile](../../how-to/make-a-texture-tile.md) says more.

The **Filtering** setting decides how `.Sample` reads between pixels: **Linear** blends the four nearest, **Nearest** takes the one `uv` falls in. Both settings appear on the node as soon as its code reads an image, and every image a node reads follows them.

## Values and precision {#precision}

Every number in the code is 32 bits: `float` is a 32-bit float (about seven significant digits), `int` and `uint` 32-bit whole numbers. `half` and `double` are read as `float`.

What a node **outputs** is kept at the graph's precision, as every node's output is. What a pass **only later passes read** is kept as 32-bit floats whatever the graph's precision, so a pass can carry positions, distances or counts far outside 0–1 with nothing lost — and so can the rounds of a repeating pass. Colors from settings and inputs arrive as the graph holds them (see [Color](../../concepts/color.md#colors-in-a-graph)): use `srgbToLinear` and `linearToSrgb` where the code needs light added up rather than values.

An output may hold any value, negative or above 1, and the next node gets it as it is — as far as the graph's precision holds it.

## What is drawn {#what-is-drawn}

A node draws only what something needs:

- **the first output**, always;
- **every other output** that something downstream reads;
- **every pass** that a drawn output or pass reads — directly, through a function it calls, or as a repeating pass's `From`.

Passes are drawn in the order they are written, each into an image of its own the size of the node's. An output nothing reads costs nothing, so a node can offer extra outputs — a mask, a debug view — for free until they are wired.

A repeating pass is drawn once per round, each round a full pass over the image: a pass that repeats 13 times takes about 13 times as long as one that does not.

## From code to node {#from-code-to-node}

The code's declarations are the node's ports and settings, in the order they are written:

| In the code | On the node |
| --- | --- |
| `[Input("Label")] Texture2D<float>` … `<float4>` | An input port: grayscale, RG, RGB or RGBA |
| `[Input("Label")]` on a structure | A Structure input |
| `[Output("Label")]` function returning `float` … `float4` | An output port: grayscale, RG, RGB or RGBA |
| `[Output("Label")]` on a structure | A Structure output, a function drawing each field |
| `[Param]`, `[Color]`, `[Toggle]`, `[Option]` | A control in the node's Properties |
| `[Node("Name", Category = "…", Description = "…")]` | The node's name, its heading in the node menu under **Custom**, the text shown when you point at it |
| Any read of an image | The **Sampling** and **Filtering** settings |

Ports and settings are known by their names in the code — `Source`, `Radius` — not their labels, so relabelling one keeps every wire and value; renaming one in the code gives a new port or setting. Any setting can be exposed as a material's input or driven by an image wired to it, as on any node (see [Material settings and presets](../../how-to/material-settings-and-presets.md)); whatever sets it, it is held to its range.

[Ports and settings](types.md#ports-and-settings) has the full table.

## When the code changes {#when-the-code-changes}

- At each pause in typing, the code compiles again. If it compiles, every graph using the node redraws with it at once, with the ports and settings the code now declares.
- If it does not compile, the nodes keep drawing the last version that did; the Code panel and the Console list the errors. A node whose code has never compiled shows its first error in place of an image.
- A node whose loops ran out of their budget while you edit says so with a warning, on the node and in its Properties (see [Limits and performance](limits.md)).
- In the rare case the GPU refuses what passed every check, the node says so, as a fault of SST Material Forge's compiler, not of your code (see [Errors and warnings](errors.md#while-the-node-runs)).
