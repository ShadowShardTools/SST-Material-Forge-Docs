---
title: A tiling brick material
description: Build a brick wall from scratch with a pattern and a noise, then make its height, normal, roughness, color and occlusion, check that it tiles, and save it.
sidebar_position: 1
---

This tutorial builds a brick wall material from nothing: a pattern and a noise make its height, and every other map is read out of that height. It takes about twenty minutes. You need nothing but the editor.

By the end the graph holds nine nodes:

| Node | Makes |
| --- | --- |
| **Bricks** and **2D Fractal Noise**, mixed by a **Blend** | The height: bricks with a rough face, mortar in the joints |
| **Height to Normal** | The normal map, so light catches every edge |
| **Height to AO** | The ambient occlusion, darkening the joints |
| **Gradient Map** | The base color, mortar gray to brick red |
| **Levels** | The roughness, mortar rougher than brick |

If a step is unclear, [Building a material](../get-started/first-material.md) explains adding, connecting and setting nodes in general.

## Set up the material {#set-up-the-material}

1. Choose **File → New project** (<kbd>Ctrl</kbd>+<kbd>N</kbd>). If the project open has unsaved changes, you are asked first.

   *You see:* a package with one material, **New Material**, open in the Graph with only its **Output** node. The 3D View shows it on a sphere, plain mid gray.
2. In the Explorer, right-click **New Material** and choose **Rename**. Type `Brick Wall` and press <kbd>Enter</kbd>.
3. Click **Brick Wall** in the Explorer. In Properties, set **Resolution** to **2048 × 2048**.

   The material is now evaluated at 2048 pixels square. A smaller size, such as 1024 × 1024, is quicker on a modest graphics card, and you can change it at any time.
4. Click the Output node in the Graph. Check that **Profile** is **Simple PBR** and **Surface Type** is **Opaque**: a lit, solid surface with Base Color, Normal, Metallic, Roughness, Height and Ambient Occlusion slots.

## Make the bricks {#make-the-bricks}

1. Right-click empty space in the Graph, left of the Output node (or press <kbd>Space</kbd>), type `bricks` and pick **Bricks** (Patterns).

   *You see:* a running bond of light bricks on black mortar in the node's thumbnail. Click the node and the Node View shows it large.
2. With Bricks selected, set in Properties:

   | Setting | Value | Why |
   | --- | --- | --- |
   | **Columns** | 4 | Four bricks across |
   | **Rows** | 8 | Eight rows down. Keep it even, or the bond breaks where the texture repeats |
   | **Row Offset** | 0.5 | Every other row slides half a brick: the usual bond |
   | **Mortar** | 0.06 | Joints a little narrower than a tenth of a brick's height |
   | **Bevel** | 0.25 | Edges slope up from the mortar instead of standing as a hard step |
   | **Tone Variation** | 0.3 | Each brick a slightly different height, and later a different shade |

   The output is a height: black mortar, rising over the bevel to each brick's own tone.

## Roughen the brick faces {#roughen-the-brick-faces}

1. Add a **2D Fractal Noise** (2D Noise) below the Bricks node and set:

   | Setting | Value |
   | --- | --- |
   | **Scale** | 16 |
   | **Octaves** | 6 |
   | **Amplitude** | 0.5 |
   | **Seed** | 7 |

   *You see:* soft gray clouds with fine grain. A whole-number Scale keeps the noise tiling.
2. Add a **Blend** (Composite) to the right of both. Wire **Bricks → Background** and **2D Fractal Noise → Foreground**: drag from the output port on the right of each node to the input port on the left of the Blend.
3. Select the Blend and set **Blending Mode** to **Multiply** and **Opacity** to **0.35**.

   *You see:* the bricks again, their faces now pitted and uneven; the mortar stays black, because black multiplied by anything is black. This Blend's output is the material's height: every step below reads it.
