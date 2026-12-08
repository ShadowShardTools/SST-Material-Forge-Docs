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

A node whose first output is a structure shows a contact sheet as its thumbnail and in the Node View: every field's picture in a grid, each with its name. A node with many named ports lists twelve at a time; scroll over the list for the rest, and the wires to the rows out of sight end at the list's edge.
