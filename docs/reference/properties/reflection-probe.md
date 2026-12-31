---
title: Reflection probe
description: Every setting of a reflection probe in Properties, its place and shape, its outline and how its picture is captured.
sidebar_position: 30
---

A reflection probe is a shape placed by hand — a box or a sphere for a room, a plane for a floor, a mirror or water, or a custom outline — holding a picture of the scene taken from its capture point, which the models inside it reflect in Raster in place of the environment alone. Probes are listed under the scene's **Reflection Probes** heading in the Explorer; click one to set it up here, or move and turn it with the 3D View's handles. When probes are baked is set on the heading (see [Reflection probes](./reflection-probes.md)). Every change is a step of undo; changes to the same setting in quick succession — a handle dragged, a number typed — are one step. See [Reflection probes](../../concepts/scenes/probes.md#reflection-probes).

A setting changed from a new probe's shows a reset arrow beside its name; **Name**, **Position** and the corners have none. Distances are in the scene's units (a unit is 10 cm). The editor shows **Transform** first, then the settings below, then **Outline** for a custom shape and **Capture**.

![Properties showing a reflection probe: its name and kind at the head, then Transform, its shape and blend, and Capture](/img/guide/properties/reflection-probe.png)

| Setting | What it does | Default |
| --- | --- | --- |
| Name | The probe's name, as the Explorer shows it. | Reflection Probe |
| Shape | **Box**: a room, its reflection corrected to the box. **Sphere**: the same, corrected to a sphere. **Plane**: a floor, a mirror or water — a rectangle facing its own +Y, its picture what it reflects of the scene seen from its Capture Offset above it. **Custom**: a room of any outline — a hexagon, an L — its walls straight up, its corners dragged in the 3D View. | Box |
| Reflects | **Scene**: what is seen from inside the probe, captured and baked. **Texture**: an environment texture of your own, as if it lay all around the probe; it is never baked. Not shown for a plane, which always reflects the scene. | Scene |
| Texture | The environment texture it reflects: drop one from the Explorer, or pick one of the project's or the asset library's. With none, the probe reflects nothing of its own, and the models show what they would without it. Shown when Reflects is Texture. | None: reflects nothing |
| Rotation | Turns the texture about the scene's up, in degrees, the way an environment's Rotation does. 0 to 360. Shown when Reflects is Texture. | 0 |
| Exposure | How bright the texture is, the way an environment's Exposure is: its values times 2 to this power, in nits. −10 to 20 EV. Shown when Reflects is Texture. | 13.00 EV |
| Edge Fade | How far in from its edge its reflection fades out to what is about it; for a plane, how far in from the rectangle's sides, and how far off the plane surfaces still take it. 0 to 100. | 0.5 |
| Priority | Which probe wins where probes overlap: the higher; of the same, the smaller. −100 to 100. | 0 |
| Intensity | How bright what it reflects is: 1 as it was baked, or as its texture is at its Exposure. 0 to 8. | 1 |
| Fit to Shape | Lines what it reflects up with its shape — the room it stands for, or the space above a plane — so a wall's reflection is where the wall is. Off, it is seen as far off, as an environment is. | On |

![The Reflection probe section of a probe that reflects a texture: Reflects set to Texture, and under it Texture, Rotation and Exposure](/img/guide/properties/reflection-probe-texture.png)

## Transform {#transform}

| Setting | What it does | Default |
| --- | --- | --- |
| Position | The probe's middle, X, Y and Z. −1000 to 1000 each. No reset arrow. | Where it was made |
| Rotation | Its turn in degrees about X, then Y, then Z, for a room not lined up with the scene's axes. Each within a half turn either way. | 0, 0, 0 |
| Size | Its size along its own X, Y and Z; for a plane, X and Z are the rectangle and Y how high the space above it is, which what it reflects is corrected to. 0.1 to 1000 each. Shown for a box or a plane. | 6, 6, 6 |
| Radius | How far from its middle its reflection reaches. 0.05 to 500. Shown for a sphere. | 3 |
| Height | How high its walls are, half above its middle and half below. 0.1 to 1000. Shown for a custom shape. Its reset puts back the height alone, keeping the X and Z its outline was drawn from; its reset arrow shows only while the height is changed. | 6 |

## Outline {#outline}

Shown for a custom shape. In the 3D View, drag the outline's corners on its floor, press a side's plus to add a corner there, or <kbd>Alt</kbd>-click a corner to take it away.

| Setting | What it does | Default |
| --- | --- | --- |
| Sides | How many sides the outline has. Changed, it becomes a regular shape of that many — 6 a hexagon — as wide as it is now. 3 to 32. Its reset puts back the rectangle, ±3. | 4 (a box's rectangle, or an octagon from a sphere, when a probe is first made Custom; an outline set before is kept) |
| Corner 1, Corner 2, … | Each corner's place across (X) and deep (Z) from the middle, along the probe's own axes, −1000 to 1000. The bin beside it takes the corner away, while there are more than three. | The rectangle's corners, ±3 |
| **Add corner** | A button under the corners that adds one halfway along the last side, back to the first. Shown while there are fewer than 32. | — |

## Capture {#capture}

A probe that reflects a texture captures nothing: this section is then called **Picture** and shows **Resolution** alone. The other settings, and the picture baked last, are kept for when **Reflects** is **Scene** again.

| Setting | What it does | Default |
| --- | --- | --- |
| Resolution | Each face of its cube (a plane's one picture), in texels: **64 × 64** up to **4096 × 4096**, each choice with about the GPU memory it takes in brackets after it. Larger shows sharper reflections, bakes longer and takes more memory. A 3D View shows it smaller where all the scene's probes do not fit the memory the scene gives them: see [Reflection probe atlas](./scene.md#reflection-probe-atlas). | 128 × 128 |
| Capture Offset | Where its picture is captured from, from its middle along its own axes: away from a table or a pillar there. For a plane, where its picture is seen from above it, where it is looked at from most. −1000 to 1000 each. | 0, 0, 0; a probe made a plane while its offset's Y is 0 or below is raised to half its Size's Y above it (at least 0.5) |
| Near Clip | Nothing nearer its capture point than this is in its picture. 0.001 up to 100, and at most half the Far Clip. Not shown for a plane. | 0.05 |
| Far Clip | Nothing farther from its capture point than this is in its picture. 1 to 100,000, at least twice the Near Clip. | 1000 |
| Background | What its picture shows where no surface is: **Environment**, as the sky, or **Color** — a closed room's dark, where any gap would show the sky. | Environment |
| Color | The background color, as bright as the environment would be of this color. Shown when Background is Color. | Black |
| Shadow Distance | How far from its capture point a sun's shadows reach in its picture. 10 to 10,000. | 1500 |
