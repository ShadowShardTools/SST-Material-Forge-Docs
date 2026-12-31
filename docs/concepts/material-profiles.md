---
title: Material profiles
description: What a material's profile decides, the three built in, profiles of your own with a parent and outputs, and where each is explained in full.
sidebar_position: 8
---

A material's **profile** says what the material gives: the channels of its shading model, and any outputs of its own. It is the **Profile** setting on the material's **Output** node, and the Output's slots follow it — choose another and the slots change with it, in one step of undo. Everything a profile decides is explained step by step in [Building a material](../get-started/first-material.md); this page is the overview.

## The built-in profiles {#built-in-profiles}

| Profile | What the material is | Its channels |
| --- | --- | --- |
| **Simple PBR** | A lit surface, the usual set for games and real-time work | Base Color, Normal, Metallic, Roughness, Height, Ambient Occlusion, Emission and Emission Luminance |
| **Flat Color** | A plain unlit shader, drawn as it is with no lighting, reflections or relief | Base Color |
| **OpenPBR** | The OpenPBR Surface standard: a surface built in layers | Simple PBR's channels under OpenPBR's names, its own base and specular channels, and the channels of each layer switched on — **Coat**, **Fuzz**, **Thin Film**, **Transmission** and **Subsurface** |

A **Transparent** surface, or **Alpha Clipping**, adds an **Opacity** channel to any of them. Simple PBR and OpenPBR share their common channels, so a material switched between the two keeps its wires; switching to Flat Color drops the channels it has no use for, and disconnects what fed them.

The engine export presets read Simple PBR's channels, which OpenPBR shares, so either can be exported for an engine (see [Exporting for an engine](../how-to/export-for-an-engine.md)).

## Profiles of your own {#profiles-of-your-own}

A profile you make adds **outputs** to one above it, its **Parent** — a built-in profile or another of yours. Each output is a name and a type (Float, Vector 2, Vector 3 or Vector 4), and a profile has every output of the profiles above it: "Wet Terrain" under "Terrain" under Simple PBR has Simple PBR's channels, Terrain's outputs and its own.

- **Make one**: right-click **Material Profiles**, in the package's **Profiles** folder, and choose **New** › **Material profile**. Set its Parent and Outputs in Properties.
- **Use one**: choose **Custom** as a material's **Profile**, then drag the profile onto the field under it, or press the field's round button to pick one from the project or the asset library.
- **Change one**: an output added to the profile appears on every material of it; one taken away stays on those materials as their own.

An output is not shaded. It is baked and saved beside the material's channels, under its own name, for whatever reads it — a game's wetness or snow mask, say. A material can also add outputs of its own without a profile, with **Add output** on its Output node.

A material's profile goes with it into an exported package, and so do the profiles above it.

## Profiles of a material shader {#of-a-shader}

A profile under **Custom**, in place of Flat Color, Simple PBR or OpenPBR, is of a [material shader](../reference/shader-language/material-shaders.md) you choose on it: code that draws its materials, and that says which maps they have. The Output of a material of the profile then has an input for each of those maps and no other channel. It is how a drawn, layered or see-through look of your own is made, with as few or as many maps as it needs. See [Profile](../reference/properties/profile.md#shader).

## Where profiles matter {#where-profiles-matter}

- **Material inputs** take only materials of the profile they ask for, or of a profile under it (see [Material settings and presets](../how-to/material-settings-and-presets.md)).
- **Material wires** carry every channel of the material's profile, and **Material Extract** gives each as a port of its own (see [Materials on one wire](../how-to/subgraphs-and-structures.md#materials-on-one-wire)).
- **Subgraph profiles** do for subgraphs what material profiles do for materials, declaring inputs as well as outputs: an interface several subgraphs can share (see [Material settings and presets](../how-to/material-settings-and-presets.md)).
- **Render profiles** are something else: the look a 3D View's camera shows the scene through (see [Render profiles](./scenes/render-profiles.md)).
