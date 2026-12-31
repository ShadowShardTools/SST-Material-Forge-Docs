---
title: Drag and drop
description: Everything the Explorer's rows can be dragged onto — the graph, the 3D View, fields in Properties, other rows — what each drop does, and what can be dropped onto the Explorer from the Asset Library and your system.
sidebar_position: 5
---

Most rows can be dragged. Within the Explorer a drag moves or files a row (see [Moving](./organising.md#moving)); out of it, a drag uses the thing where you let go. Where a drop is not taken the pointer says so, and nothing changes. Every drop that changes the project is one step of undo.

## Out of the Explorer {#out-of-the-explorer}

| Row dragged | Dropped on | What happens |
| --- | --- | --- |
| A texture | The graph | A Constant of type Texture reading it, where you let go |
| A material or subgraph | The graph | A node that runs that graph inside this one. A graph cannot be used inside itself, directly or through another: that drop is refused, saying so |
| A shader subgraph | The graph of a render effect built from nodes, or of another shader subgraph | A node of it (see [Shader subgraphs](../../../how-to/subgraphs-and-structures.md#shader-subgraphs)). A material's graph refuses it, and a render effect's refuses a material or its subgraph: *A node was not added* |
| A render effect built from nodes | A graph | Refused, saying it is no node: a render effect is added to a render profile |
| A custom node | The graph | That node |
| An imported model | The graph | Sets the model setting of the node you drop it on — on a Model Bake, the first still empty: its Low Poly, then its High Poly — or, dropped on empty graph, a Model Constant node holding it |
| An imported model | A 3D View | Adds it to the scene the view shows — with the cameras and lights its file brings, where its import settings say so — picks it and frames it |
| A material | A 3D View | Puts it on the model under the pointer: on the slot under it, or with <kbd>Shift</kbd> held on every slot of that mesh; let go beside every model, on the whole model picked last (see [3D View](../3d-view/index.md#drag-and-drop)) |
| A material | A model's row under **Objects** | Puts it on every mesh of the model, the slots' own materials taken off |
| A material | A mesh's row under its model | Puts it on every slot of that mesh |
| A material | A model's, mesh's or slot's material field in Properties — of a model, a mesh, an imported model's materials, a Model Bake | Sets the field; a graph that is not a material is refused, saying so |
| A material or subgraph | A material or subgraph input's field | Sets the field |
| A prefab | A 3D View | Places it in the scene the view shows, picks it and frames it |
| A prefab | A scene's **Objects**, a folder of it, or a group | Places it there |
| A profile | An Output's custom profile field, on the node or in Properties | Sets its profile |
| Any imported file | A field that takes its kind — an image field, a font field, a vector image's **Drawing**, a light's cookie (an image of Texture Type **Cookie**), a LUT, an IES profile, a model's file, a bake's Low Poly or High Poly | Sets the field; a file of another kind is refused, saying so |
| An image of Texture Type **Environment** | An environment's **Map** field | Lights the environment with it; an image of another type is refused, saying so |
| A scene | A 3D View | That view shows the scene |
| A render profile | A camera's **Render Profile** field | The camera is shown through it |
| An environment | A camera's **Environment** field | The camera is lit by it |
| A light group | A camera's **Light Group** field, there while its **Lights** is **Light Group** | The camera is lit by its lights alone |
| A light group | A light's **Light Group** field | Moves the light into that group |
| A material, subgraph, shader subgraph, profile, prefab, custom node, render effect built from nodes or imported file | A folder in the [Asset Library](../asset-library.md#drag-and-drop), or its empty space | Saved there, as **Save to Asset Library** in its [menu](./menus.md) saves it at the top |
| A model (under a scene) | An orbit point's **From Model** field, or a light's anchor model field | Sets the field |

Several rows picked are dragged together only within the Explorer: dropped anywhere else, only the row you pressed is used.

## Within the Explorer {#within-the-explorer}

A row dragged onto another lands above it, below it or inside it, by where over the row you let go: the top quarter, the bottom quarter, or the middle. A line above or below the row, or a frame around it, shows where before you let go. The rules for what may go where are in [Moving](./organising.md#moving); in short:

- In **Packages**, a row moves anywhere in its own kind's folder, in any package; a package moves among the packages.
- In **Scenes**, a camera, environment, model, probe volume or reflection probe is filed in a folder of its own heading, or onto the heading out of every folder; a folder moves the same way; a light moves into another light group or between two lights; all of these, and a group itself, go into a [group](../../../concepts/scenes/index.md#groups), or out of its own.
- A material dropped on a model's or mesh's row puts it on that model (above).

## Into the Explorer {#into-the-explorer}

| Dragged from | Dropped on | What happens |
| --- | --- | --- |
| An asset in the [Asset Library](../asset-library.md#drag-and-drop) | A row in Packages | It is copied into the project: a file into the folder you drop it on, where that is a folder of its kind, or else into its kind's folder of that package's Resources; a custom node into that package's Custom Nodes, a render effect into its Render Effects, a material shader into its Material Shaders, shared code into its Shared Code; a material, subgraph, shader subgraph, profile or prefab into that package, or the folder of its kind you drop it on, with all it uses; a package as a package of its own. What the project has already is not copied again, and a notice says so |
| Files from your system | A row in Packages | Each is imported as what its name says it is — an image as a texture, a `.glb` as a model, a `.ttf` as a font — into the folder you drop it on where that is a folder of its kind, or else into its kind's folder of the package you drop it in. It is kept in the project; in the desktop app, right-click it and choose **Link to file** to link it to its file on disk instead |

A frame around the row shows where it goes. Files of a kind the editor does not import — a package, a theme, anything else — are left out, and a notice names them: open a package with **Import package…** instead. Files and assets cannot be dropped in Scenes; drop a model file on the 3D View to import it and add it to the scene at once.

A file or asset dropped on a folder that is not of its kind, or on a package's own row, goes into its kind's folder of that package: an image dropped on **Fonts** goes into that package's **Textures**. Drop it on a folder of your own inside its kind's folder to file it there.
