---
title: Glossary
description: The words used across the app and this guide, each in a sentence or two, with where it is explained.
sidebar_position: 10
---

## A–C {#a-c}

- **Alpha Clipping** — A switch on a material's Output that cuts the surface away wherever its Opacity is below the **Clip Threshold**: leaves, grates, fabric edges. See [Building a material](../get-started/first-material.md).
- **Ambient Occlusion** — A map of how much of the surrounding light reaches each point, dark in creases and hollows. A channel of the Output, and a map a Model Bake can bake. See [The baked maps](../how-to/baking-from-models/maps.md#what-is-baked).
- **Asset library** — Packages, textures, environment maps, vector images, fonts, models, color LUTs, IES profiles, custom nodes and themes kept outside any project, to use in all of them: a folder of ordinary files on the desktop. See [The asset library](../how-to/asset-library.md).
- **Bake** — Two things: a **Model Bake** writes the detail of a high poly into maps of a low poly; **Bake current preset** and **Bake all presets** write a material's maps to image files. See [Baking maps from models](../how-to/baking-from-models/index.md) and [Saving, opening and exporting](../how-to/saving-and-exporting.md).
- **Bit depth** — How a node's output is held between nodes: inherited from its material, or 8-bit, 16-bit float or 32-bit float of its own. See [Resolution and GPU memory](../concepts/resolution-and-gpu-memory.md).
- **Block compression** — The BC1 to BC7 formats of DDS and KTX2 files, which a graphics card reads as they are. See [Saving, opening and exporting](../how-to/saving-and-exporting.md).
- **Cage** — A surface pushed out from the low poly that the bake's rays start from, so they find the high poly however far it stands off; it can be painted by hand. See [Rays and cages](../how-to/baking-from-models/rays-and-cages.md#a-painted-cage).
- **Camera** — How a scene is looked at: its picture's size, its renderer, its samples, its environment and lights, and its render profile. See [Cameras](../concepts/scenes/cameras.md).
- **Channel** — One of the maps a material gives — Base Color, Normal, Roughness and the rest — each a slot on its Output; or one of an image's red, green, blue and alpha. See [Building a material](../get-started/first-material.md).
- **Color data** — A map that is a color, held as sRGB and decoded to light for shading, such as Base Color and Emission. See [Color](../concepts/color.md#color-and-non-color-data).
- **Color LUT** — A color table from a grading tool, a `.cube` file, applied by a render profile after tone mapping. See [Color LUTs](../concepts/color.md#color-luts).
- **Constant** — A node that gives one value everywhere, of any type, from a boolean to a color, a gradient, a text, a font, a vector image or a model. See [Node categories](../concepts/node-categories.md).
- **Custom node** — A node you write in code, a `.sstmfmcn` file, which runs on the GPU like every other. See [Writing your own nodes](./shader-language.md).
- **Custom output** — An output a material declares on its Output node, baked and saved beside its channels but not shaded. See [Material profiles](../concepts/material-profiles.md#profiles-of-your-own).

## D–H {#d-h}

- **Denoise** — Cleaning a ray traced picture as it settles, so it looks clean long before its samples alone would make it. See [The interface](../get-started/the-interface.md#the-panels).
- **Displacement** — Moving a model's surface by its material's Height, set on each material slot. See [Meshes](../concepts/scenes/models.md#meshes).
- **Environment** — An environment map with its intensity and rotation, lighting a scene from all round and shown behind it. See [Environments](../concepts/scenes/environments-and-fog.md#environments).
- **EV100** — Exposure as a camera is set by hand, in stops: about 15 for a sunny day, 7 or 8 for a lit room. A render profile's exposure is set in it, or metered. See [Render profiles](../concepts/scenes/render-profiles.md).
- **Evaluation** — Running a graph's nodes on the GPU to make its maps; only what someone looks at is evaluated. See [Graphs and evaluation](../concepts/graphs-and-evaluation.md).
- **Explorer** — The panel listing the project's scenes and packages, with everything in them. See [The interface](../get-started/the-interface.md#the-panels).
- **Flat Color** — The built-in profile for a plain unlit material: its Base Color, drawn as it is. See [Material profiles](../concepts/material-profiles.md#built-in-profiles).
- **Fog** — An environment's air, a veil by distance or a medium dense low and thin high. See [Fog](../concepts/scenes/environments-and-fog.md#fog).
- **Forge** — The editor itself: where materials are built from nodes and used in scenes. See [Forge](../get-started/the-interface.md#forge).
- **Gizmos** — What the 3D View and Node View draw over their picture to work by — handles, axes, grid — never in a render. See [Gizmos](../concepts/scenes/shading-and-gizmos.md#gizmos).
- **Graph** — The nodes and wires a material or subgraph is built from, and the panel that shows them. See [Key ideas](../get-started/key-ideas.md#graphs-and-nodes).
- **Group** (of a scene) — Models, cameras, lights, probes and other groups that move, turn and scale as one. See [Groups](../concepts/scenes/index.md#groups).
- **Height** — A grayscale map of how high each point of the surface stands, which displaces a model and makes normals and masks. A channel of the Output.
- **High poly** — The detailed model whose detail a Model Bake writes into maps. See [Baking maps from models](../how-to/baking-from-models/index.md#the-models).

## I–M {#i-m}

- **Input** — A value the whole material or subgraph offers — a wear amount, a tint, a switch — read by as many nodes as you like and set in the material's Settings. See [Material settings and presets](../how-to/material-settings-and-presets.md).
- **Light group** — Some of a scene's lights, kept together. A camera is lit by every light of its scene, or by one group's alone. See [Lights](../concepts/scenes/lights.md).
- **Light probe** — Points through a scene's air, baked by the ray tracer, that light models in Raster with the light bounced around them. See [Light probes](../concepts/scenes/probes.md#light-probes).
- **Linked file** — An imported file the project reads from its place on disk rather than keeping inside it. See [Linked files](../how-to/images-and-resources.md#linked-files).
- **LOD** — Level of detail: a coarser shape of a model that Raster draws in its place as it grows small on screen. See [Levels of detail](../concepts/scenes/model-import-settings.md#levels-of-detail).
- **Low poly** — The light model a Model Bake lays its maps out on, by its texture coordinates. See [Baking maps from models](../how-to/baking-from-models/index.md#the-models).
- **Map** — An image a node outputs and a wire carries; a material's maps are what its Output's channels receive. See [Graphs and evaluation](../concepts/graphs-and-evaluation.md#inputs-settings-and-maps).
- **Compressed map** — A copy of a material's map the 3D View holds in a block format, about an eighth the memory of the map as made; the Node View, exports and renders never use one. A scene's **Compress maps** turns it on and off. See [Scene](./properties/scene.md#compress-maps).
- **Map limit** — The largest size the 3D Views showing a scene show a material's maps at, set for each scene; the material itself keeps its own resolution. See [Scene](./properties/scene.md#map-limit).
- **Material** — A graph that ends in an Output node and gives the maps of a surface. See [Key ideas](../get-started/key-ideas.md#the-output-node).
- **Material profile** — What a material gives: the channels of a built-in profile, and any outputs a profile of your own adds. See [Material profiles](../concepts/material-profiles.md).
- **Material slot** — The polygons of a model that share one material, by the material name its file gave them; a material dropped on a slot goes on them. See [Meshes](../concepts/scenes/models.md#meshes).
- **Mesh** — One object of a model's file, with its own transform and material slots. See [Meshes](../concepts/scenes/models.md#meshes).
- **Model** — A shape a scene shows its materials on: a primitive or an imported file. See [Models](../concepts/scenes/models.md#models).
- **Model Bake** — The node that bakes maps from models. See [Baking maps from models](../how-to/baking-from-models/index.md).

## N–P {#n-p}

- **Node** — One step of a graph: it makes an image, or changes the ones wired into it. See [Key ideas](../get-started/key-ideas.md#graphs-and-nodes).
- **Node View** — The panel that shows one node's output, alone or tiled, by channel. See [The interface](../get-started/the-interface.md#the-panels).
- **Non-color data** — A map of numbers, such as roughness, height or a normal map, used exactly as stored and never converted. See [Color](../concepts/color.md#color-and-non-color-data).
- **Normal map** — A map of which way the surface faces at each point, which shades detail the shape does not have. Written for OpenGL or DirectX. See [Normal maps](../how-to/export-for-an-engine.md#normal-maps).
- **OpenPBR** — The built-in profile for the OpenPBR Surface standard: a surface in layers, with coat, fuzz, thin film, transmission and subsurface. See [Material profiles](../concepts/material-profiles.md#built-in-profiles).
- **Output node** — The node every material ends in; its slots are the material's channels. See [Key ideas](../get-started/key-ideas.md#the-output-node).
- **Package** — A group of materials, subgraphs, profiles, custom nodes and resources, saved with the project or on its own as a `.sstmfpkg`. One material, subgraph or profile that uses nothing else is saved as a file of its own instead. See [Files](./files.md#own-files).
- **Padding** — How far a baked map is spread past the edges of its UV islands, so filtering does not pull in the background. See [Padding mode](../how-to/baking-from-models/bake-settings.md#padding-mode).
- **Pin** — Keeping a Node View or Properties on one node while you select others. See [Pinning](../get-started/the-interface.md#pinning).
- **Port** — Where a wire joins a node: outputs on the right, inputs on the left, colored by what they carry. See [Ports and values](../concepts/ports-and-values.md#port-colors).
- **Precision** — How a material holds its nodes' results: 16-bit float by default, 32-bit float or 8-bit. See [Resolution and GPU memory](../concepts/resolution-and-gpu-memory.md).
- **Preset** — A named set of a material's settings, such as "Worn" or "Wet", beside **Default**, every input at its default; also an **engine preset**, the files an export writes for one engine. See [Material settings and presets](../how-to/material-settings-and-presets.md) and [Engine presets](../how-to/export-for-an-engine.md#engine-presets).
- **Project** — The whole workspace in one `.sstmfproj` file: packages, scenes and render profiles. See [Files](./files.md#own-files).

## R–S {#r-s}

- **Raster** — The renderer that draws the 3D View at once, as a game engine does. See [The interface](../get-started/the-interface.md#the-panels).
- **Ray Traced** — The renderer that follows light as it bounces, settling over a few seconds. See [The interface](../get-started/the-interface.md#the-panels).
- **Reflection probe** — A volume placed by hand that captures the scene round it, so glossy surfaces in Raster reflect the room rather than the sky. See [Reflection probes](../concepts/scenes/probes.md#reflection-probes).
- **Refining** — Rendering a large material at full size a tile at a time once edits settle. See [Graphs and evaluation](../concepts/graphs-and-evaluation.md#large-images-in-tiles).
- **Render Image** — Rendering a camera's picture to a file, at its size and with its render samples.
- **Render profile** — The look a camera shows the scene through: exposure, white balance, grading, tone mapping and effects. See [Render profiles](../concepts/scenes/render-profiles.md).
- **Resolution** — The size a material or node is evaluated at, 64 to 8192. See [Resolution and GPU memory](../concepts/resolution-and-gpu-memory.md).
- **Safe start** — Starting with the editor's own look for one session, whatever theme is chosen. See [Theme the app](../how-to/theme-the-app.md#safe-start).
- **Sampling** — What a node finds past the edge of an image it reads: the image repeated, or a border. See [Working in coordinates](../concepts/node-families/coordinates-and-sampling.md).
- **Scene** — Models, environments, lights and cameras under a name, saved with the project. See [Scenes](../concepts/scenes/index.md).
- **Setting** — A value of one node, set in its Properties; a plug beside it shows a port to set it from a wire. See [Driving settings with images](../how-to/driving-settings-with-images.md).
- **Shared code** — Functions and values that custom nodes, render effects and material shaders use by `#include`, kept in one place. See [Sharing code](./shader-language/sharing-code.md).
- **Shader language** — The language custom nodes (`.sstmfmcn` files), render effects (`.sstmfre`) and material shaders (`.sstmfsl`) are written in, and the code they share (`.sstmfsc`), close to HLSL. See [Writing your own nodes](./shader-language.md#the-language).
- **Shader subgraph** — A piece of render effects built from nodes, used in them as one node. Never used in a material. See [Shader subgraphs](../how-to/subgraphs-and-structures.md#shader-subgraphs).
- **Visual render effect** — A render effect built from nodes instead of written in code. See [Building effects from nodes](./shader-language/visual-graphs.md).
- **Simple PBR** — The built-in profile for a lit surface with the usual channels. See [Material profiles](../concepts/material-profiles.md#built-in-profiles).
- **Structure** — Several images on one deep cyan wire, each a named **field**, such as a Model Bake's maps. See [Structures](../how-to/subgraphs-and-structures.md#structures).
- **Subgraph** — A piece of a material's graph used as one node in other graphs. See [Subgraphs](../how-to/subgraphs-and-structures.md#subgraphs).
- **Subgraph profile** — An interface of inputs and outputs that several subgraphs share. See [Material settings and presets](../how-to/material-settings-and-presets.md).

## T–W {#t-w}

- **Teleport** — A pair of nodes that carries a wire across a graph without drawing it. See [Organising a graph](../how-to/organising-a-graph.md).
- **Tessellation** — Subdividing a model's triangles so its material's height has detail to move. See [Building a material](../get-started/first-material.md).
- **Texture set** — The maps a Model Bake makes for one material slot of the low poly, or for the whole model. See [Texture sets](../how-to/baking-from-models/parts-and-uvs.md#texture-sets).
- **Texture Type** — What an imported image is for: **Texture**, sampled by the graph; **Environment**, an environment map that lights a scene; or **Cookie**, a picture a light shines through. Set in the image's Properties. See [Texture Type](../how-to/images-and-resources.md#texture-type).
- **Theme** — How the editor looks: colors, style, icons, fonts and a stylesheet; shared as a `.sstmftheme` theme pack. See [Theme the app](../how-to/theme-the-app.md).
- **Tiles** — Parts of a large image rendered one at a time, so a material or a bake fits in GPU memory. See [Graphs and evaluation](../concepts/graphs-and-evaluation.md#large-images-in-tiles).
- **Tiling** — A texture repeating without a seam; also how many times a material repeats across a model's slot. See [Making a texture tile](../how-to/make-a-texture-tile.md).
- **Tone mapping** — Bringing light brighter than a screen can show into its range, the last step of a render profile before its LUT. See [Color](../concepts/color.md#light-in-the-3d-view).
- **UDIM** — A way of numbering the squares of texture coordinates: 1001 the 0–1 square, 1002 the one to its right, 1011 the one above it. The Cage Brush names its pages by it and `sstmf info` lists them; a bake wraps every square into one. See [UV tiles](../how-to/baking-from-models/parts-and-uvs.md#uv-tiles).
- **Uniform** — A node output that is one value everywhere, held as that value rather than an image. See [Graphs and evaluation](../concepts/graphs-and-evaluation.md#what-is-kept).
- **UV set** — One of up to eight sets of texture coordinates a model carries; a material says which it is laid by. See [UV set](../how-to/baking-from-models/parts-and-uvs.md#uv-set).
- **Wire** — A connection from an output port to an input port, colored like the ports. See [Ports and values](../concepts/ports-and-values.md#port-colors).
