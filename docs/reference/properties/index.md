---
title: Properties
description: What the Properties panel shows for each thing you pick, a page for each with every row, and common tasks and troubleshooting across them.
sidebar_position: 1
---

**Properties** shows the settings of whatever you picked last: a node in the graph, a material in the Explorer, a model in the 3D View, a light, a camera. Each kind of thing has an editor of its own, and each has a page in this part of the reference listing every section and every row it shows — what the row does, its default, its range or choices, and when it is shown. How the panel itself works — its head, sections and rows, typing and dragging numbers, resets, indented rows, undo, help and pinning — is on the [Properties panel](../panels/properties.md) page.

## What is shown {#what-is-shown}

Properties shows one thing at a time: the one picked last, wherever it was picked. A click in the graph shows that node again, even after a light or a model was picked in the meantime.

| You pick | Properties shows | Page |
| --- | --- | --- |
| A node in the graph | Its settings, by section | [Node](./node.md) |
| A node made by a newer version, which this one does not know | What it is and what is kept of it | [Node made by a newer version](./newer-node.md) |
| A row of the Inputs panel, or an Input node that reads one | The input: its name, type and default | [Graph input](./graph-input.md) |
| A material or subgraph in the Explorer, or nothing in the graph | Its resolution and precision, and for the one open, its presets and settings | [Material](./material.md) |
| A render effect built from nodes or a shader subgraph, or nothing in its graph | How many nodes it has, what is wrong with it, and its code | [Visual effects](./visual.md) |
| A material profile or subgraph profile in the Explorer | Its parent and what it adds | [Profile](./profile.md) |
| A prefab in the Explorer | What it holds and how often it is placed | [Prefab](./prefab.md) |
| An imported model in the Explorer's Resources | How its file is read: the import settings | [Model import](./model-import.md) |
| Any other imported file: an image (a texture, an environment map or a cookie), a vector image, a font, a color LUT, an IES profile | What the file is and where it came from | [Imported file](./file.md) |
| A scene in the Explorer, or its Cameras, Environments, Objects or Lights heading | Its name, and how the 3D Views draw it: map limit, atlases, occlusion culling | [Scene](./scene.md) |
| A model of a scene, in the Explorer or the 3D View | Where it stands and what it shows | [Model](./model.md) |
| A mesh of a model, under it in the Explorer or by a double-click in the 3D View | Its own place, light layers and material slots | [Mesh](./mesh.md) |
| A camera | Its transform, rendering and background | [Camera](./camera.md) |
| A camera's focus point, under the camera in the Explorer | Where the camera focuses | [Focus point](./focus-point.md) |
| An orbit camera's orbit point, under the camera in the Explorer | The point it turns about, and the angle dials | [Orbit point](./orbit-point.md) |
| The **Render Profiles** heading under Scenes | Every look, with the cameras shown through each | [Render profiles](./render-profiles.md) |
| A render profile under Scenes | The look the view is shown through | [Render profile](./render-profile.md) |
| An environment of a scene | Its map, intensity and fog | [Environment](./environment.md) |
| A group of a scene | Where it stands, its turn and its scale, which move all it holds | [Group](./group.md) |
| A prefab placed in a scene, or a thing in it | As a group or that thing, and what is different from the prefab | [Prefab](./prefab.md#placed) |
| A light | Its transform, emission, shape and shadows | [Light](./light.md) |
| A light group | The cameras it alone lights, its lights and the scene's light layers | [Light group](./light-group.md) |
| A scene's light probes | How the probes are placed and baked | [Light probes](./light-probes.md) |
| A probe volume | Its box and its own spacing | [Probe volume](./probe-volume.md) |
| A scene's reflection probes | What every reflection probe of the scene shares | [Reflection probes](./reflection-probes.md) |
| One reflection probe | Its box, shape and capture | [Reflection probe](./reflection-probe.md) |

With nothing picked in the graph, Properties shows the material or subgraph open in it.

## Reading these pages {#reading-these-pages}

Each page follows the editor from top to bottom. A heading on the page is a section of the editor, by the title the editor gives it, and the **?** at a section's heading in the app opens that part of the page; rows shown above the first section heading are on the page before its first heading. Every row has an entry:

- **Setting** or **Row** — the name as the panel shows it. Rows of the same name under different settings (a light's **Shape**, its **Quality** rows) are each listed where they appear.
- **What it does** — what it changes, in which renderer where only one uses it (*Raster only*), and when to change it.
- **Default** — what a reset puts back; with the range or the choices after it where the page gives them in one column (*Default · range*).
- ***Shown when…*** — the setting the row depends on. Such a row is set in under that setting in the panel (see [Rows set in under another](../panels/properties.md#indented-rows)).

Distances in scenes are in the scene's units, where a unit is 10 cm; angles are in degrees.

## Editors {#editors}

Graph and resources:

- [Node](./node.md) — a node's settings, its map ports, a graph's outputs, teleports and the Model Bake node.
- [Node made by a newer version](./newer-node.md) — a node this version does not know, kept as it was saved.
- [Graph input](./graph-input.md) — an input of a material or subgraph, of a render effect built from nodes or of a shader subgraph.
- [Material](./material.md) — a material or subgraph: resolution, precision, presets and settings.
- [Visual effects](./visual.md) — a render effect built from nodes, or a shader subgraph: its graph and its code.
- [Profile](./profile.md) — a material profile or subgraph profile.
- [Prefab](./prefab.md) — a set of things placed in scenes any number of times.
- [Model import](./model-import.md) — an imported model's import settings.
- [Imported file](./file.md) — an image (texture, environment map or cookie), vector image, font, color LUT or IES profile.

Scenes:

- [Scene](./scene.md) — a scene's name, and how the 3D Views draw it: its map limit, its atlases and occlusion culling.
- [Model](./model.md) and [Mesh](./mesh.md)
- [Camera](./camera.md), [Focus point](./focus-point.md) and [Orbit point](./orbit-point.md)
- [Render profiles](./render-profiles.md) and [Render profile](./render-profile.md)
- [Environment](./environment.md)
- [Group](./group.md)
- [Light](./light.md) and [Light group](./light-group.md)
- [Light probes](./light-probes.md) and [Probe volume](./probe-volume.md)
- [Reflection probes](./reflection-probes.md) and [Reflection probe](./reflection-probe.md)

## Common tasks {#common-tasks}

| To… | Do this |
| --- | --- |
| Find out what a setting does | Rest the pointer on its name. For more, press <kbd>F1</kbd> over it, or the **?** at its section's heading. |
| Put a setting back | Press the reset arrow beside its name. To start a render profile again from a look, choose one in its **Start From**. |
| Keep a node's settings in reach while working elsewhere | Pin Properties to it with the pin on its tab; open another with **Window → New Properties** to follow your picks (see [Pinning](../panels/properties.md#pinning)). |
| Make one heavy material lighter to work on | Pick it in the Explorer and lower its **Resolution** or **Precision** (see [Material](./material.md)). |
| Drive a node setting with an image | Press the plug at the end of its row and wire a map into the input it shows (see [Map ports](./node.md#map-ports)). |
| Light a model from a chosen side and keep it lit as it moves | Pick the light, switch **Anchored** on under **Anchor**, drop the model on **Model**, and pick a preset or drag **Orbit** and **Elevation** (see [Anchor](./light.md#anchor)). |
| Make a fill light that gives no highlight | Set the light's **Specular** to 0% under [Emission](./light.md#emission). |
| Light only some models | Name the scene's light layers in a [light group](./light-group.md#light-layers), put each mesh on its layers ([Mesh](./mesh.md)), and tick the layers in the light's **Light Layers**. |
| Render with a see-through background | Set the camera's **Background** to **Color** and lower the color's opacity; save as PNG, TGA, TIFF, WebP, JPEG XL or OpenEXR (see [Light and background](./camera.md#light-and-background)). |
| Ray trace a camera's picture | Set its **Renderer** to **Ray Traced** under [Rendering](./camera.md#rendering), and its **Render Samples** for Render image. |
| Focus on one point of the model | In the camera's render profile, switch [Depth of field](./render-profile.md#depth-of-field) on with **Focus** set to **Focus Point**, then place the camera's [focus point](./focus-point.md). |
| Tile a material more on one mesh | Pick the mesh and raise its **Tiling** under [Material slots](./mesh.md#material). |
| Stand a model up that was imported on its side | Pick the imported model in Resources, set **Up Axis** to **Z up**, and press **Apply** (see [Scale](./model-import.md#scale)). |
| Fix an imported model's size | Set its **Units** and **Scale Factor** and press **Apply**; to scale one placement only, use the scene model's **Scale** ([Model](./model.md#transform)). |
| Bake a scene's probes now | Click the scene's **Light Probes** or **Reflection Probes** heading in the Explorer and press **Bake now** ([Light probes](./light-probes.md), [Reflection probes](./reflection-probes.md)). |

## Troubleshooting {#troubleshooting}

| What you see | Why, and what to do |
| --- | --- |
| A surface shadows itself in stripes | The light's shadow test is too close to the surface: raise its **Depth Bias** or **Normal Bias** under [Shadows](./light.md#shadows). A shadow that comes away from what casts it wants them lower. |
| Shadows end a short way from the camera | Directional shadows reach as far as the render profile's **Distance** under [Realtime lighting](./render-profile.md#realtime-lighting), or the camera's own **Shadow Distance**; a light's own **Fade Distance** may stop them sooner. |
| The picture is too dark or too bright | Check the render profile's [Exposure](./render-profile.md#exposure) — Automatic meters within its limits, Manual uses its EV100 — and the environment's **Exposure** or **Lux** ([Environment](./environment.md)). **Compensation** brightens or darkens either mode. |
| An effect changes nothing | It may be for one renderer only: Realtime lighting and Anti-aliasing are Raster only, Ray traced lighting Ray Traced only. The page marks each such setting. |
| Glossy surfaces indoors reflect the sky | Place a [reflection probe](./reflection-probe.md) about the room, bake it, and keep **Reflection Probes** on in the render profile. |
| Light probes make no difference | Their **Baking** is Off, they are not baked yet, or the render profile's **Light Probes** is off; they light the Raster view only. |
| Fog shows no shafts of light | Shafts need fog **Mode** Height, **Color** Environment and **Volumetric** on ([Fog](./environment.md#fog)), with **Shadows** on in the render profile. |
| A light does not light some models | The models are on none of the light's **Light Layers** (see [Mesh](./mesh.md) and [Light](./light.md)). |
| An imported model looks faceted or has seams | Try **Normals** set to **Calculate** with a **Smoothing Angle**, and **Weld Vertices** on, then **Apply** ([Geometry](./model-import.md#geometry)). |
| A node setting cannot be changed | A map or input is wired into it: its row says *Set by the wired map* (see [Map ports](./node.md#map-ports)). |
| More on the panel itself | See [Troubleshooting](../panels/properties.md#troubleshooting) on the Properties panel page. |
