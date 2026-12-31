---
title: Release notes
description: What SST Material Forge 2027.0.0b contains, feature by feature.
sidebar_position: 11
---

## SST Material Forge 2027.0.0b {#2027-0-0b}

The first release of SST Material Forge 2027. A version is written as the year, two numbers, and a letter for its channel: **b** for a beta, **r** for a release. **Help → About SST Material Forge** shows the one you have (see [Which version am I on?](./troubleshooting.md#which-version-am-i-on)). Projects are saved in file format 1 (see [Files](./files.md#versions)).

### Materials and nodes {#materials-and-nodes}

- **A node graph evaluated on the GPU.** Every node runs on your graphics card, so a change shows as you make it, and only what you are looking at is evaluated (see [Graphs and evaluation](../concepts/graphs-and-evaluation.md)).
- **Seventeen node categories**, in the order a graph is built: 2D Noise, Patterns, 2D Splines, Gradients, Values, Adjustments, Effects, Transform, Composite, Masks, 2D SDF, Surface, Channels, Math, Conditional, Routing and Material — every noise and pattern tileable (see [Node categories](../concepts/node-categories.md)).
- **Three material profiles** — Simple PBR, Flat Color and OpenPBR with its Coat, Fuzz, Thin Film, Transmission and Subsurface layers — and profiles of your own that add outputs (see [Material profiles](../concepts/material-profiles.md)).
- **Transparent and clipped surfaces**, double-sided or not, **tessellation** on the CPU or the GPU, and up to eight **UV sets** a model (see [Building a material](../get-started/first-material.md)).
- **Inputs and presets**: settings a material offers, from numbers and colors to textures, fonts, gradients, models, whole materials and subgraphs, and named sets of their values (see [Material settings and presets](../how-to/material-settings-and-presets.md)).
- **Subgraphs, structures and materials on one wire**, so one material can be built on another, and blended with another whole (see [Subgraphs, structures and materials on one wire](../how-to/subgraphs-and-structures.md)).
- **Settings driven by images**, pixel by pixel (see [Driving settings with images](../how-to/driving-settings-with-images.md)).
- **Splines, text and drawings**: curves to draw, fill, scatter along and loft; type in imported fonts; SVG drawings at any size (see [2D Splines](../concepts/node-families/splines.md) and [Text and drawings](../concepts/node-families/text-and-drawings.md)).
- **Custom nodes** written in a language close to HLSL, edited in the Code panel and kept in the asset library (see [Writing your own nodes](./shader-language.md)).
- **Up to 8192 × 8192** a material, each at its own resolution and precision, large ones refined in tiles, within a fixed amount of GPU memory however many nodes a graph has (see [Resolution and GPU memory](../concepts/resolution-and-gpu-memory.md)).
- **Organising a graph**: groups, comments, reroutes, teleports, a mini map, wire styles and a GPU cost heatmap (see [Organising a graph](../how-to/organising-a-graph.md)).

### Scenes and rendering {#scenes-and-rendering}

- **Scenes** of models, environments, lights and cameras, each 3D View showing a scene of its own, kept in order with folders, and with groups of things that move together (see [Scenes](../concepts/scenes/index.md)). A 3D View has a camera of its own to look about with, and looks through any of the scene's, locked to it to place it (see [Cameras](../concepts/scenes/cameras.md)).
- **Imported models** — glTF, OBJ, FBX and STL, up to 10 million triangles each — with their meshes, material slots, import settings and levels of detail (see [Models and meshes](../concepts/scenes/models.md) and [Model import settings](../concepts/scenes/model-import-settings.md)).
- **Raster and Ray Traced** renderers, the ray tracer with adaptive sampling and denoising (see [The interface](../get-started/the-interface.md#the-panels)).
- **Lights in physical units**, with IES profiles, cookies and light groups, and **environments** with fog (see [Lights](../concepts/scenes/lights.md) and [Environments and fog](../concepts/scenes/environments-and-fog.md)).
- **Light probes and reflection probes** for bounced light and reflections in Raster (see [Light and reflection probes](../concepts/scenes/probes.md)).
- **Render profiles**: exposure in EV100, metered or set by hand; white balance and grading; a choice of tone mappers, and color LUTs; bloom, lens effects and depth of field; screen-space occlusion, reflections, global illumination, subsurface scattering and shadows; anti-aliasing (see [Render profiles](../concepts/scenes/render-profiles.md)).
- **Render Image** to any format a map can be written in, as shown or raw (see [Cameras](../concepts/scenes/cameras.md)).
- **Shading modes** — Wireframe, Solid wireframe, Solid, Rendered and Debug — and gizmos to move, turn and scale what is picked (see [Shading and gizmos](../concepts/scenes/shading-and-gizmos.md)).
- **HDR output** on HDR displays (see [Display](./settings/display.md)).
- **Render effects built from nodes**, with shader subgraphs for the parts several effects share (see [Building effects from nodes](./shader-language/visual-graphs.md) and [Shader subgraphs](../how-to/subgraphs-and-structures.md#shader-subgraphs)).

### Baking {#baking}

- **Model Bake**: maps from a high poly onto a low poly — normal, ambient occlusion, bent normal, thickness, curvature, height, position, ID, bevel and more — with painted cages, a texture set per material slot, the high poly's own materials carried over, and checks of what went wrong where (see [Baking maps from models](../how-to/baking-from-models/index.md)).
- **Exporting maps** at 64 to 8192 pixels, as PNG, TGA, TIFF, JPEG, WebP, JPEG XL, OpenEXR, Radiance HDR, and block-compressed DDS and KTX2 with every mip map; every preset of a material in one go; bakes too large for the card cut into tiles (see [Saving, opening and exporting](../how-to/saving-and-exporting.md)).
- **Engine presets** for Unreal Engine, Unity URP and HDRP, Godot 4 and glTF, with channels packed and the normal map convention each engine reads (see [Exporting for an engine](../how-to/export-for-an-engine.md)).

### Pipeline and command line {#pipeline-and-command-line}

- **The command line**, `sstmf`: export, render, bake, check, upgrade, pack, edit, compare and more, from scripts and build machines, with job files and exit codes (see [Command line](./command-line.md)).
- **The Console**: what the editor says as you work, and an input line that runs the same commands on the open project (see [Console](./console.md)).
- **Studio pipeline**: render nodes, studio licences, shared config, runs driven from data, a studio's own export presets, quality checks, reviews, a server that stays warm, and a Python client (see [Studio pipeline](./studio-pipeline.md)).
- **Projects and packages** that carry their files inside them, or link them on disk, and open at once with their materials and models as last saved (see [Saving, opening and exporting](../how-to/saving-and-exporting.md) and [Files](./files.md)).
- **One thing in a file of its own**: a material, a subgraph, a profile, a render effect built from nodes or a shader subgraph that uses nothing else is saved and exported as a single file, and as a package once it does. Double-clicked, such a file opens in a new project (see [Files](./files.md#one-thing)).
- **Recovery** of unsaved work after a crash, and discarded work kept for a week (see [Recovering work](../how-to/recover-work.md)).

### Customization {#customization}

- **Themes**: colors, style, icons, fonts and a stylesheet of your own, shared as theme packs, with a safe start when a theme goes wrong (see [Theme the app](../how-to/theme-the-app.md)).
- **Shortcuts** you can rebind, the 3D View's apart from the editor's (see [Shortcuts](./settings/shortcuts.md)).
- **A workspace of panels** to arrange, pin, maximize and move into windows of their own (see [The interface](../get-started/the-interface.md#arranging-the-workspace)).
- **The asset library**, kept outside any project, in a folder you choose (see [The asset library](../how-to/asset-library.md)).

### Help and documentation {#help-and-documentation}

- **This guide**, in a window of its own and online, with a reference page for every node — its ports, and every setting with its default and range. It comes with the editor, its search too, and needs no connection.
- **Help where you are**: a question mark by every title in Properties, Settings and the dialogs shows its help in a popup, from words that come with the editor, no connection needed; tooltips say what a setting, choice or port does, with its default and range; and <kbd>F1</kbd> shows help about what the pointer is over.
- **Help → Report a problem…** gathers what a bug report needs, and nothing leaves your computer unless you copy it (see [Troubleshooting](./troubleshooting.md)).
