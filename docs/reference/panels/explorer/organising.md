---
title: Organising a project
description: Keeping a project in order in the Explorer — packages and their folders, folders under a scene's headings, moving, renaming, duplicating and deleting, and picking several rows to act on together.
sidebar_position: 4
---

The Explorer is where a project is kept in order. Everything here is a step of undo (<kbd>Ctrl</kbd>+<kbd>Z</kbd>), and several rows acted on together are one step.

## Packages {#packages}

A project holds any number of packages. Keep things that belong together — a set of materials, the subgraphs and textures they use — in one package, and it can be exported as a file of its own (**Export package…**), saved to the [Asset Library](../asset-library.md) whole, and added to another project (**Import package…**). One material, subgraph or profile travels alone too, as a [file of its own](../../files.md#one-thing). A package can be renamed, moved above or below another package by dragging, and deleted with everything in it.

Every package has its own folders, made with it and given back to a package read from a file that lacks them: **Materials**, **Subgraphs**, **Shader Subgraphs**, **Profiles** (holding **Material Profiles** and **Subgraph Profiles**), **Custom Nodes**, **Render Effects**, **Material Shaders**, **Shared Code**, **Prefabs** and **Resources** (holding **Textures**, **Models**, **Fonts**, **Vector Images**, **Color LUTs** and **IES Profiles**). They cannot be renamed, moved or deleted, and each holds only its own kind: a material lives in Materials, an image in Textures. Profiles and Resources hold only their folders.

A thing can be moved anywhere within its own kind's folder, of this package or another: drag a material from one package's Materials into another's. It can never go into another kind's folder, nor loose in a package.

## Folders {#folders}

Folders of your own keep long lists short. There are two kinds, and they behave differently on purpose:

| | In a package | Under a scene |
| --- | --- | --- |
| Made by | Right-click a package's folder, or a row in it → **New** › **Folder** | Right-click **Cameras**, **Environments**, **Objects**, **Light Probes** or **Reflection Probes**, or a folder under one → **New folder** |
| Made in | Any folder of a package but Profiles and Resources themselves — inside **Material Profiles** or **Textures**, say | Those five headings; not **Lights**, whose light groups do that work, nor **Render Profiles** |
| Holds | Things of the kind of the folder it was made in, and folders | Things of its heading, and folders |
| Order | Yours: drag a row above or below another | The heading's own, the order things were made; folders come first |
| Deleting it | Deletes what it holds, too | Deletes only the folder: what it held moves up into the folder it was in, or the heading |
| Saved to the Asset Library | Yes, as a package with everything it uses | No |
| Changes what is shown | No | No |

Both nest as deep as you like, and a new one is named at once. Scene folders are explained with scenes in [Folders](../../../concepts/scenes/index.md#folders); a duplicated scene keeps its folders, and **Reset** clears them.

![A scene's Objects heading holding a folder of the user's, with a model filed in it and another left under the heading](/img/guide/explorer/explorer-scene-folders.png)

## Moving {#moving}

Drag a row onto another to move it. Where it lands depends on where over the row you let go: on its top quarter, above it; on its bottom quarter, below it; on its middle, into it, when it is a folder that can take what you drag. A line above or below the row, or a frame around it, shows where it would land before you let go; where neither shows, it cannot go there. With a row focused, <kbd>Alt</kbd>+<kbd>Up</kbd> and <kbd>Alt</kbd>+<kbd>Down</kbd> move it past the row above or below it among its neighbours: in Packages any row that can be dragged, in Scenes a light (the other things under a scene keep their heading's order).

| You drag | It can go |
| --- | --- |
| A package | Above or below another package |
| A material, subgraph, shader subgraph, profile, custom node, prefab or imported file | Anywhere in its own kind's folder — beside a row there, or into a folder of yours in it — in any package |
| A material with [variants](../../../how-to/material-settings-and-presets.md#variants) | As any material, and its variants go with it. A variant stays with the material it is made from |
| A folder of your own in a package | Within the folder of the package it was made in, or the same folder of another package; never into itself |
| A camera, environment, model, probe volume or reflection probe | Onto a folder of its own heading to file it there; beside a row, into that row's folder; onto its heading, out of every folder. Only within its own scene |
| A scene folder | Into another folder of its heading, or onto the heading; never into itself |
| A model, camera, environment, light, probe volume, reflection probe or group | Onto a group of its scene, to be in it; beside a row in a group, into that group; beside a row in none, or onto its own heading, out of its group. It stays where it stands. A group never goes into itself |
| A light | Onto a light group of its scene, to the end of it; between two lights, to that place — in that group or another |

What cannot be moved this way: scenes, the headings, a package's own folders, light groups, meshes, focus and orbit points, and render profiles. Moving never changes what a 3D View shows.

A light can also be moved with **Move to** in its menu, or from its Properties; a filed thing, with **Move to folder** in its menu.

## Renaming {#renaming}

Double-click a row, press <kbd>F2</kbd>, or choose **Rename**, and type. <kbd>Enter</kbd> keeps the new name, and so does clicking elsewhere; <kbd>Esc</kbd> puts the old one back. A name is trimmed of spaces at its ends, and an empty name is ignored. Names need not be unique — two materials may share one — but a thing made new is numbered after any of its neighbours with the same name (**New Material 2**). A scene opens on a double-click instead of renaming: rename a scene with <kbd>F2</kbd> or **Rename**.

What cannot be renamed: a package's own folders, the scene headings and Render Profiles, meshes (their names are their file's), and focus and orbit points.

## Duplicating {#duplicating}

**Duplicate** in a row's menu copies it beside itself: a scene (with its folders), a camera, an environment, a model, a light group (with its lights), a group (with all it holds), a light, a probe volume, a reflection probe, a render profile, or a material or subgraph profile. The copy is picked and named at once, but for a scene, which is shown in the 3D View instead. Materials, subgraphs, custom nodes and imported files are not duplicated in the Explorer.

## Deleting {#deleting}

Pick a row and press <kbd>Delete</kbd>, click the **Delete** bin on the Explorer's tab, or choose **Delete** from its menu. Nothing asks first: **Edit → Undo** brings it back, with everything that went with it.

| Deleted | Goes with it | Kept |
| --- | --- | --- |
| A package, or a folder of your own in one | Everything in it | — |
| A material, subgraph, profile, custom node or imported file | Itself | A material's variants, which become materials of their own |
| A shader subgraph | Itself | The nodes that used it, each a **Missing Shader Subgraph** that gives 0 until the deletion is undone |
| A prefab | Itself | Those placed in scenes stay as they are, and can be unpacked |
| A scene | Everything in it; a 3D View showing it shows its neighbour | The project's last scene cannot be deleted |
| A camera or environment | Itself | A scene's last camera and last environment cannot be deleted |
| A light group | Its lights; a camera lit by it alone is lit by every light of the scene | — |
| A group | All it holds. **Ungroup** takes it apart instead | — |
| A scene folder | Only the folder | What it held, moved up a level |

A package's own folders, the scene headings, meshes, and focus and orbit points cannot be deleted.

## Picking several rows {#picking-several-rows}

Several rows of one section — Scenes or Packages — can be picked at once and acted on together:

| To | Do this |
| --- | --- |
| Add a row to the rows picked, or take it out | <kbd>Ctrl</kbd>-click it |
| Pick every row from the one last clicked to this one | <kbd>Shift</kbd>-click it |
| Do the same from the keyboard | <kbd>Shift</kbd>+<kbd>Up</kbd> / <kbd>Shift</kbd>+<kbd>Down</kbd> |
| Pick every row shown (not those in folded rows) | <kbd>Ctrl</kbd>+<kbd>A</kbd>, with a row focused |
| Go back to one row | Click a row without <kbd>Ctrl</kbd> or <kbd>Shift</kbd> |

Properties shows the row clicked last. The rows picked then act together:

- **Deleting** — <kbd>Delete</kbd>, the **Delete** bin, or **Delete *N* items** in the right-click menu deletes every one that can be deleted, as one step of undo. A row inside a picked folder goes with its folder; one that cannot be deleted, such as a scene's last camera, stays. Of three cameras of a scene with no other, two go and the last stays.
- **Dragging** — dragging one of them drags them all, as one step of undo, keeping their order, but only to where every one of them can go. Dragging a row that is not picked drags it alone and leaves the others picked.
- **Dragging out of the Explorer** — onto the graph, the 3D View or a field, only the row you pressed is dropped.

<kbd>Ctrl</kbd>-clicking the only row picked leaves it picked: something always is. Picking anything else — a row without <kbd>Ctrl</kbd> or <kbd>Shift</kbd>, a camera or model in the 3D View, a row of the other section — lets the rows go.