4. Wire **Blend → Height** on the Output node.

    *You see:* the sphere in the 3D View takes the relief of the bricks. How far the height pushes the surface out is the model's own **Displacement**, under its mesh's Material slots (see [Models and meshes](../concepts/scenes/models.md#meshes)).

## Read a normal map and occlusion from the height {#normal-and-occlusion}

1. Add a **Height to Normal** (Surface). Wire **Blend → In**, then **Height to Normal → Normal (Tangent Space)** on the Output.
2. Set **Depth** to **0.04** and **Filter** to **Sobel**. Depth is how tall a height of 1 stands, as a share of the texture's width; Sobel smooths the slope on the noisy brick faces.

    *You see:* a blue-violet map in the Node View, and in the 3D View the light catching the top edge of every brick and the grain of their faces.
3. Add a **Height to AO** (Surface). Wire **Blend → Height**, then **Height to AO → Ambient Occlusion** on the Output.
4. Set **Depth** to **0.04**, the same as the normal, so the two agree on how deep the joints are, and **Radius** to **0.03**. Leave **Quality** at **Medium**.

    *You see:* white brick faces and darker mortar, darkest where joints meet.

## Color and roughness {#color-and-roughness}

1. Add a **Gradient Map** (Adjustments) and wire **Blend → In**, then **Gradient Map → Base Color** on the Output.
2. Select it and set up its **Gradient** in Properties. It starts with two stops, black at 0 and white at 1. Click a stop's marker to select it, then set its color with the swatch and its place in the position field beside it; click the bar itself to add a stop where you click.

    Select the black stop and give it the first color below, select the white one and give it the last, then click the middle of the bar for a third stop and set its position and color:

    | Stop | Position | Color | What it colors |
    | --- | --- | --- | --- |
    | 1 | 0 | `#6E6A64` | The mortar |
    | 2 | 0.45 | `#5A2A1E` | The bevels and the darkest bricks |
    | 3 | 1 | `#A9573C` | The lightest brick faces |

    *You see:* gray joints and red-brown bricks, each brick its own shade because each stands at its own height.
3. Add a **Levels** (Adjustments) and wire **Blend → In**, then **Levels → Roughness** on the Output. Set:

    | Setting | Value |
    | --- | --- |
    | **Input Low** | 0 |
    | **Input High** | 1 |
    | **Output Low** | 0.95 |
    | **Output High** | 0.75 |

    Swapping the output ends turns the height upside down: the mortar, at 0, becomes a roughness of 0.95, and the brick faces about 0.8 — matte, with a faint sheen on the highest bricks.
4. Leave **Metallic** unconnected. An empty slot keeps the material's default, which for Metallic is 0: not a metal.

    *You see:* in the 3D View, a finished brick sphere.

## Check that it tiles {#check-that-it-tiles}

A tiling material repeats with no visible seam. Every node used here tiles on its own: the Bricks pattern with an even number of rows, the noise at a whole-number Scale, and the Surface nodes with their **Sampling** left at **Repeat**.

1. Select the **Gradient Map** node, then press **Tile 3×3** in the bar along the foot of the Node View.

    *You see:* the image three times across and three times down. Look along the lines where the copies meet: the bricks and their grain run straight on across them. If a joint doubles or a brick is cut in half at a copy's edge, check that **Rows** is even.
2. Select **Height to Normal** and **Height to AO** in turn and look at their copies too. A Surface node left at Repeat reads across the edge into the next copy, so its edges match.
3. To see it repeat on a model, open the sphere's row under the scene's **Objects** in the Explorer, click its mesh, and set **Tiling** under **Material slots** to **2** and **2**.

    *You see:* twice as many, smaller bricks on the sphere, with no seam.

## Save {#save}

1. Choose **File → Save project** (<kbd>Ctrl</kbd>+<kbd>S</kbd>). A project not saved before asks where: name it `Bricks.sstmfproj`.

    The project keeps the material, its graph, its settings and the maps last evaluated, so it opens showing the wall at once.
2. To write the maps out as image files, click the material in the Explorer, press **Bake current preset…** under its presets in Properties, pick a size and a file type for each map, and bake. [Saving, opening and exporting](../how-to/saving-and-exporting.md) explains the choices, including the engine presets.

## What next {#what-next}

- [Wear and layering](./wear-and-layering.md) adds worn edges, dirt in the joints and a setting to control it, to this wall.
- [Shapes and patterns](../concepts/node-families/shapes-and-patterns.md) and [Noise](../concepts/node-families/noise.md) — other starting points than Bricks and 2D Fractal Noise.
- [Height, normals and light](../concepts/node-families/height-normals-and-light.md) — what else the Surface nodes read out of a height.
- [Resolution and GPU memory](../concepts/resolution-and-gpu-memory.md) — choosing a material's resolution.
