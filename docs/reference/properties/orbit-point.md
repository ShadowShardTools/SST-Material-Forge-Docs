---
title: Orbit point
description: Placing the point an orbiting camera turns about, with its angle dials and preset views.
sidebar_position: 23
---

An Orbit camera turns about a point in the 3D View, its orbit point: the camera looks at it from its turn and distance about it. The point is listed under the camera in the Explorer while the camera's **Mode** is **Orbit** (see [Camera](./camera.md)); click it to place it here, or drag its handles in the 3D View while looking through the camera. Moving the point carries the camera with it, turned and as far off as it was. Every change is a step of undo: changes to the same setting in quick succession — a number typed, a dial dragged — are one step, and a view pressed is a step of its own. See [Cameras](../../concepts/scenes/cameras.md#angle).

Properties shows it under the camera's name. Its rows have no reset arrows. The **Transform** heading's hover says whether a 3D View looks through the camera.

![Properties showing an orbit point: Transform with Position, Rotation, Distance and From Model, then the Angle dials and the views](/img/guide/properties/orbit-point.png)

## Transform {#transform}

| Setting | What it does | Default |
| --- | --- | --- |
| Position | Where the point is, X, Y and Z in the scene's units (a unit is 10 cm). | 0, 0, 0 |
| Rotation | The camera's turn about the point, in degrees: X tips it to look down (below 0) or up, no further than ±89.9°; Y turns it about the scene's up, within a half turn either way. | −6.71, 0 |
| Distance | How far from the point the camera stands, in the scene's units, shown to three decimals. 0.01 to 10,000. | 3.423 |
| From Model | Moves the point to one of the scene's models, the camera with it, so it turns about that model: drop one from under its scene in the Explorer, or pick one. Shows the model the point is at, if it is at one. | None |

## Angle {#angle}

The camera's turn about the point as dials — the Transform's own numbers, not a copy — and views to set it to at a press. Drag a dial round (<kbd>Shift</kbd> snaps to 15°), or focus it and step it with the arrow keys, a degree a press (15° with <kbd>Shift</kbd>, or <kbd>Page Up</kbd> and <kbd>Page Down</kbd>), and <kbd>Home</kbd> and <kbd>End</kbd> take Elevation to its ends; type its number under it for an exact value (see [Dials](../panels/properties.md#dials)). Each change is a step of undo; a dial dragged is one, and a view pressed is a step of its own.

| Setting | What it does | Default |
| --- | --- | --- |
| Orbit | The camera's turn about the point, seen from above: 0 in front, 90 on its right, −90 on its left. The Rotation's Y. −180° to 180°, wrapping round. | 0° |
| Elevation | How high over the point the camera stands, looking down at it: the Rotation's X, the other way. −89.9° to 89.9°. | 6.71° |
| Views | Picture buttons that set the camera to a view at a press, each named on hover: **Front**, **Three-quarter front left**, **Three-quarter front right**, **Left**, **Right**, **Top**, **Three-quarter back left**, **Three-quarter back right** or **Back**. The view the camera is at shows pressed. The three-quarter views look down from 30°. | — |
