---
title: Subgraphs, structures and materials on one wire
description: Packaging part of a graph as a node of its own, using one material inside another, several images on one wire, and shader subgraphs for render effects built from nodes.
sidebar_position: 2
---

## Reusing work with subgraphs {#subgraphs}

A package holds **Materials** and **Subgraphs**. A subgraph is a piece of a graph you can use in several materials. Any graph can be used inside another: drag it from the Explorer onto a canvas, or pick it in the node menu. A subgraph brings the outputs it declares; a **material** used this way brings the channels it fills — its Base Color, Normal, Roughness and the rest, and only those — so one material can be built on another. A material that has presets brings a **Preset** setting too, in Properties: **Default**, then its presets by name. The preset you choose sets every input of that material you leave unwired, as if you had applied it in the material's Presets; a wired input keeps its wire. Expose the setting and an input wired to it chooses the preset by number, 0 for Default, 1 for the first preset and so on.

1. Create one by right-clicking **Subgraphs** in the Explorer and choosing **New** › **Subgraph**. It opens with an input wired to its **Output** node.
2. Declare its inputs in the **Inputs** panel down the left of the graph, exactly as for a material, and drag each one onto the graph where it is read. Every input becomes an input port on the subgraph's node, with the default used when nothing is connected to it.
3. Declare its results on the **Output** node, the way a material declares its own outputs: **Add output** under the slots, then a name and a type in Properties. Each becomes an output port on the subgraph's node, and a slot to wire on the Output node. A subgraph is not shaded, so it has no Mode and no Surface Type — only results. There is one Output node per subgraph; it cannot be deleted or copied.
4. Build between them.
5. Use it in a material: open the node menu and pick the subgraph by name, under **Subgraphs**, or drag it from the Explorer onto the canvas. Materials are listed the same way, under **Material**.

Editing a graph updates everything using it. No graph can be placed inside itself, directly or through another, so the menu does not offer it there and a drop is refused. Deleting a subgraph leaves the nodes that used it in place, marked as missing.

