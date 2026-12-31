---
title: Explorer
description: The Explorer panel at a glance — what a project holds, its Scenes and Packages sections, what a click on each row shows elsewhere, the marks rows carry, and where to find every menu, gesture and key.
sidebar_position: 1
---

The **Explorer** lists everything the project holds, as a tree. Its **Scenes** section is what the 3D View shows: each scene's cameras, environments, models, lights and probes, and the project's render profiles. Its **Packages** section is what you make and bring in: materials, subgraphs, profiles, custom nodes and imported files. Click a row and Properties shows its settings; right-click it for what can be made or done there; drag it onto the graph, the 3D View or a field to use it.

There is one Explorer. It starts at the left of the editor; **Window → Explorer** brings it back if it was closed, and its tab can be moved, floated or moved to a window of its own like any panel's (see [Arranging the workspace](../../../get-started/the-interface.md#arranging-the-workspace)).

![The Explorer with a project open: the Scenes section above, the scene opened to its Cameras, Environments, Objects, Lights, Light Probes and Reflection Probes headings and Render Profiles after it; the Packages section below, the package opened to its folders](/img/guide/explorer/explorer-overview.png)

The rest of this part of the guide covers each part in detail:

| Page | What it covers |
| --- | --- |
| [Rows and icons](./rows.md) | Every kind of row, its icon, what it stands for, and what clicking it shows |
| [Right-click menus](./menus.md) | Every entry of every row's menu, and of the section headings |
| [Organising a project](./organising.md) | Packages, folders, moving, renaming, duplicating, deleting, and picking several rows |
| [Drag and drop](./drag-and-drop.md) | What can be dragged within the Explorer, out of it and into it, and what each drop does |
| [Keyboard and mouse](./keyboard-and-mouse.md) | Every key and gesture the tree answers |
| [Troubleshooting](./troubleshooting.md) | Problems by what you see, and what to do about each |

## What is in a project {#what-is-in-a-project}

A project file holds both sections. Each kind of thing is explained in its own part of the guide; the Explorer is where you find, make and arrange them.

