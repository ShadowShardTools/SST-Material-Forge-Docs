---
title: Reusing work with subgraphs
sidebar_position: 7
description: Packaging part of a graph as a node of its own, using one material inside another, and structures — several images on one wire.
---

A package holds **Materials** and **Subgraphs**. A subgraph is a piece of a graph you can use in several materials. Any graph can be used inside another: drag it from the Explorer onto a canvas, or pick it in the node menu. A subgraph brings the outputs it declares; a **material** used this way brings the channels it fills — its Base Color, Normal, Roughness and the rest, and only those — so one material can be built on another. A material that has presets brings a **Preset** setting too, in Properties: **Default**, then its presets by name. The preset you choose sets every input of that material you leave unwired, as if you had applied it in the material's Presets; a wired input keeps its wire. Expose the setting and an input wired to it chooses the preset by number, 0 for Default, 1 for the first preset and so on.

1. Create one by right-clicking **Subgraphs** in the Explorer and choosing **Create subgraph**. It opens with an input wired to its **Output** node.
2. Declare its inputs in the **Inputs** panel down the left of the graph, exactly as for a material, and drag each one onto the graph where it is read. Every input becomes an input port on the subgraph's node, with the default used when nothing is connected to it.
3. Declare its results on the **Output** node, the way a material declares its own outputs: **Add output** under the slots, then a name and a type in Properties. Each becomes an output port on the subgraph's node, and a slot to wire on the Output node. A subgraph is not shaded, so it has no Mode and no Surface Type — only results. There is one Output node per subgraph; it cannot be deleted or copied.
4. Build between them.
5. Use it in a material: open the node menu and pick the subgraph by name, under **Subgraphs**, or drag it from the Explorer onto the canvas. Materials are listed the same way, under **Material**.

Editing a graph updates everything using it. No graph can be placed inside itself, directly or through another, so the menu does not offer it there and a drop is refused. Deleting a subgraph leaves the nodes that used it in place, marked as missing.

## Structures

A **structure** carries several images on one wire, each a named **field**: the maps of a bake, the parts of a material handed to a subgraph whole. Its ports and wires are cyan, and it connects only to another structure port.

- **Structure Split** (Channels) takes a structure apart: an output for each field, named as the structure names it. The outputs follow the structure wired in. A field keeps its output as fields are added, removed or reordered, so no wire ever moves to another field. A field the structure no longer has is marked missing — dimmed and struck through — and stays while something is wired to it; it reads as nothing. With nothing wired into it, a Split has no fields: those with no wire leaving them go, and those still wired stay, marked missing. Wire a structure in again and each field comes back on the output it had.
- **Structure Combine** (Channels) puts images together as one structure: a field for each, named in its Properties, where **Add field** adds one and the bin removes one with its wire. A field takes the type of what is wired to it; one left unwired reads as nothing.
- **Model Bake** gives its maps as a structure — one for each texture set (see *Baking maps from models*).

Neither Split nor Combine renders anything or holds any memory: each field is read straight from the node that makes it, and a field nothing reads is not made. A structure travels through reroutes like any wire.

A subgraph can take and give structures. Give an input or an output the type **Structure** and list its **Fields** in Properties, each a name and a type. Where a structure meets it, each field it declares is matched to the structure's field of the same id, else of the same name — letter case aside — and a field with no match reads as nothing. **Use the Model Bake maps** declares every map a Model Bake node bakes, by the maps' own ids, so a baked set matches field for field. Custom nodes take and give structures too (see *Passes*, under *Writing your own nodes*).

A node whose first output is a structure shows every field in its thumbnail, fitted into the square in a grid as square as they make, each named in a band over it where its cell is large enough to read the name; the thumbnail's tooltip lists them all. Past 64 fields the cells stop shrinking and the last one counts the rest.

## Materials on one wire

A **Material** wire carries a whole material: every channel of its mode — an OpenPBR material's optional layers too — and the outputs of its profile. A Material input's **Input** node gives one on **Out**, and it connects only to another Material port.

- **Material Extract** (Material) takes a material apart: an output for each channel of its mode, and one for each output of its profile, named as the profile names it. An OpenPBR material's optional layers — Coat, Fuzz, Thin Film, Transmission and Subsurface — give their channels once switched on in the Extract's Properties, as on an Output. A channel the material leaves unfilled gives its default value, and a layer the material does not have gives a weight of nothing. Like a Structure Split, an Extract renders nothing and holds no memory: each output is the channel itself, made only where something reads it.
- **Material Blend** (Material) blends a **Foreground** material over a **Background** one where **Mask** is white, by **Opacity**. With **Height Blend** on, the two materials' heights decide first where the Foreground shows: Opacity lifts it, so as it rises it settles into the low parts of the Background first, and **Transition** is how softly the two meet. Every channel is blended by the same amount, so color, roughness, normal and height stay in step, and a normal is blended as a direction. The result is of the richer of the two modes — Flat Color, then Simple PBR, then OpenPBR; a channel one of them has not is its default value there, and a layer it has not is off. Only the channels something reads are blended, and only those are asked of the two materials. A profile's own outputs do not pass through a blend.
- A subgraph's or a material node's own **Material** input takes the material channel by channel: each channel the graph inside reads. A material of another mode gives the channels the two share, and the rest are as absent — their defaults, a missing layer off. Left unwired, the input reads its own material.

A project saved before materials were given whole opens with a Material Extract beside each Input node whose channels were wired, every wire kept and each layer that was switched on still on.

In the Node View a structure has a view of its own, the **Structure view**: every field side by side in a near-square grid, named in a band over it, drawn straight from the GPU at its own resolution, so a 2048 map is 2048 texels across and a smaller field keeps its own size in its cell. Drag with the left or middle button to pan; the wheel zooms about the pointer, out to the whole grid and in until each texel is many screen pixels, and **Reset view** frames the whole grid again. Zoomed out, each screen pixel shows the mean of the texels under it. The **R**, **G**, **B** and **A** buttons choose the channels shown, as for an image; **Tile 3×3** is for one image and is off here; zoomed in far enough, **Grid** in the **Gizmos** menu draws the edges between texels. A field nothing made is an empty, striped cell, with nothing to open. Double-click a field, or <kbd>Tab</kbd> to it and press <kbd>Enter</kbd>, to open it alone, shown as any image is — tiled, one channel at a time, saved with **Save As**; **Back to fields** in the bar along the foot, or <kbd>Escape</kbd>, goes back to the grid as you left it. With no field open, Save As saves the structure's first field. A node whose handles are drawn over its input, such as a crop, shows the one field it is fed through a Structure Split, never the whole grid.

A node with many named ports lists twelve at a time; scroll over the list for the rest, and the wires to the rows out of sight end at the list's edge.
