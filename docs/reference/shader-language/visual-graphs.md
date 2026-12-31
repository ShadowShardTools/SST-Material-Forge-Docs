---
title: Building effects from nodes
description: Render effects built from nodes instead of code — making one, the live picture on each node, its inputs and output, what its nodes can read, passes, numbers kept from frame to frame, shader subgraphs, files, turning it into code, and what it cannot do.
sidebar_position: 16
---

A [render effect](./render-effects.md) can be built from nodes instead of written in code. It is the same thing in the end: the graph is turned into the shader language as you edit it, so it draws at the same speed, is chosen in the same place and works in the same views. One built from nodes is called a **visual render effect**. It is kept in the package's **Render Effects** folder, beside those written in code.

## Making one {#making-one}

1. Right-click **Render Effects** in the Explorer — or the package — and choose **New** › **Visual render effect**. It opens in the graph panel. A new effect paints the picture with a **Kuwahara** node.
2. Put it to use, to see it in the 3D View: add it to a render profile of your own, under [Render effects](../properties/render-profile.md#effects).
3. Add nodes and wire them, as in any graph. The 3D View follows as you work. Moving a slider changes the picture at once; adding a node or a wire builds the effect again, which takes a moment.

These graphs have [nodes of their own](./visual-nodes.md). A material's nodes cannot be dropped or pasted here, nor these in a material. Many have the same name in both: a material's **Blur** makes an image once, where this one is worked out for every frame. The **Math** nodes are the same in both, matrices and easing curves included, and give the same numbers.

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
| A matrix | Its numbers as a grid of cells: orange above 0, blue below, brighter the farther from it |
| Several outputs | The first of them |

A picture can differ from the 3D View:

- It is small, so a setting counted in pixels, such as a blur's **Radius**, looks larger than it does in the view.
- An input of the graph is at its default value, not at what a render profile sets.
- **Previous frame** shows the frame as it is now: nothing is kept from one picture to the next, and [buffers](#buffers) begin at 0 in each.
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

## Passes {#images}

Blurs, outlines and paint filters read the picture around each pixel. Wired to another node rather than to the frame, such a node needs that node's result as an image, so it is drawn to one first. That is a **pass**, and each costs time in every frame. Color changes, math and patterns need none: they are worked out where they are used.

The effect makes these passes by itself. Add a **Pass** node, from the node menu's **Passes**, to make one yourself. It draws what is wired into it to an image, once, and gives that image to everything it is wired to. Use one to:

- **Share work.** Without a pass, a node wired to three others through different passes is worked out in each. With one, it is worked out once and read three times.
- **Draw smaller.** Its **Size** is **Full**, **Half** or **Quarter** of the picture's. Half draws a quarter of the pixels. What is soft anyway, such as what a wide blur reads, looks the same.
- **Read it elsewhere.** A **Read Image** node reads a pass, or the frame, at a place you give it: moved by some pixels, or at coordinates worked out by other nodes.

Its **Name** is what the pass is called in the list below and in [the code](#files).

### Example: a soft glow {#glow}

The bright parts of the picture are cut out, blurred and laid over it. The blur is wide, so it reads a small pass.

1. Make a new effect and delete its **Kuwahara** node.
2. Wire **Frame Color** to a **Levels** node and raise its **Black** to 0.55: only what is brighter is left.
3. Wire that to a **Pass**. Name it *Bright parts* and set its **Size** to **Quarter**.
4. Wire the pass to a **Blur** with a **Radius** of 0.05.
5. Add the blur to **Frame Color** with an **Add** node, and wire the sum to the output's **Color**.

![The graph of a soft glow with its lists at the left: three passes, Bright parts at a quarter of the size, the blur's own, and the output, with what each costs](/img/guide/render-effects/passes.png)

*Three passes: the one you named, one the blur draws for itself, and the output. Without the Pass node, Levels would be drawn at full size.*

To let whoever uses the effect set it, wire an [input](#inputs) to **Black** and another to **Radius**.

### Rounds {#rounds}

A pass can be drawn several times over, each round working on what the one before left: to spread a glow, grow a shape, or paint over a painting.

1. Add a **Last Round** node and wire what the first round is to read into its **Start**. With nothing there, it is the frame's picture.
2. Change what it gives with other nodes, and wire that into a **Pass**.
3. Set the Pass node's **Repeat** to how many rounds there are, up to 64. To have it set where the effect is used, wire a **Float** input with **Int** ticked to its port.

Last Round belongs to the Pass it leads to, so there is no wire back. Its **Round** gives the number of the round being drawn, 0 in the first, for a step that changes from round to round.

- Between the two, only nodes that work pixel by pixel can stand. One that draws passes of its own, such as **Blur**, is drawn before the rounds begin, and says so on the Last Round. **Edge Detect** or **Kuwahara** can read Last Round directly.
- It keeps as many numbers as **Start** gives: one for a gray, three for a color.
- Every round costs as much as the first.
- The pictures on the nodes before the Pass show the first round. The Pass shows the last.

### The Passes list {#pass-list}

**Passes**, under the graph's **Inputs** down the left of the canvas — **Show inputs and passes** opens them — lists every image the effect draws and every [Compute](#buffers) it runs, in the order they are done. The order follows the wires, so there is nothing to sort.

| On a row | What it says |
| --- | --- |
| The number at its start | When it is drawn. The title of a Pass node shows the same number. A dash is a pass the [keywords](#keywords) leave out now |
| Its name | The Pass node's name, or the node whose result it holds. Those the effect made by itself are gray |
| **×8** | It is drawn in so many [rounds](#rounds); **×n** where an input says how many |
| **½** or **¼** | It is drawn at half or a quarter of the picture's size |
| **×64** on a [Compute](#buffers) | It is run for so many places. **at first** is one run in the first frame alone |
| The number at its end | The most work it does, counted as image reads for one pixel of the picture |

The heading adds the reads up, beside the 512 [an effect may do](./render-effects.md#limits).

- **Click** a row to select its node and fade everything that has no part in the pass. Click it again, or select something else, to have it all back.
- **Double-click** it to bring the node into view.
- **Right-click** a gray one and choose **Make it a pass** to put a Pass node in its place, which you can name, size and read elsewhere.
- A pass drawn inside a [shader subgraph](#shader-subgraphs) is listed under the node using it. It is changed in the subgraph, not here.

Point at the title of a node to see whether it is worked out in several passes, and in which. A Pass node after it has it worked out once.

## Numbers kept from frame to frame {#buffers}

A pass is a picture, and gone once the frame is drawn. What is not a picture — how bright the whole frame is, how many pixels there are of each shade, where a thousand sparks are — goes in a **buffer**: a list of numbers that is still there in the next frame.

| Node | What it does |
| --- | --- |
| **Buffer** | Holds the numbers. **Holds** says what is in each place: one number, 2 to 4 numbers, or a whole number. **Places** says how many places there are. All are 0 to begin with |
| **Read Buffer** | Gives what one place holds. Past the buffer's end it gives 0 |
| **Write Buffer** | Puts a value in a place |
| **Add to Buffer** | Adds to a place of a buffer of whole numbers. Many pixels can add to one place at once and none is lost |
| **Compute** | Says how often the writes wired to it are done in each frame: for each pixel of a picture, or for a number of places |
| **Compute Place** | Gives the number of the run something is worked out in, 0 in the first |

This finds how bright the picture is:

1. Add a **Buffer** that holds a **Whole Number** and has 2 places: one for the light added up, one for how many pixels were counted.
2. Add an **Add to Buffer** node and wire the buffer to it. Set **Where** to **A Place** and leave **Place** at 0. Wire the brightness of the picture, times 1000, to **Amount**: only whole numbers can be added up, so what is a fraction is made larger first.
3. Add a second one for place 1, with an amount of 1.
4. Add a **Compute** that runs for **Each Pixel** at **Quarter** size, set its **Writes** to 2 and wire both to it.
5. Add another **Compute** that runs for 2 places, with a **Write Buffer** of value 0 wired to it. It empties the buffer in each frame.
6. Read places 0 and 1 with two **Read Buffer** nodes. The first divided by the second is the average, times 1000.
7. Divide 450 by that and multiply the picture by it: however bright the scene is, its average comes to 0.45.

![The graph of these steps with its lists at the left: the Compute that empties the buffer is first, the one that adds up the pixels second, the output third; under them the buffer, two whole numbers](/img/guide/render-effects/buffers.png)

*Empty is run before Add up without being told to: what sets a buffer goes before what adds to it.*

What a Compute does is worked out for each run by itself, all of them side by side. For pixels, **UV** is the pixel's place, so the nodes before it work as they do in a pass. All that a Compute writes is written after everything it reads has been read.

### In which order {#compute-order}

Like passes, Compute nodes follow the wires. A Compute is run before anything that reads what it writes, and one nothing reads is not run at all. The [Passes list](#pass-list) shows when.

- Several can write to one buffer. Those set to the **First Frame** go first, then those with a **Write Buffer**, then those that only **Add to Buffer**: so a buffer is emptied, then filled. Wire **Done** of one to **After** of another where you want it otherwise.
- A Compute that reads the buffer it writes to finds there what the last frame left. That is how to have something ease over time or move: read a place, change it a little, and write it back.
- So does a pass that the Compute itself needs.

For what moves, **Last Frame** of the **Time** node is how long the last frame took, in seconds: multiply a speed by it.

### The Buffers list {#buffer-list}

**Buffers**, under the Passes list, shows each buffer and how much it holds. Click one to select its node, double-click it to bring the node into view, and press **+** to add one.

All the buffers of an effect take 16 MB together at most, and a Compute runs for 1,048,576 places at most. Each 3D View has numbers of its own. They are not saved, and begin at 0 again when the effect is switched on or its Compute nodes change. In a camera render they show what one frame makes of them. The same in code is described in [Keeping numbers from frame to frame](./render-effects.md#keeping).

## A node you write {#code}

What would take many nodes, or a loop, can be one node with its function written by hand.

1. Add a **Code** node, from the node menu's **Custom**.
2. Press **Edit Code** in its Properties. Its source opens in a [Code panel](../panels/code.md).
3. Change it. A moment after you stop typing, the node has the ports of your function and the effect draws with it.

```hlsl part
float glow(float3 color) {
    return max(luminance(color) - 0.8, 0.0);
}

float3 Shine(Texture2D<float3> image, float2 uv, out float amount, float width = 4.0) {
    amount = 0.0;
    for (int x = -8; x <= 8; x++) {
        amount += glow(image.Sample(uv + float2(x * width, 0.0) * TexelStep)) / 17.0;
    }
    return image.Sample(uv) + amount;
}
```

The **last function** in the source is the node, and gives it its name. Those above it are there to help. The language is that of [render effects](./render-effects.md): `Frame.Color`, `Time` and the rest can be read in it, and `#include` brings in [shared code](./sharing-code.md).

| In the function | On the node |
| --- | --- |
| `float`, `float2`, `float3`, `float4` | An input for a value: what is wired in, worked out for the pixel |
| `int`, `uint`, `bool` | An input for a whole number, or for a yes or no |
| `Texture2D<float>` to `Texture2D<float4>` | An input for an image, which the function can read at any place. A [Pass](#images) that holds just as many numbers is handed over as it is. Anything else wired in is drawn to a pass first |
| What it returns | The first output |
| `out` | One more output, which the function sets |
| `inout` | An input and an output both |

With nothing wired in, an argument is what the function says after its `=`: `width` is 4 above. Without one, an image is the frame's picture, a `float2` called `uv` is the pixel's own place, and the rest are 0.

A node has up to 12 inputs and 6 outputs. An argument you rename, or move among the others, keeps its wire. The names in one node are its own: two Code nodes may both have a function called `glow`. A Code node has no settings and draws no passes of its own, so `[Param]` and `[Pass]` are refused in it: make a number to set an argument, and wire an [input of the graph](#inputs) to it.

When the source has a mistake, the Code panel marks its line, the node has a red outline, and the effect keeps drawing the last version that compiled.

## A part used in several effects {#shader-subgraphs}

Nodes that several effects share — an outline, a glow, a way of blurring — can be made once as a **shader subgraph** and used in each effect as one node, with ports for its inputs and outputs. It is kept in the package's **Shader Subgraphs** folder, and editing it changes every effect that uses it. Making and using one is described in [Shader subgraphs](../../how-to/subgraphs-and-structures.md#shader-subgraphs).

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

An effect may do only so much work for a pixel (see [Limits](./limits.md)). The [Passes list](#pass-list) shows which pass costs the most. Draw it at **Half** size, or lower **Samples** on the nodes that read around a pixel.

## Files, the library and code {#files}

**Export effect…** in the Explorer's right-click menu writes it as a file of its own, a `.sstmfvre` file, and **Save to Asset Library** keeps it as one in the [Asset Library](../panels/asset-library.md). An effect that uses shader subgraphs, or whose Code nodes include shared code, is written as a package (`.sstmfpkg`) instead, with them in it (see [One thing in a file of its own](../files.md#one-thing)). Import either with **Import files…** or **Import package…** in the Explorer.

**Copy as code**, in the Explorer's menu and in the effect's [Properties](../properties/visual.md#code), adds a copy written in the shader language beside it, with your inputs as its settings, for you to edit by hand. Its passes, rounds, Code nodes and buffers come with it, under the names you gave them, and the shader subgraphs it uses are written out in it. The copy and the graph go their own ways from then on: code cannot be turned back into nodes.

## What it cannot do {#limits}

- Draw a material. Write a [material shader](./material-shaders.md) in code for that.
- Read an image file of the project.
- Hold WGSL. Write such an effect [in code](./render-effects.md#wgsl).
