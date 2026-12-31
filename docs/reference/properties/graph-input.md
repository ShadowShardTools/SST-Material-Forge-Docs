---
title: Graph input
description: The Properties of an input of a material, a subgraph, a render effect built from nodes or a shader subgraph, its name, type, options and default.
sidebar_position: 3
---

A material's inputs are the settings it offers — a wear amount, a tint, a switch — and a subgraph's inputs are the ports of every node that uses it. Pick an input's row in the Inputs panel, down the left of the graph, or an Input node that reads it, and Properties shows the input itself: its name, its type and the default it holds. What the material is *set* to is its settings, in the material's own Properties (see [Material](./material.md#settings)). Inputs are explained in [Material settings and presets](../../how-to/material-settings-and-presets.md) and, for subgraphs, [Subgraphs, structures and materials on one wire](../../how-to/subgraphs-and-structures.md).

The head names the input, with **Input** as its kind.

![Properties showing a material input named Wear: its Name, Type, Int, Mode and Default](/img/guide/properties/graph-input.png)

The inputs of a [render effect built from nodes](../shader-language/visual-graphs.md#inputs) are its settings wherever it is used. They hold what its code can declare — Boolean, Float, Vector 2–4, Enum and Color — and have no **Settings** section. A Boolean or an Enum of theirs can be a [keyword](../shader-language/visual-graphs.md#keywords).

The inputs of a [shader subgraph](../../how-to/subgraphs-and-structures.md#shader-subgraphs) hold the same types. Each is a port on every node using the subgraph, and a setting of that node: the **Default** is what the setting starts at as the node is added, and the setting is read while nothing is wired to the port. Their **Settings** section has only the **Description**, which shows on the port.

## Input {#input}

Drag the input from the Inputs panel onto the graph to read it in another place. Each change is a step of undo. **Int**, **Mode**, **Min**, **Max** and **Default** show a reset arrow while changed.

| Row | What it does | Default and choices |
| --- | --- | --- |
| Name | The input's name, up to 64 characters: the setting's name in the material's Settings, or the port's name on every node using the subgraph. An input the subgraph's profile keeps is named by the profile, and cannot be renamed. | |
| Type | What the input holds. An input the subgraph's profile keeps is typed by the profile. | A material's: Boolean, Float, Vector 2, Vector 3, Vector 4, Matrix 2x2, Matrix 3x3, Matrix 4x4, Enum, Color, Texture, Spline, Text, SVG, Font, Gradient, Material, Subgraph, Model, Button. A subgraph's: Boolean, Float, Vector 2–4, the three matrices, Spline, Structure, Color, Text, SVG, Font, Gradient, Material, Subgraph, Model, Button. |
| Options | Shown for an Enum. Its choices, typed as one comma-separated list; the graph reads the index of the one chosen. | |
| Profile | Shown for a Material or Subgraph input. Which materials or subgraphs it takes: those of this profile, or of one under it. **Custom** shows a field under it for a profile of your own: drop one from the Explorer on it, or press its round button to pick one. | Simple PBR for a material, Subgraph for a subgraph · the built-in profiles, Custom |
| Fields | Shown for a Structure input. What the subgraph takes of the structure wired to its port, each field a name and a type, matched by its id, then by its name. **Add field** adds one; **Use the Model Bake maps** declares every map a Model Bake node bakes. See [Structures](../../how-to/subgraphs-and-structures.md#structures). | |
| Int | Shown for Float, the vectors and the matrices. Whole numbers only: turned on, the default is rounded at once. A Float in Int mode is an integer, on an integer port. | Off |
| Mode | Shown for Float and the vectors. **Regular** types the value; **Slider** drags it over a range, which also tells whoever sets the material what values the input is meant to take. | Regular · Regular, Slider |
| Min | Shown when Mode is Slider, set in under it. The slider's least value. Set at or past Max, it pushes Max along to keep the range open. | 0 · any number |
| Max | Shown when Mode is Slider, set in under it. The slider's greatest value. Set at or below Min, it pushes Min along. | 1 (10 in Int mode) · any number |
| Keyword | Shown for a Boolean or an Enum of a render effect or of a shader subgraph. The effect is built again for each choice, with only what that choice needs in it: wire the input to a **Keyword** node. See [Keywords](../shader-language/visual-graphs.md#keywords). A shader subgraph's keyword is set on each node using it (see [Loops and keywords](../../how-to/subgraphs-and-structures.md#shader-subgraph-loops)). | Off |
| Global | Shown while Keyword is on, set in under it, for a render effect only. The keyword is set once in the [render profile](./render-profile.md#keywords), for every effect and shader with a keyword of this name, and not where the effect is used. | Off |
| Default | The value the input holds, as its type edits it — a number for each component, a checkbox, a color, a texture, a curve, a text, a field for a material — used where nothing is connected to a subgraph's port, and what a material's **Default** preset sets it to. A Button has none, and a Structure's only says how many fields it reads from the structure wired in. Its reset puts back what a new input of its type starts with. | |

Choosing Slider widens the range to take in the value already set, so the value never moves. While the material is set to another value than the default, a line under the default says so: the views show what the material is set to, and choosing **Default** in its presets shows the default.

## Settings {#settings}

How the input shows to whoever sets the material in its Settings (see [Material](./material.md#settings)). Neither changes what the material looks like, so neither evaluates anything again; each change is a step of undo.

| Row | What it does | Default and choices |
| --- | --- | --- |
| Description | What the setting is for, up to 500 characters: shown when the pointer rests on its name in Settings, and on the port of every node using the subgraph. An input of a render effect built from nodes has none. | Empty |
| Shown When | Shows the setting in Settings — for an input of a render effect built from nodes, where the effect's settings are — only while another input of the graph — a Boolean or an Enum — is set a certain way: a wear amount only while Wear is on, a crack depth only for the looks that crack. The setting is set in a step under its input there, a step further for each input above that, and is hidden while the input that shows it is hidden. A [keyword](../shader-language/visual-graphs.md#keywords) with **Global** on is neither hidden nor shows another. | Always · Always, each Boolean and Enum input |
| Is | Shown for a Boolean in Shown When, set in under it. Whether the setting shows while the switch is on, or while it is off. | On · On, Off |
| *Each choice* | Shown for an Enum in Shown When, set in under it: one checkbox a choice. The setting shows while the input is set to any choice ticked; the last one ticked stays ticked. | The first choice |

A rule whose input is deleted, or changed to another type, decides nothing: the setting shows. Copied into another graph, an input shows always, as the input it followed may not be there.
