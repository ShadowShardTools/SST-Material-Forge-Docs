---
title: Light group
description: A light group in Properties, its name, the cameras it lights, its lights and the scene's light layers.
sidebar_position: 26
---

A light group is a set of a scene's lights that shine together. A scene's groups are under its **Lights** heading in the Explorer, and each camera is lit by one group of its scene, or none, besides its environment. Click a group to set it up here. Every change is a step of undo: its name, its layers' names, and which cameras it lights. None of its rows has a reset arrow. See [Lights](../../concepts/scenes/lights.md).

![Properties showing a light group: its name, then the Cameras, Lights and Light layers sections](/img/guide/properties/light-group.png)

| Setting | What it does | Default |
| --- | --- | --- |
| Name | The group's name, as the Explorer and the cameras' **Light Group** field show it. | Light Group |

## Cameras {#cameras}

One row for each of the scene's cameras, named after it.

| Setting | What it does | Default |
| --- | --- | --- |
| *Camera name* | Whether this group lights the camera. A camera is lit by one group at most: ticking it here takes it from the group it had; clearing it leaves the camera lit by its environment alone. The same as the camera's own **Light Group** row (see [Camera](./camera.md#light-and-background)). | Ticked for the cameras lit by this group; a camera whose group is gone shows ticked on the scene's first group |

## Lights {#lights}

One row for each light in the group, named by its type (Directional, Point, Spot or Area). While the group has none, it says to make one from the group's menu in the Explorer.

| Setting | What it does | Default |
| --- | --- | --- |
| *Light type* | A button with the light's name: press it to open the light's own settings (see [Light](./light.md)). | — |

## Light layers {#light-layers}

The scene's eight light layers, shared by every group of the scene. Each model is on some of them, and each light lights, and has its shadow cast by, the models on the layers ticked for it (its **Light Layers** and **Shadow Layers**, see [Light](./light.md)).

| Setting | What it does | Default |
| --- | --- | --- |
| Layer 1 to Layer 8 | The layer's name, as the layer lists of lights and models show it. Emptied, the field keeps the name it had. | Default, then Layer 2 to Layer 8 |
