---
title: Material
description: A material's or subgraph's Properties, its width, height and precision, shader, presets and settings.
sidebar_position: 4
---

Click a material or subgraph in the Explorer — even the one open — and Properties shows it; it shows the one open in the graph too while no node is picked. Pick a node and Properties shows the node again. A subgraph's Properties are a material's, with **Subgraph** in place of **Material**. How a material's inputs become its settings, and what presets are for, is explained in [Material settings and presets](../../how-to/material-settings-and-presets.md).

![Properties showing a material: its name and Material at the head, then Nodes, Width, Height and Precision, the Presets and the Settings](/img/guide/properties/material.png)

The first section, **Material** (**Subgraph** for a subgraph), says how the material is worked on, and its Seed:

| Row | What it does | Default and choices |
| --- | --- | --- |
| Variant Of | A [variant](../../how-to/material-settings-and-presets.md#variants)'s alone: the material it is made from. Press the name to open that material. | |
| Nodes | How many nodes its graph has. Only shows a value. | |
| Width | How many texels across the material is evaluated at while it is edited and shown, its own: each material keeps one. Exports and bakes choose a size of their own. Sizes larger than your graphics card makes images of are not offered. Its reset goes back to 256. | 256 · 64 to 8192 |
| Height | How many texels down, beside its Width. The two may differ, each a power of two, in any ratio: see [Materials that are not square](../../concepts/resolution-and-gpu-memory.md#not-square). Its reset goes back to 256. | 256 · 64 to 8192 |
| Precision | The format the material's node outputs are held in while it is edited and shown, its own. 32-bit matches what 16-bit and float exports bake at, for twice the GPU memory; 8-bit holds half, handing on 256 steps of 0–1. Its reset goes back to 16-bit float. | 16-bit float · 8-bit, 16-bit float, 32-bit float |
| Seed | A material's alone, not a subgraph's: varies the whole material at once. Every node's Seed that is not exposed is mixed with it, and so are the subgraphs the material uses; 0 leaves each node as its own seed makes it. The die beside it picks another at random. The same setting as the Output's Seed (see [One seed for the whole material](../../concepts/graphs-and-evaluation.md#material-seed)). Its reset goes back to 0. | 0 · 0 to 1000 |

A variant says **Variant** at its head, and has the size, precision and seed of the material it is made from until you set them here: Width and Height are set together, and the reset of each gives it back to that material.

Each is a step of undo. What they cost, and what the editor does when a material needs more GPU memory than it has, is in [Resolution and GPU memory](../../concepts/resolution-and-gpu-memory.md).

## Shader {#shader}

How the material takes the lights of the scene. Shown for a material, also in its Output node's Properties; not for a subgraph, nor a material of the Flat Color shading model, which takes no light, nor a variant, which has the shader of the material it is made from.

| Row | What it does | Default and choices |
| --- | --- | --- |
| Shader | **Standard** lights the material as its shading model does. The others are the [material shaders](../shader-language/material-shaders.md) in the project's **Material Shaders** folders, then those of your library and of the plugins you run, each copied into the project when chosen. One may also [change the material's maps](../shader-language/material-shaders.md#surface) where it is shown, or have [maps of its own](../shader-language/material-shaders.md#channels), which the Output node then has inputs for. The light of the environment falls on it as on Standard, unless the shader has an [`[Ambient]` function](../shader-language/material-shaders.md#ambient). | Standard |
| *Its settings* | What the shader's code declares. Shown while one is chosen. | As its code says |

A shader whose code has errors lights the material as it last did. Where its file is no longer in the project, or never compiled, a note says so and the material is lit as Standard. Each change is a step of undo.

## Presets {#presets}

Shown for the material or subgraph open in the graph: named sets of its settings, chosen from a list.

| Control | What it does |
| --- | --- |
| Preset | The preset the material is set to. **Default** is always there: the material as it was built, every input at the default it was given — or, for a variant, with nothing set in it: every input as the material it is made from has it. A star after the name — *Worn\** — means the settings have changed since the preset was chosen. |
| Update (tick) | Updates the preset chosen with the current settings, taking the star away. Not for Default. |
| Rename | Renames the preset chosen: type the name and press <kbd>Enter</kbd> or leave the field, or press <kbd>Esc</kbd> to keep the old one. Not for Default. |
| Delete (bin) | Deletes the preset chosen. Not for Default. |
| **Save current settings as a preset** | Saves the settings as they are as a new preset, named *Preset 1*, *Preset 2*… and ready to rename. |
| **Bake current preset…** | Bakes the material's maps as it is set now, after asking how. |
| **Bake all presets (N)…** | Bakes the same maps once for every preset, Default included. |

Changing a setting does not change a preset until you update it, and editing the graph never changes a preset. Baking is explained in [Saving, opening and exporting](../../how-to/saving-and-exporting.md).

## Settings {#settings}

Shown for the material or subgraph open in the graph: each of its inputs, as the control someone using the material changes without opening its nodes — a number for each component, a slider for an input set to Slider, a checkbox, a list of choices, a color picker, a list of imported images, drawings or fonts, a curve, a gradient, a field to drop a material, subgraph or model on, or a button. The 3D View and Node View follow each change as it is made.

| Part | What it does |
| --- | --- |
| Group heading | The inputs are in the groups they have in the Inputs panel, each marked by its color down the left; inputs in no group come first, under no heading, and a group with no inputs is not shown. Click a group's heading to fold it; a folded group shows how many settings it holds. A group folded in the Inputs panel is folded here too. Folding is not a step of undo. |
| Input row | The input's name and its control. A change sets the material, never the input's default. Rest the pointer on the name for the input's description, where its author wrote one. An input shown only while another is set a certain way — its **Shown When** (see [Graph input](./graph-input.md#settings)) — comes and goes as that input is changed, set in a step under it. |
| Reset arrow | Shown while the material is set away from the input's default: puts the setting back to the default, as one step of undo. In a variant it is shown on every setting the variant has of its own, and gives it back to the material the variant is made from. |
| Button | A Button input is one button the width of the panel: press it to start what the nodes wired to it do. |

A material with no inputs says so: add inputs in the Inputs panel, down the left of the graph, and they show here. An input's own name, type and default are set in its own Properties (see [Graph input](./graph-input.md)).
