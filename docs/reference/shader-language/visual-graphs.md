---
title: Building effects from nodes
description: Render effects built from nodes instead of code — making one, the live picture on each node, its inputs and output, what its nodes can read, files, turning it into code, and what it cannot do.
sidebar_position: 15
---

A [render effect](./render-effects.md) can be built from nodes instead of written in code. It is the same thing in the end: the graph is turned into the shader language as you edit it, so it draws at the same speed, is chosen in the same place and works in the same views. One built from nodes is called a **visual render effect**. It is kept in the package's **Render Effects** folder, beside those written in code.

## Making one {#making-one}

1. Right-click **Render Effects** in the Explorer — or the package — and choose **New** › **Visual render effect**. It opens in the graph panel. A new effect paints the picture with a **Kuwahara** node.
2. Put it to use, to see it in the 3D View: add it to a render profile of your own, under [Render effects](../properties/render-profile.md#effects).
3. Add nodes and wire them, as in any graph. The 3D View follows as you work. Moving a slider changes the picture at once; adding a node or a wire builds the effect again, which takes a moment.

These graphs have [nodes of their own](./visual-nodes.md). A material's nodes cannot be dropped or pasted here, nor these in a material. Many have the same name in both: a material's **Blur** makes an image once, where this one is worked out for every frame.

## The pictures on the nodes {#pictures}

Every node shows what it gives, live, in a picture under its ports. It is drawn over what the 3D View shows now — the square in the middle of it — and changes as you turn the view, move a slider or let the time run. The **Render Effect Output** shows the whole effect, whether or not a render profile uses it.

![A render effect made of six nodes, each with its picture: the frame, painted by Kuwahara; its edges found by Edge Detect and turned black on white by Invert; the two multiplied and given to the Render Effect Output](/img/guide/render-effects/visual-effect.png)

*The frame is painted at the top and its lines are found at the bottom, then the two are multiplied: a painting with ink lines.*

These are not a material's thumbnails: nothing is evaluated or kept, so there is no resolution or bit depth to set. Only the pictures you can see are drawn.

- **Hide picture**, the arrow at the end of a node's title, folds its picture away, and **Show picture** brings it back. The arrow shows as you point at the node, and stays while the picture is hidden. For several nodes at once, select them, right-click one and choose **Hide pictures** or **Show pictures**. It is a step of undo and is saved with the graph.
- The [Node View](../panels/node-view/index.md) shows the selected node large. With nothing selected it shows the whole effect.
- The graph's thumbnail button on **None** hides every picture.

What a picture shows:

| The node gives | Its picture |
| --- | --- |
| A color | The color. In an effect drawn over the light, it is shown as bright as the screen would show it, with no exposure |
| One number | A gray: 0 is black, 1 and more is white |
| Two numbers | Red and green |
| Several outputs | The first of them |

A picture can differ from the 3D View:

- It is small, so a setting counted in pixels, such as a blur's **Radius**, looks larger than it does in the view.
- An input of the graph is at its default value, not at what a render profile sets.
- **Previous frame** shows the frame as it is now: nothing is kept from one picture to the next.
- With no 3D View open, a ball on a checkered floor stands in for the scene. It does so too for a node that needs depth, normals, roughness or occlusion while the only view is **Ray Traced**, which has none.

A node with an error has an empty picture.

## What its graph reads and gives {#effects}

The **Frame** nodes read the picture and what the view knows of it: its color, depth, the direction and roughness of the surfaces, the camera and the time. Nodes that work on an image, such as **Blur**, **Kuwahara** or **Edge Detect**, read the frame while nothing is wired to them.

The graph ends in the **Render Effect Output**. Its **Drawn** setting says when the effect is drawn:

| Drawn | What the effect works on |
| --- | --- |
| **Over the light** | The light as rendered, before exposure, bloom and the look |
| **Over the picture** | The finished picture, after tone mapping and grading. A new effect starts so |
| **In place of ambient occlusion**, **bloom** or **the look** | Nothing drawn before it: it stands in for that step of the view (see [In place of a pass of the view's](./render-effects.md#in-place-of)) |

Depth, normals, roughness and occlusion are there only in the **Raster** view. An effect that reads one of them is left out of the **Ray Traced** view, as one written in code is.

### Reading around a pixel {#images}

Blurs, outlines and paint filters read the picture around each pixel. Wired to another node rather than to the frame, such a node needs that node's result as an image, so it is drawn to one first. That is a pass of its own, and each costs time in every frame. Color changes, math and patterns need none: they are worked out where they are used.

## Inputs are its settings {#inputs}

Add an input in the graph's **Inputs** list, drag it onto the canvas and wire it, as in a material. Each input is a setting of the effect wherever it is used, so one effect can be set differently in two render profiles. An input is a **Boolean**, **Float**, **Vector 2** to **4**, **Enum** or **Color**. Give a number a **Slider** for a range of its own.

The settings of the nodes themselves are not shown there. To let whoever uses it change one, wire an input to its port.

### Keywords {#keywords}

A **Boolean** or **Enum** input can be a [keyword](./keywords.md): tick **Keyword** in its Properties. The effect is then built again for each choice, with only what that choice needs in it.

1. Tick **Keyword** on the input. Tick **Global** under it to have it set in the render profile, once for every effect and shader with a keyword of that name.
2. Add a **Keyword** node and wire the input to its **Keyword** port. The node takes one port for each choice: **On** and **Off** for a Boolean, the names of an Enum's options, up to 16.
3. Wire what each choice gives to its port. One left unwired gives 0.

The nodes that only one branch needs are left out with it, and so are their passes and the inputs only they read: those are gone from the effect's settings while the choice is another. An **If** node, on the other hand, works out both sides for every pixel.

## When something is wrong {#problems}

A node with a problem has a red outline, or an amber dot for a warning, and says what it is when you point at it. The panel's foot counts them, Properties lists them with a button that selects the node, and the **Console** has them too. While an effect cannot be built, the last version that could keeps drawing.

An effect may do only so much work for a pixel (see [Limits](./limits.md)). Fewer **Samples** on the nodes that read around a pixel is the first thing to try.

## Files, the library and code {#files}

**Export effect…** in the Explorer's right-click menu writes it as a file of its own, a `.sstmfvre` file. Import it as any other file, or keep it in the [Asset Library](../panels/asset-library.md).

**Copy as code** adds a copy written in the shader language beside it, with your inputs as its settings, for you to edit by hand. The copy and the graph go their own ways from then on: code cannot be turned back into nodes.

## What it cannot do {#limits}

- Change how a material takes the light. Write a [material shader](./material-shaders.md) in code for that.
- Read an image file of the project.
- Draw with a compute shader or WGSL. Write such an effect [in code](./render-effects.md#wgsl).