These are the subgraphs of materials. A render effect built from nodes has pieces of its own kind: see [Shader subgraphs](#shader-subgraphs).

### Running a subgraph several times {#repeat}

Effects built step by step, such as erosion, growth or a blur run again and again, are a subgraph that makes one step, run over and over. Tick **Repeat** in the Properties of the subgraph's node and set **Count**: the subgraph runs that many times, and each output goes back into the input of the same name and type for the next run. The first run takes what is wired into the node; the node gives the last run's outputs.

- Give the subgraph an output named like the input it should feed, **Height** into **Height** for example. Names are matched without regard to capitals. An output with no input of its name is only given by the last run.
- A Float input named **Iteration** is given the run's number: 0 for the first, 1 for the next, and so on. Use it to vary each step, for a seed or a falling strength.
- Every run costs as much as the subgraph once, so a high Count takes as many times as long.

#### Repeating part of a graph {#repeat-zone}

To repeat a few nodes without making a subgraph of them, put them between a **Repeat Start** and a **Repeat End** (Routing). Wire what the first run starts from into the Repeat Start's **In**, build one step from its **Current**, and wire the step's last node into the Repeat End's **Next**. The Repeat End's **Count** says how many runs; its **Out** is the last run's result.

- The Repeat Start's **Iteration** is the run's number, 0 for the first, as a subgraph's Iteration input is.
- The nodes between show the first run in their previews; the Repeat End shows the last.
- What the zone reads from outside it, such as a noise or a mask, is evaluated once.
- Zones can follow one another or sit one inside another: each Repeat End closes the Repeat Start before it that no other Repeat End closes.

## Structures {#structures}

A **structure** carries several images on one wire, each a named **field**: the maps of a bake, the parts of a material handed to a subgraph whole. Its ports and wires are deep cyan, and it connects to another structure port, or to an image input of an ordinary node, which then works on every field (see [Structures through any node](#structures-through-nodes)).

- **Structure Split** (Channels) takes a structure apart: an output for each field, named as the structure names it. The outputs follow the structure wired in. A field keeps its output as fields are added, removed or reordered, so no wire ever moves to another field. A field the structure no longer has is marked missing — dimmed and struck through — and stays while something is wired to it; it reads as nothing. With nothing wired into it, a Split has no fields: those with no wire leaving them go, and those still wired stay, marked missing. Wire a structure in again and each field comes back on the output it had.
- **Structure Combine** (Channels) puts images together as one structure: a field for each, named in its Properties, where **Add field** adds one and the bin removes one with its wire. A field takes the type of what is wired to it; one left unwired reads as nothing.
- **Model Bake** gives its maps as a structure — one for each texture set (see [Baking maps from models](./baking-from-models/index.md)).

Neither Split nor Combine renders anything or holds any memory: each field is read straight from the node that makes it, and a field nothing reads is not made. A structure travels through reroutes like any wire.

A subgraph can take and give structures. Give an input or an output the type **Structure** and list its **Fields** in Properties, each a name and a type. Where a structure meets it, each field it declares is matched to the structure's field of the same id, else of the same name — letter case aside — and a field with no match reads as nothing. **Use the Model Bake maps** declares every map a Model Bake node bakes, by the maps' own ids, so a baked set matches field for field. Custom nodes take and give structures too (see [Passes](../reference/shader-language.md#passes), under [Writing your own nodes](../reference/shader-language.md)).

### Structures through any node {#structures-through-nodes}

Wire a structure into an image input of an ordinary node — a Blur, a Levels, a Blend, a Transform — and the node works on each field in turn, as if it were wired to each image alone: its outputs become structures with the same fields, each field what the node makes of that image. A Blur fed a structure of a height and a normal gives a structure of the height blurred and the normal blurred, which goes on into the next node, or into a Structure Split to use a field alone.

- The first input wired with a structure decides the fields. A second structure, wired into another of the node's inputs, is matched to it field by field — by id, else by name, letter case aside; a field it lacks reads the input's own value, as if unwired.
- An image wired beside a structure is used for every field: a Blend with a structure as its Foreground and one image as its Background lays each field over the same background.
- Each field keeps its own type through the node, as an image would: a grayscale field blurred stays grayscale beside a color one.
- Only the fields something reads are made, as anywhere else.
- A structure cannot go into a setting's port, into a node that already takes or gives structures or materials of its own, into the ends of a repeat zone or a material Output's channels, nor into a node whose outputs go on to an input that takes only an image: Split the structure there, or wire the field you want.

A node whose first output is a structure shows every field in its thumbnail, fitted into the square in a grid as square as they make, each named in a band over it where its cell is large enough to read the name; the thumbnail's tooltip lists them all. Past 64 fields the cells stop shrinking and the last one counts the rest.

## Materials on one wire {#materials-on-one-wire}

A **Material** wire carries a whole material: every channel of its mode — an OpenPBR material's optional layers too — and the outputs of its profile. A Material input's **Input** node gives one on **Out**, and it connects only to another Material port. A node that gives a whole material — a Material input's Input node, a Material Blend — shows the material's **Base Color** as its picture on the graph.

- **Material Extract** (Material) takes a material apart: an output for each channel of its mode, and one for each output of its profile, named as the profile names it. An OpenPBR material's optional layers — Coat, Fuzz, Thin Film, Transmission and Subsurface — give their channels once switched on in the Extract's Properties, as on an Output. A channel the material leaves unfilled gives its default value, and a layer the material does not have gives a weight of nothing. Like a Structure Split, an Extract renders nothing and holds no memory: each output is the channel itself, made only where something reads it.
- **Material Blend** (Material) blends a **Foreground** material over a **Background** one where **Mask** is white, by **Opacity**. With **Height Blend** on, the two materials' heights decide first where the Foreground shows: Opacity lifts it, so as it rises it settles into the low parts of the Background first, and **Transition** is how softly the two meet. Every channel is blended by the same amount, so color, roughness, normal and height stay in step, and a normal is blended as a direction. The result is of the richer of the two modes — Flat Color, then Simple PBR, then OpenPBR; a channel one of them has not is its default value there, and a layer it has not is off. Only the channels something reads are blended, and only those are asked of the two materials. The outputs of the two materials' profiles pass through too, blended by the same amount: an output of one name in both is blended with its namesake, wherever each profile lists it, and one only one material has is blended with black. An Extract on the blend names each one. Channels and profile outputs are kept apart: a profile output named like a channel — a "Roughness" of the profile's own — passes through as a profile output, and the Roughness channel still as the channel, through a Material Blend and out of a Material Extract alike. Its **Channels** checkboxes, one for each channel of the blend's mode, say which channels are blended: one unticked is the Background's as it is, so a wet patch can darken and smooth a floor while it keeps its own normal and height. **Height Mode** mixes the two heights, adds the Foreground's onto the Background's, or keeps the higher; **Normal Mode** Directional lays the Foreground's fine relief over the Background's slopes. Beside the material, **Mask** gives the share every channel is blended by and **Intersection** the band where the two meet, for wet edges and dirt lines.
- **Material Adjust** (Material) changes a whole material where **Mask** is white: **Hue Shift**, **Saturation**, **Brightness** and **Contrast** its Base Color, **Roughness Offset** and **Metallic Offset** those channels, **Normal Strength** its normal and **Height Scale** and **Height Offset** its height. The other channels and the profile's outputs pass through.
- A subgraph's or a material node's own **Material** input takes the material channel by channel: each channel the graph inside reads. A material of another mode gives the channels the two share, and the rest are as absent — their defaults, a missing layer off. Left unwired, the input reads its own material.

In the Node View a structure has a view of its own, the **Structure view**: every field side by side in a near-square grid, named in a band over it, drawn straight from the GPU at its own resolution, so a 2048 map is 2048 texels across and a smaller field keeps its own size in its cell. Drag with the left or middle button to pan; the wheel zooms about the pointer, out to the whole grid and in until each texel is many screen pixels, and **Reset view** frames the whole grid again. Zoomed out, each screen pixel shows the mean of the texels under it. The **R**, **G**, **B** and **A** buttons choose the channels shown, as for an image; **Tile 3×3** is for one image and is off here; zoomed in far enough, **Grid** in the **Gizmos** menu draws the edges between texels. A field nothing made is an empty, striped cell, with nothing to open. Double-click a field, or <kbd>Tab</kbd> to it and press <kbd>Enter</kbd>, to open it alone, shown as any image is — tiled, one channel at a time, saved with **Save as**; **Back to fields** in the bar along the foot, or <kbd>Escape</kbd>, goes back to the grid as you left it. With no field open, Save as saves the structure's first field. A node whose handles are drawn over its input, such as a crop, shows the one field it is fed through a Structure Split, never the whole grid.

A node with many named ports lists twelve at a time; scroll over the list for the rest, and the wires to the rows out of sight end at the list's edge.

## Shader subgraphs {#shader-subgraphs}

A **shader subgraph** is a piece of a [render effect built from nodes](../reference/shader-language/visual-graphs.md), made once and used as a node in any number of such effects, and in other shader subgraphs. It is to effects what a subgraph is to materials, and the two never mix: a shader subgraph is not offered in a material's graph, nor a material's subgraph in an effect's, and one dropped there is refused, *A node was not added*. A package keeps them apart too, in its **Shader Subgraphs** folder.

1. Right-click the package, or its **Shader Subgraphs** folder, and choose **New** › **Shader subgraph**. It opens in the graph panel as **New Shader Subgraph**: an input, **In**, wired to **Out** on its **Output** node.
2. Declare its inputs in the **Inputs** list down the left of the graph, and drag each one onto the graph where it is read. An input is a **Boolean**, **Float**, **Vector 2** to **4**, **Enum** or **Color**.
3. Declare its results on the **Output** node: **Add output** under the slots, then a name and a type in Properties. An output is a **Boolean**, **Float** or **Vector 2** to **4**, with **Int** for whole numbers. There is one Output node per shader subgraph; it cannot be deleted or copied.
4. Build between them with the [nodes of render effects](../reference/shader-language/visual-nodes.md). A shader subgraph can hold all an effect can but the Render Effect Output: passes, Code nodes, buffers and other shader subgraphs among them.
5. Use it: open a render effect built from nodes, or another shader subgraph, and pick it by name in the node menu, under **Subgraphs**, or drag it from the Explorer onto the canvas.

![A render effect of five nodes: the frame; Kuwahara, which paints it; Ink Lines, a shader subgraph, with its Picture and Strength inputs and its Lines output; the two multiplied and given to the Render Effect Output](/img/guide/render-effects/shader-subgraph.png)

*Ink Lines holds an Edge Detect and an Invert. Any effect can use it, and each sets its own Strength.*

### On the node {#shader-subgraph-node}

- **Each input is a port, and a setting.** The setting is in the node's Properties, named as the input, and is used while nothing is wired to the port. It starts at the input's **Default** as the node is added, and a **Slider** input gives it its range. So one subgraph can be set differently on each node using it. What the input's **Description** says shows when you point at the port.
- **Each output is a port.** One with nothing wired to its slot gives 0.
- **The node follows the subgraph.** Editing a shader subgraph changes every graph using it, however deep, as you edit. An input or output renamed keeps its wires, and an input added later is there on every node, set to its default.
- **Open it from the Explorer.** Click the shader subgraph there to edit it. **Window → New graph panel** first keeps the effect that uses it in sight beside it.

While a shader subgraph is open, the pictures on its nodes show it with its inputs at their defaults, and its Output shows its first output. No view draws a shader subgraph by itself, and a render profile is not offered one.

No shader subgraph can be used inside itself, directly or through another: the menu does not offer it there, and a drop is refused, *That graph cannot go here*. Deleting one leaves the nodes that used it in place as **Missing Shader Subgraph**, each giving 0 until the deletion is undone or the node removed.

### Loops and keywords {#shader-subgraph-loops}

Some settings have to be known before anything is drawn: how many **Samples** a blur takes, a noise's **Layers**, a Pass node's **Repeat**, and what a [keyword](../reference/shader-language/visual-graphs.md#keywords) is set to. An input of the subgraph can set these too:

- **A loop's end.** Wire a **Float** input with **Int** ticked to the setting's port inside the subgraph. On a node using the subgraph, its setting keeps to the range the loops inside take.
- **A keyword.** Tick **Keyword** on a **Boolean** or **Enum** input and wire it to a **Keyword** node. A graph using the subgraph is built with only what the choice set on its node needs. There is no **Global** here: a keyword of a shader subgraph is set where the subgraph is used.

On the node, such an input is set in Properties, or by an input of the graph the node is in, and by nothing else: another wire is refused, *Only an input of the graph can set* it. Wire a keyword of the effect to a keyword's port, and the effect is built for each of its choices.

### Passes and cost {#shader-subgraph-passes}

An effect is built with the nodes of its shader subgraphs in their place, so it draws exactly what the same nodes would draw wired into the effect itself, at the same speed.

- **Passes.** The [passes](../reference/shader-language/visual-graphs.md#images) drawn inside a shader subgraph are in the [Passes list](../reference/shader-language/visual-graphs.md#pass-list) of each effect using it, named after the node and what draws them inside. Click one to select the node. To change it, open the subgraph. A pass that only an unused output needs is not drawn.
- **Each node is on its own.** A subgraph used twice is worked out twice, and a buffer inside it holds numbers of its own for each node.
- **Problems.** What is wrong inside a shader subgraph is said on the node using it, *Inside it, at “Blur”: …*, and on the subgraph itself: in its graph, in Properties, and in the **Console** under **Shader subgraph**.

### Files and code {#shader-subgraph-files}

**Save to Asset Library** and **Export shader subgraph…** in the Explorer's menu write a shader subgraph as a file of its own, `.sstmfssg`. One that uses other shader subgraphs, or shared code in a Code node, is written as a package with them, and so is an effect that uses any (see [One thing in a file of its own](../reference/files.md#one-thing)).

**Copy as code** on an effect writes its shader subgraphs out in the copy. It is not offered on a shader subgraph, which is no effect by itself.
