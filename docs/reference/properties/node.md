---
title: Node
description: A node's Properties, from its head and stats to its settings, map ports, a graph's outputs, teleports and the Model Bake node.
sidebar_position: 2
---

Pick a node in the graph and Properties shows its settings. What each setting of each node does is in the node's own help — its **?**, or <kbd>F1</kbd> over it — and in the [node reference](https://shadowshardtools.github.io/SST-Material-Forge-Docs/nodes/) online, with defaults, ranges and pictures; this page is about how the panel lays a node out and what it adds to the node's own settings. Nodes are added and wired as [Building a material](../../get-started/first-material.md) shows. A node that reads one of the graph's inputs shows the input instead (see [Graph input](./graph-input.md)).

![Properties showing a node: its name and category at the head, the Node section with Type and Compute, then Sampling and the node's settings](/img/guide/properties/node.png)

The sections come in this order: **Node**, then **Teleport** or **Fields** for the nodes that have them, then [Sampling](#sampling), then the node's own [settings](#settings) by group, and last [Outputs](#outputs) for a graph's Output node. A Model Bake node has its own layout (see [Model Bake node](#model-bake)).

The head names the node, as the node menu calls it — a subgraph or material used as a node shows its own name — then its node menu category and subcategory after **›**, with the category's icon and color. Its **?** shows the node's help in a popup beside it: for a node of the menu, what it does, its ports, each setting and choice, its notes and related nodes; for the Output node, a reroute, an Input node, a subgraph or a custom node, the part of this guide that explains it.

The first section, **Node**, says what the node is and what it costs:

| Row | What it shows |
| --- | --- |
| Type | The node's type, as it is saved in the project (*subgraph* for a subgraph used as a node). |
| Compute | How long the node took the last time it was evaluated, in milliseconds. |

Under them, in red, why the node failed the last time it was evaluated, or in the warning color what it warned of: an image it could not find, an input it could not read.

## Sampling {#sampling}

How the node reads the images wired into it and holds what it makes. It comes before the node's other settings, for every node that has sampling settings or holds an image: a node that makes no image — one of curves or matrices alone, a reroute, a Structure Split or Combine — has no Resolution or Bit Depth. The node's own sampling settings come first, where it has them.

| Row | What it does | Default and choices |
| --- | --- | --- |
| Sampling | What is read past the edge of an image wired in. Repeat wraps around, which keeps a tileable texture tileable; Mirror reflects, so an image that does not tile goes on as its own mirror image; the others say the image ends there and outside it is that color. | Repeat · Repeat, Mirror, Black, White, Transparent |
| Sampling Down | What is read past the top and bottom edges, for an image that tiles one way only. Same follows Sampling; any other choice gives the top and bottom their own, and Sampling then covers the sides alone. Not on nodes that measure across the whole image (islands, distances, bevels). | Same · Same, Repeat, Mirror, Black, White, Transparent |
| Alpha | On filters and transforms that blend texels: Straight blends color and alpha apart; Coverage weighs each color by its alpha, so a decal or text blurs or turns without a dark fringe from its transparent surround. Keep Straight where alpha holds data. | Straight · Straight, Coverage |
| Filtering | What is read between texels: Linear blends the four around the point, Nearest takes the one it falls in, for hard-edged masks and pixel art. On transforms that draw their input smaller, Smooth also averages at least two texels a pixel once it is shrunk at all, so fine detail never beats near full size, for a little softness. | Linear · Nearest, Linear (Smooth on shrinking transforms) |
| Resolution | The size the node's outputs are rendered at. Inherit follows the material's resolution (or a bake's); Inherit ÷ 4, ÷ 2, × 2 and × 4 follow it at that share of its size, from 16 × 16 up to 8192 × 8192, so the node keeps its place in a small preview and a large bake alike; a size of its own keeps the node there whatever the graph's. What it reads is resampled to it. | Inherit · Inherit ÷ 4 to × 4 · 64 × 64 to 8192 × 8192 |
| Bit Depth | The format the node's outputs are held in. Inherit follows the material's precision (or a bake's). 8-bit takes half the memory of 16-bit float but clamps to 0–1 in steps of 1/255: for masks and color, not heights or distances. Integer and 2D SDF outputs keep the working precision. | Inherit · Inherit, 8-bit, 16-bit float, 32-bit float |

Sampling and Filtering are listed only on nodes that sample images (see [Working in coordinates](../../concepts/node-families/coordinates-and-sampling.md)). Resolution and Bit Depth, and what they cost in GPU memory, are explained in [Resolution and GPU memory](../../concepts/resolution-and-gpu-memory.md). Raise a node's Resolution where its detail is finer than the material's size — a thin line, small text; lower it, or its Bit Depth, for a mask that needs no more, to spare memory.

## Settings {#settings}

The node's own settings follow, in sections by the groups the node declares, in the order the node gives them: **Parameters** for the settings in no group, and groups of their own such as **Shape**, **Scale** or **Variation**. Fold one and the section of that name folds on every node. Its **?** shows that group of the node's help — what each of its settings does; for the Output node, a reroute, an Input node, a subgraph or a custom node, the part of this guide that explains it.

A setting shown only for some values of another setting in the same section — **Levels** under a **Mode** that uses it — is set in a step under it, and a step further for each setting in the chain, up to three. A setting shown by a rule of the node's own (a count of inputs), by more than one setting, or under a setting in another section stands by itself. A setting that a choice turns off is not listed at all, nor one the node hides while a port is wired, nor a color's opacity, which is edited in the color's own picker.

### Gradients {#gradients}

A gradient setting is a bar with a marker for each stop. Click the bar to add a stop, drag a marker to move it, and edit the selected stop below it: its color, with its opacity in the color's picker, and its position. The button at the bar's right steps through how the stops blend — **Linear**, **Smooth**, **Constant** and **Spline**. The pipette beside it takes a gradient from an image: drag a line across the image in a Node View, and the colors along it become the gradient (see [Picking a gradient from the image](../panels/node-view/index.md#picking-a-gradient)).

### Hover text {#hover-text}

Rest the pointer on a setting's name for what it does, what each of its choices does, and its default and range — for example *Default 0.5 · 0 to 1*. A setting with nothing written about it shows its id, as the project saves it.

### Map ports {#map-ports}

Many settings can be set by an image wired in, varying across the texture, rather than by one value. Those settings have a plug button at the end of their row:

| Plug | What it means |
| --- | --- |
| Dim | The setting is a value of its own. Click the plug to show its input on the node, to wire a map into. |
| Lit | Its input is shown on the node, with nothing wired. Click to hide it again. |
| Lit, with a dot | A map is wired into it. Click to take the wire off and hide the input. |

While a map is wired in, the row shows *Set by the wired map* in place of its control, and it has no reset arrow. A setting of a node that draws on the computer rather than as an image — a text, a drawing, a font — takes what a material input wired to it is set to instead: its plug's hover says *Expose …* and shows a port for a material input, and while one is wired the row shows *Set by the wired input*. A button wired to an input still works from its row. The plug's hover always says what a click will do. See [Driving settings with images](../../how-to/driving-settings-with-images.md).

### Resets {#resets}

A setting away from the node's default shows the reset arrow beside its name: press it to put the setting back to the default, one step of undo. A color whose opacity is edited with it is put back with its opacity. **Resolution** and **Bit Depth** go back to **Inherit**. A setting a wire sets has no reset, and a button none at all.

## Outputs {#outputs}

A material's **Output** node, and a subgraph's Output node, declare outputs of their own beside their slots; this section, last in the node's Properties, names and types them. The slots themselves are added and wired on the node. It is titled **Custom Outputs** for a material, whose outputs are baked and saved beside its channels, and **Outputs** for a subgraph, whose outputs are ports on every node that uses it. A [shader subgraph](../../how-to/subgraphs-and-structures.md#shader-subgraphs)'s Output node has **Outputs** too. With none, it says how to add one.

| Part | What it does |
| --- | --- |
| Name | The output's name, up to 32 characters. |
| Type | What it carries. A material's: Float, Vector 2, Vector 3, Vector 4. A subgraph's: Boolean, Float, Vector 2–4, Matrix 2x2, 3x3 and 4x4, Spline, Structure. A shader subgraph's: Boolean, Float, Vector 2–4. |
| Int | A subgraph's Float, vector and matrix outputs, and a shader subgraph's Float and vector outputs: whole numbers only. A Float in Int mode is an integer port; a vector or matrix keeps its port type, its values whole. |
| Remove | Removes the output. |
| Fields | A Structure output only: the fields it gives, each a name of up to 32 characters, a type — Float, Vector 2, Vector 3, Vector 4 or Boolean — and an **Int** box for Float and the vectors. **Add field** adds *Field N*, a Vector 3, up to 256; **Use the Model Bake maps** replaces the fields with every map a Model Bake node bakes, matched by the maps' own ids. See [Structures](../../how-to/subgraphs-and-structures.md#structures). |
| **Add output** | Adds another output. |

An output the material's or subgraph's profile gives is named and typed by the profile: its name, type and fields cannot be changed here and it cannot be removed (see [Profile](./profile.md)). So are the [maps of a material shader](../shader-language/material-shaders.md#maps), on a material whose profile is of one.

## Code {#code}

A **Code** node of a [render effect built from nodes](../shader-language/visual-graphs.md#code) is a function written by hand.

| Row | What it does |
| --- | --- |
| Function | The last function in the node's source, which is the node: its arguments are the inputs, and what it gives are the outputs. |
| **Edit Code** | Opens the source in a [Code panel](../panels/code.md), or brings forward the one that has it. |

## Teleport {#teleport}

A **Teleport Send** and a **Teleport Receive** carry a wire across the graph without drawing it (see [Organising a graph](../../how-to/organising-a-graph.md)). Their link is set here, right after the Node section; the Send's name is one of its settings, below.

On a Teleport Send:

| Row | What it does |
| --- | --- |
| Receives | How many Receives are linked to it: *None yet*, *1 linked*, *3 linked*. |
| **Add Receive** | Adds a Receive linked to it, and picks it, so Properties shows the new Receive. |
| **Select Receives** | Selects every Receive linked to it and brings them into view. Greyed while there are none. |

On a Teleport Receive:

| Row | What it does | Default |
| --- | --- | --- |
| Send | The Send it gives the input of, as if a wire ran from there: type to search the graph's Sends by name; **None** unlinks it. A link the graph refuses — one that would make a loop — is not made, and a notice says *Could not link the teleport*. | None |
| **Go to Send** | Selects its Send and brings it into view. Greyed while it has none. | |

## Histogram {#histogram}

A **Levels** or **Curves** node shows the values of its image as a histogram, right after the Node section: brightness filled, with red, green and blue drawn over it. On Levels it shows the channel the node's Channel setting shows, and marks Input Low, the middle Gamma makes, and Input High on the input.

| Row | What it does | Default |
| --- | --- | --- |
| Show | Whose values are counted: **Input**, the image wired into In, or **Output**, what the node makes of it. | Input |

The image is counted at 128 by 128, in 128 steps from 0 to 1; values past either end count at that end. It is read again each time the image changes, from what the material already shows — nothing is evaluated for it alone. With nothing wired into In it says so.

## Fields {#combinefields}

A **Structure Combine** node's fields, right after the Node section: each a name, up to 32 characters, wired on the node. **Add field** adds one, *Field N*, up to 256; the bin removes one and the wire into it. Each is a step of undo. With none, it says to add a field to wire an image into the structure. See [Structures](../../how-to/subgraphs-and-structures.md#structures).

## Model Bake node {#model-bake}

A **Model Bake** node's Properties are laid out in the order a bake goes, rather than by its settings' groups: it has no Node or Sampling section, and its evaluation error or warning shows at the top of **Models and bake**. Every setting is a row as on any node — with its tooltip, its reset and its plug — and each map's own settings are set in under the map while it is switched on, or while their port is shown or wired. How to bake, and what each setting does, is in [Baking maps from models](../../how-to/baking-from-models/index.md#the-nodes-properties).

### Models and bake {#bake}

**Low Poly**, **Bake From**, **High Poly** while it bakes from one, **Cage**, and **Bake**, which bakes every map switched on and is **Cancel** while it runs. A line under Bake says how the maps stand — *Not baked*, *Baking 42%*, *Out of date*, *Up to date* — why a press would bake nothing yet, or why the last bake failed; while a bake runs, a row for each map it is making, and once it ends, how it went. A warning shows when Antialiasing at 8x8 and a size of 4096 or more would take minutes, once both models are set. **Check** reads the models as a bake reads them and lists what to put right; nothing is baked. It reads *Checking…* while it runs, and a line says when the models or settings changed since they were checked. While a painted cage is baked again as you paint (**Rebake While Painting**), a **Rebaking** row shows the region it bakes — *Painted region 40%* — or why it could not. See [Baking, checks and saving](../../how-to/baking-from-models/baking-and-checks.md).

### Check findings {#bake-findings}

Shown only while the last **Check** or **Bake** found something to put right: a **Checked** row, how many UV islands and triangles the low poly was checked with, then each finding: in red what spoils the bake, in the warning color what may, and dimmed what is only worth knowing. With nothing found, one line under Check says *Nothing to put right*, with the counts. See [Checks](../../how-to/baking-from-models/baking-and-checks.md#checks).

### Maps {#bake-maps}

A **Preset** of the maps switched on — **Default** or **Full**, your own under **Saved**, and **Custom** while the switches match none — with buttons to save the maps ticked as a preset of your own (*Maps 1*, *Maps 2*…), rename it and delete it. Choosing a preset is one step of undo; your own presets belong to the editor, are offered in every project, and are saved, renamed and deleted without undo. Then a switch for every map, those of the shape first and those carried over from the materials after. A map switched on shows its picture once baked, how it stands (*Current*, *Out of date*, *Not baked*) and a **Bake** of its own that bakes that map alone, with its own settings under it. With no map on, a line says Bake has nothing to make. See [What is baked](../../how-to/baking-from-models/maps.md#what-is-baked).

### High poly materials {#bake-materials}

Shown while a map carried over from the materials is on, or the Normal or Object Normal map — titled **Low poly materials** when it bakes the low poly from itself. First **Override**: off, each slot reads the material the high poly's import settings give it on its **Materials** tab; on, each reads the material set for it here. Turning it on while no slot has one here starts every slot from the import settings' material, in the same step of undo. Then **Material Resolution**, the size the materials are read at; then a row for each slot of the high poly, by the slot's name, with the material read there (*Reading the high poly's slots…* while they are read): with Override off, the import settings' material, shown and not changed here; with it on, a field to drop a material on, with a reset that empties it. Until both models are set, the section holds Material Resolution alone. See [High poly materials](../../how-to/baking-from-models/maps.md#high-poly-materials).

### Output {#bake-output}

The images a bake makes: **Width**, **Height** (**Same as width**, or a size of its own for maps not square) and **Bit Depth** (with **Snap Flat Normals** and **Dither** at 8 bits), the padding (**Padding**, **Padding Mode**, **Fill Whole Image**, **Past the Padding**, **Background Color**), **Texture Sets**, **UV Set** and the file names; then what the last bake made — **Sets Baked** — and **Size in Project**, about what the maps switched on add to the project (*≈ 48 MB*; at 8192, *a large project file*), shown once both models are set. Once something is baked, the **Textures** row's **Save as Textures** adds each baked map to the project's Textures (*Saving…* while it does). See [Saving the maps as textures](../../how-to/baking-from-models/baking-and-checks.md#saving-the-maps-as-textures).

### Folded sections {#bake-folded}

These start folded and stay open once opened. Each settings section shows only while it has a setting to show.

#### Graph output {#bake-graph}

How the node gives the baked maps to the graph: its **Resolution** and **Bit Depth** in the graph — not the size and depth baked, which are under [Output](#bake-output) — then **Filtering** and **Sampling**, how a map is read at a size other than the one baked.

#### Quality {#bake-quality}

How many samples and rays a texel takes: Antialiasing, the rays each kind of map casts, **Adaptive Sampling** with its **Noise Threshold**, and **Denoise**. See [Bake settings](../../how-to/baking-from-models/bake-settings.md).

#### Distances {#bake-distances}

Where the rays that find the high poly start and end, and which way they go: Front Distance, Back Distance, Ray Direction and **Ignore Back Faces**. See [Rays and cages](../../how-to/baking-from-models/rays-and-cages.md).

#### Pairing {#bake-pairing}

Which parts of the high poly each part of the low poly is baked from, by name. With both models set and pairing on, the Parts table follows: a row for each pair, set in a step, ticked to bake it and showing *N low · M high*, with its own **Front Distance** and **Back Distance** set in a step further, each with a reset back to the node's. *Reading the models' parts…* shows while they are read, a warning where a file holds one part only, and a part without a name is *(no name)*. See [Pairing parts](../../how-to/baking-from-models/parts-and-uvs.md#pairing-parts).

#### Normal conventions {#bake-normals}

**Normal X** and **Object Normal Up**: which way the normal maps point. Normal Y is under the maps it applies to.

#### Cage {#bake-cage}

Where there is no cage model and both models are set, the painted cage comes first: **Painted Cage**, *Painted* or *None*, with **Clear**; **Estimate**, whose **Estimate Cage** measures it from the models (*Estimating 40%* while it runs); **Estimated**, the range it was painted over, in millimetres; and warnings where the high poly was missed or lies beyond the search. Then Cage Margin, Cage Search Distance and Rebake While Painting. See [A painted cage](../../how-to/baking-from-models/rays-and-cages.md#a-painted-cage).

#### More settings {#bake-more}

Any setting of the node no other section lists.
