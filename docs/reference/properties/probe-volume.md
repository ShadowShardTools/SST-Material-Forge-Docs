---
title: Probe volume
description: A probe volume in Properties, the box that asks for more light probes or none in part of a scene.
sidebar_position: 28
---

A probe volume is a box in a scene that tells the [light probes](./light-probes.md) how to be placed inside it: more of them, closer together, where the light needs following more closely (**Detail**), or none at all (**No Probes**), the models there lit by the probes about it. Volumes are listed under the scene's **Light Probes** heading in the Explorer; click one to set it up here, or move it with the 3D View's handles. A volume is lined up with the scene's axes, so it is moved, never turned. Every change is a step of undo; changes to the same setting in quick succession — a handle dragged, a number typed — are one step. See [Light probes](../../concepts/scenes/probes.md#light-probes).

A setting changed from a new volume's shows a reset arrow beside its name; **Name** and **Position** have none. Distances are in the scene's units (a unit is 10 cm). The editor shows **Transform** first, then the settings below.

![Properties showing a probe volume: Transform with Position and Size, then its Name, Mode and Spacing](/img/guide/properties/probe-volume.png)

| Setting | What it does | Default |
| --- | --- | --- |
| Name | The volume's name, as the Explorer shows it. | Probe Volume |
| Mode | **Detail**: more probes inside it, none farther apart than its Spacing, however slowly the light changes there. **No Probes**: no probes inside it. | Detail |
| Spacing | The farthest apart its probes are: smaller follows the light more closely, with more probes. 0.05 to 50, on a slider spread by ratio. Shown when Mode is Detail, set in under it. | 0.25 |

## Transform {#transform}

| Setting | What it does | Default |
| --- | --- | --- |
| Position | The box's middle, X, Y and Z. −1000 to 1000 each. No reset arrow. | Where it was made: the middle of the scene's models, or 0, 0, 0 in a scene without |
| Size | The box's size along X, Y and Z. 0.1 to 1000 each. | 4, 4, 4 |
