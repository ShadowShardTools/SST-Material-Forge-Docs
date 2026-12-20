---
title: Your first custom node
description: Write a small node of your own in the Code panel, give it settings and an input, and use it to build a corrugated metal material.
sidebar_position: 5
---

When no node does what you need, you can write one. This tutorial writes **Soft Stripes**, a node that draws soft, tiling stripes, then uses it for the ribs of a corrugated metal sheet. It takes about fifteen minutes. No programming experience is needed beyond copying the code and changing numbers; [Writing your own nodes](../reference/custom-node-language.md) explains the language in full.

A custom node is a short text in a language made for drawing images: it declares what the node takes and which settings it shows, then says how to work out each pixel of its output. It runs on the GPU like every other node.

## Create the node {#create-the-node}

1. Open a project, or start one with **File → New project**.
2. In the Explorer, right-click the package's **Custom Nodes** folder and choose **New** › **Custom node**.

   *You see:* **New Node** in Custom Nodes: a small working node that tints its input.
3. Right-click **New Node** and choose **Edit source**.

   *You see:* a **Code** panel beside the graph, holding the node's code, with a line under it that says **Compiled**. To find the node easily later, rename it `Soft Stripes` too: double-click **New Node** in the Explorer, or right-click it and choose **Rename**.

## Write the code {#write-the-code}

1. Select all the code in the Code panel and type, or paste, this in its place:

   ```hlsl
   [Node("Soft Stripes", Category = "Patterns", Description = "Soft stripes across the image, a whole number of them, so they tile.")]

   [Input("Mask", Default = 1)] Texture2D<float> Mask;
   [Param("Count", 1, 64)] int Count = 8;
   [Param("Width", 0, 1)] float Width = 0.5;
   [Param("Softness", 0.01, 0.5)] float Softness = 0.1;
   [Toggle("Vertical")] bool Vertical = false;

   [Output("Out")] float Main(float2 uv) {
       float t = Vertical ? uv.x : uv.y;
       float d = abs(frac(t * Count) - 0.5) * 2; // 0 in the middle of a stripe, 1 at its edges
       float stripe = 1 - smoothstep(Width - Softness, Width + Softness, d);
       return stripe * Mask.Sample(uv);
   }
   ```

   Each pause in typing compiles the code again. When it is done, the line under the code says **Compiled**, with the node's passes and outputs.

   ![The Code panel holding the Soft Stripes code, its status line saying Compiled — 1 pass, 1 output](/img/guide/custom-nodes/code-panel.png)

What each part does:

| Line | Gives the node |
| --- | --- |
| `[Node("Soft Stripes", Category = "Patterns", …)]` | Its name, the heading it is listed under in the node menu's **Custom** category, and the text shown when you point at it |
| `[Input("Mask", Default = 1)] Texture2D<float> Mask;` | A grayscale input, **Mask**, that reads white when nothing is wired to it |
| `[Param("Count", 1, 64)] int Count = 8;` | A slider from 1 to 64, starting at 8. A whole number, so the stripes always tile |
| `[Param("Width", 0, 1)]` and `[Param("Softness", 0.01, 0.5)]` | Two more sliders: how wide each stripe is, and how soft its edges are |
| `[Toggle("Vertical")] bool Vertical = false;` | A checkbox that turns the stripes upright |
| `[Output("Out")] float Main(float2 uv)` | A grayscale output, **Out**. The function runs once for every pixel: `uv` is the pixel's place, from 0 to 1 across the image, and what it returns is the pixel's value |

Inside the function, `frac(t * Count)` climbs from 0 to 1 once per stripe, `d` measures how far the pixel is from the middle of its stripe, and `smoothstep` turns that into a soft edge: white in the stripe, black between stripes.

## If something is wrong {#if-something-is-wrong}

1. Delete the semicolon at the end of the `float t = …` line.

   *You see:* the line under the code lists two errors, each with its line and column, and the place is underlined in the code. Click the error to go there.

   ![The Code panel with the semicolon missing: the next line underlined, and the error listed under the code](/img/guide/custom-nodes/code-panel-error.png)

   The first, `Expected ';' here, not 'float'`, is marked at the start of the next line: that is where the compiler found something other than the `;` it expected, so a missing `;` is reported on what follows it. The second, `Nothing called d is declared here`, comes of the first — looking for the `;`, the compiler skipped the `float d = …` line — so fix the first message first (see [Errors and warnings](../reference/custom-nodes/errors.md)).
2. Put the semicolon back. The line says **Compiled** again.

While the code does not compile, every node using it keeps running the last version that did, so a graph never goes black in the middle of a word.

## Use the node in a material {#use-the-node}

