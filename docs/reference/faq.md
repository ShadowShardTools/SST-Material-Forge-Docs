---
title: Frequently asked questions
description: Short answers to the questions new users ask most, each with where to read more.
sidebar_position: 9
---

## Getting started {#getting-started}

### What does SST Material Forge need to run? {#what-does-it-need}

A Windows or Linux computer with a graphics card that offers WebGPU — Direct3D 12 on Windows, Vulkan on Linux — and up-to-date drivers. Almost every card from the last ten years will do. See [Requirements](../get-started/requirements.md).

### Why does it say it needs WebGPU? {#needs-webgpu}

No graphics card the editor can use was found, most often because of an out-of-date graphics driver; virtual machines and remote-desktop sessions often offer none either. The screen says what it found and what to try. See [Troubleshooting](./troubleshooting.md#when-something-goes-wrong).

### Will a new year's version replace the one I have? {#new-year-version}

No. Each year is an application of its own, installed beside the one before, and the two can run at once. The first time a new year starts it takes your settings, shortcuts and themes from the newest year before it. See [Requirements](../get-started/requirements.md).

### Where do I begin? {#where-to-begin}

[Building a material](../get-started/first-material.md) adds and connects your first nodes, and the tutorial [A tiling brick material](../tutorials/tiling-material.md) builds a whole material from nothing. [Key ideas](../get-started/key-ideas.md) gives the ideas everything else rests on.

## Building materials {#building-materials}

### Why is my node's thumbnail black or white? {#black-thumbnail}

A node carries values, not just colors, and a thumbnail shows only 0 to 1: a value below 0 looks black and one above 1 white, while staying exact for the nodes that read it. An input with nothing wired to it is often black too. A node that could not be evaluated shows a red badge instead; select it and Properties says why. See [Ports and values](../concepts/ports-and-values.md#values-and-range).

### Why does my texture show a seam when it repeats? {#seam}

Something in the graph does not tile: an imported image whose edges do not meet, a node whose **Sampling** is not **Repeat**, or a transform by something other than whole repeats. Turn on **Tile 3×3** in the Node View to find it. See [Making a texture tile](../how-to/make-a-texture-tile.md).

### What is the difference between a setting and an input? {#setting-or-input}

A setting belongs to one node. An input belongs to the whole material: one value — a wear amount, a tint — that any number of nodes read, and that whoever uses the material changes in its Settings without opening the graph. See [Inputs, settings and maps](../concepts/graphs-and-evaluation.md#inputs-settings-and-maps).

### How do I make a setting vary across the texture? {#vary-a-setting}

Click the plug beside it in Properties, and wire an image into the port that appears. See [Driving settings with images](../how-to/driving-settings-with-images.md).

### How do I use the same part of a graph in several materials? {#reuse-part-of-a-graph}

Make it a subgraph, and use it as a node in each material; editing it updates them all. A whole material can be used inside another the same way. See [Subgraphs](../how-to/subgraphs-and-structures.md#subgraphs).

### My EXR normal or roughness map looks washed out. Why? {#exr-washed-out}

A float image is converted from linear light to sRGB unless you say it is not a color. Pick the image, and in its Properties set its **Color Space** to **sRGB** — used as stored — for normal, roughness, height and other maps of numbers, and press **Apply**; or set its **Texture Type** to **Normal map** or **Grayscale**. See [Color](../concepts/color.md#images-coming-in).

### Why does my height map show steps? {#height-steps}

A long chain of math on a height map can band in 16-bit float, the default precision. Set the material's **Precision** to **32-bit float**, or a node's own **Bit Depth**, and export height as 16-bit PNG, 16-bit TIFF or EXR rather than 8-bit. See [Resolution and GPU memory](../concepts/resolution-and-gpu-memory.md).

### Can I write a node of my own? {#own-node}

Yes, in a short language close to HLSL; it runs on the GPU like every built-in node. See [Writing your own nodes](./shader-language.md).

## Speed and memory {#speed-and-memory}

### A large graph feels slow. What can I do? {#slow-graph}

Lower the material's **Resolution** while you work and raise it at the end; exports bake at their own size whatever it is. Turn on the **GPU cost heatmap** in the graph's header to see which nodes take the time. A heavy node — a wide blur — can be given a smaller **Resolution** of its own. See [Graphs and evaluation](../concepts/graphs-and-evaluation.md) and [Resolution and GPU memory](../concepts/resolution-and-gpu-memory.md).

### Why does my 8192 material show at 2048 first? {#shows-at-2048}

A material too large to evaluate whole is shown at 2048 while you edit it, then refined at full size, a tile at a time, once your edits settle — the status bar says **Refining**. See [Large images in tiles](../concepts/graphs-and-evaluation.md#large-images-in-tiles).

### It says "Not enough GPU memory". Is my work lost? {#not-enough-memory}

No. The material is shown at a lower resolution for now, its own resolution is kept, and exports still use it. Closing other materials, other GPU-heavy applications, or raising **GPU memory for node outputs** in **Settings → Editor** gives it room again. See [Resolution and GPU memory](../concepts/resolution-and-gpu-memory.md).

## Scenes and the 3D View {#scenes-and-the-3d-view}

### I opened another material, but the model still wears the old one. Why? {#model-keeps-material}

On purpose: opening or picking a material never changes what a model wears, so a finished floor can stay in view while you edit something else. Drag a material from the Explorer onto the model, or onto its slot, to put it on. See [Scenes](../concepts/scenes/index.md).

### How do I look at my material on my own model? {#own-model}

Import the model into a package's Resources with **Import files…**, or drop the file on the 3D View, then drag the material onto it. See [Images and resources](../how-to/images-and-resources.md#environment-maps-and-fonts) and [Models](../concepts/scenes/models.md#models).

### Why does the 3D View look different from my exported maps? {#view-differs-from-maps}

The 3D View shows a material lit, through its camera's render profile — exposure, grading and tone mapping — none of which goes into exported maps. It may also show the maps smaller than they are, up to its scene's **Map limit**. See [Color](../concepts/color.md#light-in-the-3d-view) and [Scene](./properties/scene.md#map-limit).

## Exporting {#exporting}

### How do I export for Unreal, Unity or Godot? {#export-for-engine}

Click the material in the Explorer, press **Bake current preset…** under its presets in Properties, and pick the engine under **Engine**: the files it reads are written already packed. See [Exporting for an engine](../how-to/export-for-an-engine.md).

### My normal map looks inside out in the engine. Why? {#inverted-normals}

The engine reads the other normal map convention. Bake again with **Normal map** set to **DirectX (-Y)** for Unreal Engine, or **OpenGL (+Y)** for Unity, Godot and glTF. See [Normal maps](../how-to/export-for-an-engine.md#normal-maps).

### Why is the red channel of my ORM all white? {#white-orm}

Nothing is connected to the material's Ambient Occlusion, so it is written at its default value, white: no occlusion. Wire an occlusion map to the Output to fill it. See [The engine presets](../how-to/export-for-an-engine.md#engine-presets).

### Can I export without opening the editor? {#export-without-editor}

Yes: `sstmf export` writes the same maps from a terminal or a script, and job files run several commands in one go. See [Command line](./command-line.md).

## Files and safety {#files-and-safety}

### The editor crashed. Is my work lost? {#crash}

Probably not. A copy of unsaved work is kept every minute, and offered back the next time the editor starts: choose **Restore**. See [Recovering work](../how-to/recover-work.md).

### Can an older version open my project? {#older-version}

Not one saved in a newer file format: it says which release saved the file. One in the same format opens, and any node a newer release added is kept as it was saved, though it cannot be evaluated (see [Nodes made by a newer version](./troubleshooting.md#nodes-made-by-a-newer-version)). When a newer release first saves over an older file, though, the original is kept beside it as `Name (format N)`, for the older version to open. See [Files](./files.md#versions).

### Why is my project file so large? {#large-project}

A project keeps every imported file whole, and also every material's maps as last evaluated and its models converted for drawing, so it opens at once. Turn off **Save evaluated materials in projects** in **Settings → Editor** for a smaller file that evaluates its materials as it opens, or link large files to their place on disk instead of keeping them inside. See [Saving, opening and exporting](../how-to/saving-and-exporting.md) and [Linked files](../how-to/images-and-resources.md#linked-files).

### How do I move a project to another computer? {#move-project}

Copy the project file: its images, models and fonts are inside it. A file linked to its place on disk is not; `sstmf pack` makes a copy with every linked file taken inside. See [Files](./files.md).

## Customizing and help {#customizing-and-help}

### A theme hid the menus. How do I get them back? {#theme-hid-menus}

Hold <kbd>Shift</kbd> while the editor starts, or start it with `--safe-mode`, for the editor's own look; then <kbd>Ctrl</kbd>+<kbd>,</kbd> opens Settings, where the theme can be changed. See [Theme the app](../how-to/theme-the-app.md#safe-start).

### Does the app send anything about me? {#privacy}

No. It has no analytics, usage statistics, crash reporting or account, and makes no connection to any server of ours. See [Privacy](./troubleshooting.md#privacy).

### How do I report a problem? {#report-a-problem}

**Help → Report a problem…** gathers the details; paste them into an issue with what you were doing. **Help → About SST Material Forge** says which version you are on. See [Reporting a problem](../how-to/report-a-problem.md) and [Troubleshooting](./troubleshooting.md).
