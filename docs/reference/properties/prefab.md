---
title: Prefab
description: A prefab in Properties — what it holds and how often it is placed — and, for one placed in a scene, what is different in it, to be put back or given to the prefab.
sidebar_position: 13
---

A prefab is a set of things kept once in the project — models with their materials, lights, probe volumes and reflection probes — and placed in its scenes as often as you like. Click one in the Explorer, under **Prefabs** in its package, to see it here. See [Prefabs](../../concepts/scenes/index.md#prefabs).

![Properties showing a prefab: its name, what it holds, how often it is placed, and Place in scene](/img/guide/properties/prefab.png)

| Row | What it is |
| --- | --- |
| Name | The prefab's name in the Explorer. Those placed already keep the names they have. |
| Holds | How many models, lights, probe volumes, reflection probes and groups each one placed has in it. To change it, change one that is placed and choose **Apply to prefab**. |
| Placed | How often it is placed in the project's scenes by itself. Those inside other prefabs are not counted. |
| Place in scene | Places one in the scene the 3D View shows, picks it and frames it. Greyed out while no scene is shown. |

## In a scene {#placed}

A prefab placed in a scene is a [group](./group.md), with the group's own rows. This section comes with them, and with those of everything in it. On the group it lists what is different in all of it; on one thing in it, what is different in that thing.

![Properties showing a placed prefab: its Transform, and its Prefab section listing one difference, a shape, with Reset and Apply](/img/guide/properties/prefab-placed.png)

| Row | What it is |
| --- | --- |
| Prefab | The prefab it was placed from: click its name to go to it. **Missing** where the prefab was deleted: what was placed stays as it is, and can be unpacked. |
| Differences | **None** while it is as the prefab has it. Otherwise there is a row for each difference instead, named for the setting — *Position*, *Material* — or saying that a thing was **Added** or **Removed**. |
| Reset, on a difference | Puts that one back as the prefab has it. |
| Apply, on a difference | Gives that one to the prefab, so every one placed has it. Greyed out where the prefab would come to hold itself. |
| More | How many differences there are past the forty listed. The buttons below take in all of them. |
| Apply to prefab | Gives the prefab everything that is different here. |
| Reset to prefab | Puts everything here back as the prefab has it. |
| Unpack | Makes it a plain group, which follows the prefab no more. On the group only. |

Where a placed prefab stands, its turn and its scale are its own and never a difference. Neither are the names of things in it, nor the light group a light is in. Every button here is one step of undo.