1. In the Explorer, right-click **Materials**, choose **New** › **Material**, and rename it `Corrugated Metal`. Drag it onto the sphere in the 3D View so you can see it.
2. Right-click the Graph, open **Custom › Patterns** in the node menu (or type `soft stripes`) and pick **Soft Stripes**.

   *You see:* eight soft horizontal stripes in its thumbnail. Select it, and its Properties show **Count**, **Width**, **Softness** and **Vertical** — the settings the code declared — and the **Sampling** and **Filtering** every node that reads an image has.
3. Set **Count** to **24**, **Width** to **0.6** and **Softness** to **0.4**, and tick **Vertical**.

   *You see:* 24 upright ribs, rounded rather than flat-topped: the profile of a corrugated sheet.
4. Wire **Soft Stripes → Height** on the Output, then build the rest of the material:

    | Node | Settings | Wire |
    | --- | --- | --- |
    | **Height to Normal** (Surface) | **Depth** 0.02 | Soft Stripes **→ In**, then **→ Normal (Tangent Space)** on the Output |
    | **Constant** (Inputs) | **Color** `#9EA3A8`, a galvanised gray | **→ Base Color** |
    | **Constant** | **Type** Float, **X** 1 | **→ Metallic** |
    | **2D Fractal Noise** (2D Noise) | **Scale** 12, **Octaves** 5 | **→ In** of a **Levels** |
    | **Levels** (Adjustments) | **Output Low** 0.25, **Output High** 0.55 | **→ Roughness** |

    *You see:* a ribbed metal sheet in the 3D View, its sheen broken by the noise.
5. Now the Mask input. Add a **2D Fractal Noise** with **Scale** 4, then a **Soft Threshold** (Adjustments) fed by it with **Position** 0.4 and **Contrast** 0.9, and wire **Soft Threshold → Mask** on Soft Stripes.

    *You see:* the ribs only where the mask is white, flat sheet elsewhere — as if the sheet had been beaten flat in places. Unwire Mask to bring the ribs back everywhere.

## Change the code {#change-the-code}

The node follows its code everywhere it is used. Give it a wobble, so the ribs are not ruler-straight:

1. Add two settings under the `Softness` line — `[Param("Wobble", 0, 0.2)] float Wobble = 0.05;` and `[Param("Seed", 0, 100)] int Seed = 0;` — and one line inside the function, straight after the `float t = …` line: `t += noise(uv * 4, 4, Seed) * Wobble;`. The code is now:

    ```hlsl
    [Node("Soft Stripes", Category = "Patterns", Description = "Soft stripes across the image, a whole number of them, so they tile.")]

    [Input("Mask", Default = 1)] Texture2D<float> Mask;
    [Param("Count", 1, 64)] int Count = 8;
    [Param("Width", 0, 1)] float Width = 0.5;
    [Param("Softness", 0.01, 0.5)] float Softness = 0.1;
    [Param("Wobble", 0, 0.2)] float Wobble = 0.05;
    [Param("Seed", 0, 100)] int Seed = 0;
    [Toggle("Vertical")] bool Vertical = false;

    [Output("Out")] float Main(float2 uv) {
        float t = Vertical ? uv.x : uv.y;
        t += noise(uv * 4, 4, Seed) * Wobble; // bends the stripes; the period of 4 keeps them tiling
        float d = abs(frac(t * Count) - 0.5) * 2;
        float stripe = 1 - smoothstep(Width - Softness, Width + Softness, d);
        return stripe * Mask.Sample(uv);
    }
    ```

    `noise` is smooth noise from about −1 to 1 that repeats every 4 units; across `uv * 4` that is once per image, so the result still tiles.

    *You see:* **Wobble** and **Seed** sliders appear on the Soft Stripes node in Corrugated Metal, and its ribs bend gently. Set Wobble to 0 to straighten them.
2. Save the project (<kbd>Ctrl</kbd>+<kbd>S</kbd>). The node's code is saved with it.

To use the node in other projects, right-click it in the Explorer and choose **Save to Asset Library**; it is then offered in every project under **Custom › My Library**. **Export node…** writes it to a file to share.

## What next {#what-next}

- [A tour of the language](../reference/custom-nodes/tour.md) — twelve short nodes, from one line to passes that repeat, each building on the last.
- [Writing your own nodes](../reference/custom-node-language.md#declaring-a-node) — every kind of input and setting a node can declare.
- [Passes](../reference/custom-node-language.md#passes) — nodes that draw in several steps, such as blurs and growth, and nodes that take and give structures.
- [The language](../reference/custom-node-language.md#the-language) — types, loops and the built-in functions, such as `hash` and `noise`.
- [Cookbook](../reference/custom-nodes/examples.md) — complete nodes for noise, cells, warps, blurs, normals and more.
- [Debug a custom node](../how-to/debug-a-custom-node.md) — when a node compiles but draws the wrong thing.
- [The asset library](../how-to/asset-library.md) — keeping nodes and materials for every project.