| Section | Holds | Read about it in |
| --- | --- | --- |
| **Scenes** | The scenes, each with its **Cameras**, **Environments**, **Objects** (its models), **Lights** (in light groups), **Light Probes** and **Reflection Probes**; then the project's **Render Profiles** | [Scenes](../../../concepts/scenes/index.md), [Models](../../../concepts/scenes/models.md), [Cameras](../../../concepts/scenes/cameras.md), [Lights](../../../concepts/scenes/lights.md), [Environments and fog](../../../concepts/scenes/environments-and-fog.md), [Probes](../../../concepts/scenes/probes.md), [Render profiles](../../../concepts/scenes/render-profiles.md) |
| **Packages** | The packages, each with its own **Materials**, **Subgraphs**, **Shader Subgraphs**, **Profiles**, **Custom Nodes**, **Render Effects**, **Material Shaders**, **Shared Code**, **Prefabs** and **Resources** folders — each listed once it holds something | [Materials, subgraphs and packages](../../../get-started/key-ideas.md#materials-and-subgraphs), [Images and resources](../../../how-to/images-and-resources.md), [Writing your own nodes](../../shader-language.md) |

A new project has one scene, **Default Scene**, and one package, **New Package**, holding one material, **New Material**, to build in. A project may hold any number of each, and a package is the unit that travels between projects: **Export package…** writes one as a file of its own, and **Import package…** adds one to this project.

## The panel {#header-and-sections}

| Control | What it does |
| --- | --- |
| **Delete** (bin, on the panel's tab) | Deletes what is picked in the Explorer — or every row picked, when several are (see [Picking several rows](./organising.md#picking-several-rows)). Greyed out for what cannot be deleted: a package's own folders, a scene's last camera or environment, the project's last scene, a focus or orbit point, the Light Probes and Reflection Probes headings, or nothing picked |
| **Scenes** heading | Click it to fold the section to its heading, or open it again. Right-click it for **New scene** |
| **+** on the Scenes heading | **New scene**: a scene holding what the 3D View shows now, shown in it at once and named there and then — type its name and press <kbd>Enter</kbd> |
| **Packages** heading | Click it to fold or open the section. Right-click it for **New package** and **Import package…** |
| **New package** button on the Packages heading | Adds an empty package, **New Package**, with all its own folders, none of them listed until something is made or imported into it |
| **Create package** | Shown in place of the list while the project has no package: makes one |

With both sections open, a divider between them shares the panel's height: drag it, or focus it and press the arrow keys. A section folded gives all the room to the other. Which sections are folded, and where the divider is, are remembered for the next time the editor opens.

## Picking a row, and what it shows elsewhere {#picking}

One thing is picked at a time across the Explorer and the 3D View: picking a row lets go of whatever was picked before, in either. A plain click picks a row; <kbd>Enter</kbd> or <kbd>Space</kbd> does the same from the keyboard.

| You pick | Properties shows | And elsewhere |
| --- | --- | --- |
| A material or subgraph | Its resolution, precision, presets and settings ([Material](../../properties/material.md)) | It opens in the graph panel you are working in |
| A render effect built from nodes, or a shader subgraph | How many nodes it has, what is wrong with it, and its code ([Visual effects](../../properties/visual.md)) | It opens in the graph panel you are working in |
| A material profile or subgraph profile | Its parent and what it adds ([Profile](../../properties/profile.md)) | — |
| An imported model (in Resources) | How its file is read ([Model import](../../properties/model-import.md)) | — |
| Any other imported file | What it is and where it came from ([Imported file](../../properties/file.md)) | — |
| A custom node | Nothing of its own | A Code panel opened from **Window → Code** shows its source; **Edit source** opens one of its own ([Code](../code.md)) |
| A scene, a folder under it, or its Cameras, Environments, Objects or Lights heading | [Scene](../../properties/scene.md): its name, and how the 3D Views draw it — its map limit, its atlases, occlusion culling | The 3D Views go on showing what they show: double-click a scene, or choose **Open**, to show it |
| A camera, its Focus Point or Orbit Point | [Camera](../../properties/camera.md), [Focus point](../../properties/focus-point.md), [Orbit point](../../properties/orbit-point.md) | The views go on as they were: right-click the camera and choose **Look through**, or choose it at the foot of a 3D View |
| An environment | [Environment](../../properties/environment.md) | — |
| A model | [Model](../../properties/model.md) | Its handles in a 3D View showing its scene |
| A mesh, under its model | [Mesh](../../properties/mesh.md) | Its handles in a 3D View showing its scene |
| A light or a light group | [Light](../../properties/light.md), [Light group](../../properties/light-group.md) | A light's handles in a 3D View showing its scene |
| The Light Probes heading, or a probe volume | [Light probes](../../properties/light-probes.md), [Probe volume](../../properties/probe-volume.md) | — |
| The Reflection Probes heading, or a reflection probe | [Reflection probes](../../properties/reflection-probes.md), [Reflection probe](../../properties/reflection-probe.md) | — |
| A render profile | [Render profile](../../properties/render-profile.md) | — |

It works the other way too: a model, light or camera picked in the 3D View is shown picked in the Explorer — in a heading or folder that is open; a folded one is not opened for it. Picking never changes what a model wears: only dropping a material on it does (see [Drag and drop](./drag-and-drop.md#out-of-the-explorer)).

## Marks on rows {#marks}

| Mark | Where | Means |
| --- | --- | --- |
| Name in the accent color, bold | A material, a subgraph, a render effect built from nodes or a shader subgraph | The graph open in the graph panel you are working in |
| Name in the accent color, bold | A scene | An open 3D View shows it |
| Name in the accent color, bold | A camera | An open 3D View looks through it |
| Row highlighted | Any row | Picked; several rows highlighted are [picked together](./organising.md#picking-several-rows) |
| A small link mark beside the icon | An imported file | Linked to its file on disk, read again when that file changes (desktop app) |
| The link mark in the warning color | An imported file | Linked, and its file is missing: it is kept as it was last read. Point at the mark for the path it is looked for at |

Linked files are explained in [Linked files](../../../how-to/images-and-resources.md#linked-files); what to do about a missing one is in [Troubleshooting](./troubleshooting.md#missing-file).

## Common tasks {#common-tasks}

| To | Do this |
| --- | --- |
| Make a material | Right-click the package, **Materials** or any material → **New** › **Material**: it opens in the graph |
| Make a variant of a material | Right-click the material → **Create variant**: the same graph with settings of its own (see [Variants](../../../how-to/material-settings-and-presets.md#variants)) |
| Import textures and other files | Right-click the package, **Resources** or one of its folders → **Import files…**, or drop the files from your system onto the Explorer: each is filed in its kind's folder |
| Make an image an environment map or a cookie | Click it and set **Texture Type** in its Properties to **Environment** or **Cookie** (see [Texture Type](../../../how-to/images-and-resources.md#texture-type)) |
| Hand one material, subgraph or profile to someone | Right-click it → **Export material…**, **Export subgraph…** or **Export profile…**: a file of its own, or a package where it uses anything else (see [One thing in a file of its own](../../files.md#one-thing)) |
| Put a material on a model | Drag the material onto the model in the 3D View, or onto the model's row under **Objects** |
| Use a texture, subgraph or custom node in a graph | Drag its row onto the graph |
| Show another scene | Double-click it, or drag it onto a 3D View |
| Add a light | Right-click the scene → **New light** → the kind |
| Tidy a busy scene | Right-click its **Objects** heading → **New folder**, then drag models onto the folder |
| Delete several things at once | <kbd>Ctrl</kbd>-click or <kbd>Shift</kbd>-click them, then press <kbd>Delete</kbd> |
| Take something back | **Edit → Undo** (<kbd>Ctrl</kbd>+<kbd>Z</kbd>): every change made in the Explorer is a step of undo |
