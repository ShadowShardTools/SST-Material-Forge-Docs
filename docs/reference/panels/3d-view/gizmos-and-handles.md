---
title: Picking, gizmos and handles
description: Picking models, lights and cameras in the 3D View, the Gizmos menu and what each overlay draws, and the move, rotate and scale handles — dragged or nudged from the keyboard.
sidebar_position: 4
---

**Gizmos** are what the 3D View draws over its picture to work by — the grid, the axes, outlines, the icons of lights and cameras, the handles on what is picked — never in it: a render, a capture or a project's thumbnail shows none of them. Each 3D View has its own gizmo toggles and its own tool, kept with the layout.

## Picking {#picking}

| In the view | What it picks |
| --- | --- |
| Click a model | The whole model: outlined, with handles, its settings in Properties |
| Click something in a [group](../../../concepts/scenes/index.md#groups) | The outermost group it is in, all its models outlined; click it again for the thing itself |
| Double-click a model | The mesh of it under the pointer, with handles of its own |
| Click a light's icon | The light, its shape handles shown on it |
| Click a camera's icon | That camera; the one the view looks through, or stands at, is not drawn |
| Click empty space | Lets go of what is picked |
| <kbd>Esc</kbd> | Lets go of what is picked (first it cancels a keyboard nudge under way) |

A click is a short press of the left button let go where it began; a drag never picks. Picking in the view is picking in the Explorer: the row is picked there too, and the other way round. Probe volumes, reflection probes, a camera's orbit point and its focus point are picked from their rows in the Explorer; once picked, their handles are worked in the view.

With something picked, <kbd>F</kbd> frames it, <kbd>Delete</kbd> deletes it and <kbd>Ctrl</kbd>+<kbd>D</kbd> duplicates it where it stands, the copy picked, ready to drag away — each one step of undo. A mesh picked stands for its model here: <kbd>Delete</kbd> deletes the whole model. A scene's last camera cannot be deleted.

## The Gizmos menu {#the-gizmos-menu}

The **Gizmos** button on the view's bar has two halves. Its left half, *Show gizmos*, shows or hides them all at once — dark teal while they are shown, grey while hidden; hidden, none of them is drawn and each keeps its setting for when they are shown again. The handles on what is picked stay either way: they are the tool's. The right half, the arrow, opens a toggle for each.

![The Gizmos menu open over the 3D View: a toggle for each overlay, with Range under Cameras](/img/guide/3d-view/gizmo-menu.png)

| Toggle | What it draws | To begin with |
| --- | --- | --- |
| **Axes** | X, Y and Z in the view's corner, turning with it: press one to look from it (see [Views along the axes](./navigation.md#views-along-the-axes)) | On |
| **Grid** | The ground at height 0 (see [The grid](#the-grid)) | On |
| **Selection outline** | The picked model's silhouette | On |
| **Selection wireframe** | The picked model's edges facing the view; <kbd>Shift</kbd>+<kbd>W</kbd> shows or hides it | Off |
| **Cameras** | The scene's cameras: where each stands, and its view drawn out as far as **Range** says, with a mark over its top. Click one to pick it | On |
| **Range** | Under Cameras: how far each camera's view is drawn out from it, in the scene's units, 0.1 to 50 | 1.5 |
| **Lights** | The lights the camera is lit by, all of the scene's or one light group's: an icon where each stands, a directional light's way, a spot's cone, pyramid or box drawn out to its range, an area light's face or tube with a line out to its range. Click one to pick it | On |
| **Light probes** | The scene's probe volumes, a box each in its mode's color; while the **Light Probes** heading or a volume is picked, its baked probes as dots in their light — a probe inside a model, which is not used, as a red cross | On |
| **Probe points** | Under Light probes: the probes' dots at any time, not only while they are picked | Off |
| **Reflection probes** | The scene's reflection probes, each its box, sphere, rectangle or outline, turned as it is, with a small ball where its picture is taken from | On |
| **Plugin drawings** | The lines, words and handles your plugins draw over the scene (see [Write a plugin](../../../how-to/write-a-plugin.md#drawings)). A press on one of their handles drags it, and <kbd>Ctrl</kbd> snaps it to tenths | On |

A view opened next starts with the toggles of the view last worked in; one opened again with the layout keeps its own. Their colors come from the theme (see [Appearance](../../settings/appearance.md#3d-view-gizmos)).

## Overlays {#overlays}

### The grid {#the-grid}

The **Grid** is the ground at height 0: lines a centimetre, ten centimetres, a metre and so on apart, the finer giving way to the coarser as you zoom out with no jump, fading off into the distance and where you look along the ground, half as strong seen from below. The X axis runs along it in red and the Z axis in blue. It is hidden behind the models, in the Raster and the Ray Traced view alike — Ray Traced hides it behind its models' displaced surface, drawn again only as the camera or the scene changes.

![The grid under a model, its finer lines fading into the coarser ones, the X axis in red and the Z axis in blue](/img/guide/3d-view/grid.png)

### Outline and wireframe {#outline-and-wireframe}

**Selection outline** draws the picked model's silhouette, so it stands out against what is around it. **Selection wireframe** draws its edges facing the view over any shading — the edges of the picked model alone, where the **Wireframe** shading draws every model's (see [Shading](./shading.md)).

## Move, rotate and scale {#move-rotate-and-scale}

**Move**, **Rotate** and **Scale**, beside the Gizmos button — <kbd>W</kbd>, <kbd>E</kbd> and <kbd>R</kbd> — choose the handles drawn on what is picked. They stay the same size on screen however far off it is, and a press on one never turns the view.

![Move: an arrow along each axis and a square across each pair, on the picked model](/img/guide/3d-view/handles-move.png)

![Rotate: a ring about each axis](/img/guide/3d-view/handles-rotate.png)

![Scale: a line ending in a square along each of the model's own axes, and a square at its middle](/img/guide/3d-view/handles-scale.png)

| Tool | Handles | Drag | <kbd>Ctrl</kbd> snaps to |
| --- | --- | --- | --- |
| **Move** | An arrow along each of the scene's axes, a square across each pair | An arrow moves along its axis; a square moves across its plane | Tenths of a unit (a centimetre) |
| **Rotate** | A ring about each of the scene's axes | Turns it about that axis, as far as the pointer goes round the ring | 15° |
| **Scale** | A line ending in a square along each of the model's own axes, turned with it, and a square at its middle | A line's square out or in scales along that axis alone — one handle length further out makes it twice as large; the middle square, dragged right or up, scales along all three at once | Tenths of the scale |

<kbd>Ctrl</kbd> may be pressed or let go during the drag. What each kind of pick has:

| Picked | Move | Rotate | Scale |
| --- | --- | --- | --- |
| A model | Yes | Yes | Yes |
| A mesh of a model (double-click) | Yes, from its own middle; kept as its place within the model | Yes | Yes, along its own axes |
| A group | Yes, all it holds carried with it | Yes, about its own place | Yes, the same along every axis, whichever is dragged |
| A light | Yes; an anchored light moves about its point | Yes; an anchored light swings about its point | — |
| Another camera | Yes | Yes | — |
| An orbit point | Yes, its camera carried with it | Yes, its camera turned about it, level | — |
| A probe volume | Yes, with **Light probes** shown | — (it stays lined up with the scene's axes) | — |
| A reflection probe | Yes, with **Reflection probes** shown | Yes | Its own shape handles instead (see [Reflection probes](#reflection-probe-handles)) |

The camera the view looks through has no handles: turn the view with **Lock camera to view** on instead. For its orbit point, a drag lands as you let go, as the view would otherwise move under the pointer.

### From the keyboard {#keyboard-handles}

While the 3D View is the panel you are working in and something with handles is picked:

| Key | Chooses |
| --- | --- |
| <kbd>X</kbd>, <kbd>Y</kbd>, <kbd>Z</kbd> | The handle of the tool in use along or about that axis |
| <kbd>Shift</kbd>+<kbd>X</kbd>, <kbd>Shift</kbd>+<kbd>Y</kbd>, <kbd>Shift</kbd>+<kbd>Z</kbd> | Move: the square across the other two axes; Rotate: the ring about that axis |
| <kbd>A</kbd> | Scale: the middle square, on all three axes |

The chosen handle lights up. Then each arrow key nudges what is picked — <kbd>→</kbd> and <kbd>↑</kbd> forward, <kbd>←</kbd> and <kbd>↓</kbd> back; across a square, the way its axes point on the screen.

| Tool | A nudge | With <kbd>Shift</kbd> | With <kbd>Ctrl</kbd> or <kbd>Alt</kbd> |
| --- | --- | --- | --- |
| Move | A tenth of a unit | A unit | A hundredth of a unit |
| Rotate | 15° | 90° | 1° |
| Scale | A tenth of the scale | A whole one | A hundredth |

<kbd>Enter</kbd> finishes; <kbd>Esc</kbd> puts it back where it stood as the nudges began (press it again to let go of what is picked). Choosing another handle, a press in the view, or another pick or tool ends the choice too, keeping the nudges. A screen reader is told the handle chosen, then where each nudge leaves it. These keys can be changed under **Settings → Shortcuts**.

### Undo {#undo}

Each drag of a handle is one step of undo. Nudges in quick succession — each within about two thirds of a second of the last — are one step too; a change to anything else made in between stays a step of its own. After an undo, or a value typed in Properties, the next nudge goes on from where it then stands. Turning the view is never a step of undo.

## Other handles {#other-handles}

### Lights {#light-handles}

A picked light also shows small squares on its shape (with **Lights** shown): drag the one at the end of its range to make it reach nearer or farther, and those at its sides to change its size — a cone's or pyramid's angle (a pyramid's top and bottom set its aspect), a box's or rectangle's width and height, a disc's, tube's or point light's radius, a tube's length. <kbd>Ctrl</kbd> snaps angles to 5°, widths and heights to tenths of a unit, radii to half tenths, and the range to half units. See [Lights](../../../concepts/scenes/lights.md).

### Reflection probes {#reflection-probe-handles}

A picked reflection probe shows its shape handles — its faces, its edges, its radius — with the Move or Scale tool; the Rotate tool shows its rings alone. A probe of a custom outline shows its corners too: drag one along the floor, press the plus on a side to split it there, or <kbd>Alt</kbd>-click a corner to take it away. <kbd>Ctrl</kbd> snaps sizes to tenths of a unit. See [Probes](../../../concepts/scenes/probes.md#reflection-probes).

### Plugins' tools {#plugin-tools}

A [plugin](../../settings/plugins.md) can add tools of its own: a button each, after Scale. Press one, then press or drag on a model or on the ground, and the plugin does its work there. All one drag does is one step of undo. Meanwhile the handles on what is picked are hidden, and a click picks nothing. To turn the view, drag beside the scene or hold <kbd>Alt</kbd>. <kbd>Esc</kbd>, the button again, or Move, Rotate or Scale puts the tool away.

### Focus point {#focus-point}

While the camera's render profile focuses its depth of field on a point, the point is marked over the view with a ring and a cross. Drag it onto a model to focus there — off every model it moves across the plane facing the camera — and the lens follows as you drag. It is marked as picked while its row in the Explorer is. See [Depth of field](../../properties/render-profile.md#depth-of-field).
