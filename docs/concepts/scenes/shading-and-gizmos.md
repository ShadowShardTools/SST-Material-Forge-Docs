---
title: Shading and gizmos
description: How the 3D View shows a scene, and the gizmos it draws over its picture to work by.
sidebar_position: 7
---

## Shading {#shading}

**Shading** is how the 3D View draws a scene. **Rendered**, the default, is the picture as the camera renders it — Raster or Ray Traced, with its lights, environment and render profile — the scene as it will look. The other modes set the light and the look aside to show what is underneath: **Wireframe**, every edge, seen through; **Solid wireframe** and **Solid**, plain grey surfaces, the shapes alone; and **Debug**, one channel of the materials — base color, roughness, a normal, the UVs — unlit, its values as they are, so a roughness of 0.7 shows as a grey of 0.7. They are drawn quickly and ask little of the materials, which makes them the place to arrange a heavy scene and to check a value. A render or an exported map is never affected by the shading: it is how the view shows the scene, not how the scene is. The shading is shared by every 3D View on this machine.

Every mode and debug channel, how to read each and what each costs, is on [Shading](../../reference/panels/3d-view/shading.md); how the Rendered picture is drawn is on [Raster and Ray Traced](../../reference/panels/3d-view/rendering.md).

## Gizmos {#gizmos}

**Gizmos** are what the 3D View draws over its picture to work by, never in it: the ground's grid, the axes in its corner, the outline of what is picked, the icons of the scene's lights and other cameras, the boxes of its probes, and the handles to move, rotate and scale what is picked. A render, a capture or a project's thumbnail shows none of them. Each 3D View has its own: the **Gizmos** button on its bar shows or hides them all, its menu each one, and **Move**, **Rotate** and **Scale** choose the handles. Handles can be dragged, with <kbd>Ctrl</kbd> to snap, or worked from the keyboard — choose one with <kbd>X</kbd>, <kbd>Y</kbd> or <kbd>Z</kbd>, then nudge it with the arrow keys. Each drag is one step of undo.

Every toggle, handle and key is on [Picking, gizmos and handles](../../reference/panels/3d-view/gizmos-and-handles.md).
