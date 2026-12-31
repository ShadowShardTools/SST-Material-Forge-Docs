---
title: Profile
description: The Properties of a material profile or subgraph profile, its parent, inputs and outputs.
sidebar_position: 5
---

A profile of your own says what a material or subgraph of it has beyond its own: a material profile adds outputs to a material's Output, and a subgraph profile is an interface — the inputs a subgraph of it takes and the outputs it gives. Profiles live in a package's **Profiles** folder, under **Material Profiles** and **Subgraph Profiles**; pick one there and Properties shows it, with **Material Profile** or **Subgraph Profile** as its kind. Making and using profiles is explained in [Building a material](../../get-started/first-material.md) and [Material settings and presets](../../how-to/material-settings-and-presets.md). Every edit is a step of undo; a name typed is one step.

![Properties showing a subgraph profile: its name and Subgraph Profile at the head, then Profile, Inputs and Outputs](/img/guide/properties/profile.png)

The first section, **Profile**, names it and sets what it is under:

| Row | What it does | Choices |
| --- | --- | --- |
| Name | The profile's name, kept when you press <kbd>Enter</kbd> or leave the field. | |
| Parent | The profile it is under: a material or subgraph of this profile has everything the profiles above it give too. A material profile goes under Flat Color, Simple PBR, OpenPBR, **Custom** or another material profile of yours; a subgraph profile under Subgraph or another subgraph profile. Neither the profile itself nor one under it is offered. A parent no longer in the project shows as *Missing profile*. | the built-in profiles of its kind, then your own |
| Shader | Shown while Parent is **Custom**: the [material shader](../shader-language/material-shaders.md) that draws every material of the profile, and says which maps they have. Drop one on the field from the Explorer or the Asset Library, or pick one. See [Of a material shader](#shader). | the material shaders of the project, then those of your library and of the plugins you run |

## Of a material shader {#shader}

A material profile whose parent is **Custom** is of a material shader: written in code, it draws the materials itself. The profile then has an output for each map the shader declares, in its order, and none of the channels of the built-in profiles. Those outputs are the shader's to name and type, so here they can only be read; edit the shader's code, and they follow at once, as do the materials of the profile. Outputs of your own can be added after them, which the shader does not read.

Choose another shader, and an output of the same name stays what it was, with its wires. With no shader chosen, the profile has no outputs but its own and its materials draw nothing.

Profiles can be put under this one like any other: they have its shader and its outputs, and add their own.

## Inputs {#inputs}

A subgraph profile only: the inputs every subgraph of the profile takes, as ports of its node. Each is one row.

| Part | What it does |
| --- | --- |
| Name | The input's name, up to 64 characters. |
| Type | What it carries: Boolean, Float, Vector 2–4, Matrix 2x2, 3x3 and 4x4, Spline, Text, SVG, Font, Gradient, Material, Subgraph, Model, Button. |
| Remove (bin) | Removes the input. |
| New input type and **Add input** | Adds an input of the type chosen, Float to begin with; the type stays chosen for the next. |

With none of its own, the section says a subgraph of the profile takes what its parent asks for. Rest the pointer on the heading for what each profile above it asks.

## Outputs {#outputs}

The outputs a material or subgraph of the profile has, among its own: on a material's Output, named and typed by the profile and kept while it has them. Each is one row.

| Part | What it does |
| --- | --- |
| Name | The output's name, up to 32 characters. |
| Type | What it carries. A material profile's: Float, Vector 2, Vector 3, Vector 4. A subgraph profile's: Boolean, Float, Vector 2–4, Matrix 2x2, 3x3 and 4x4, Spline. |
| Remove (bin) | Removes the output. A material of the profile keeps it as an output of its own. |
| **Add output** | Adds an output, as a Float; change its type after. |

With none of its own, the section says a material or subgraph of the profile has what its parent gives. Rest the pointer on the heading for what each profile above gives: a built-in material profile its channels, a profile of yours its outputs.
