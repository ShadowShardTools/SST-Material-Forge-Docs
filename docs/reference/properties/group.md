---
title: Group
description: A group of a scene's things in Properties — where it stands, how it is turned and how large it is, all of which move what it holds.
sidebar_position: 12
---

A group keeps models, cameras, environments, lights, probe volumes, reflection probes and other groups of a scene together, so that they move, turn and scale as one. A group is under the scene's heading it was made under in the Explorer — **Objects**, **Lights** — with what it holds under it; click one there, or something in it in the 3D View, to set it up here. Every change is a step of undo. See [Groups](../../concepts/scenes/index.md#groups). A group placed from a prefab also has the prefab's [section](./prefab.md#placed).

![Properties showing a group: its Transform and its name](/img/guide/properties/group.png)

| Setting | What it does | Default |
| --- | --- | --- |
| Name | The group's name in the Explorer. | Group |

## Transform {#transform}

| Setting | What it does | Default |
| --- | --- | --- |
| Position | Where the group stands, X, Y and Z in the scene's units. All it holds is moved with it, but for environments, which stand nowhere. | The middle of what it was made around |
| Rotation | Its turn in degrees about X, then Y, then Z. All it holds is turned about the group's own place; a probe volume is only moved. | 0, 0, 0 |
| Scale | How large it is, from 0.01 to 100, the same each way. Models, probe volumes and reflection probes grow with it, and so does the size of a light's bulb or panel; a light's brightness and its **Range** stay as they are. | 1 |
