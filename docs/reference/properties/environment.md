---
title: Environment
description: Every setting of an environment in Properties, its map, intensity and rotation, and its fog.
sidebar_position: 24
---

An environment is how a scene can be lit from all around: an environment map, or a plain color, with its brightness and turn, and the scene's fog. Every scene has at least one, under its **Environments** heading in the Explorer; each camera is lit by one of them (its **Environment** row, see [Camera](./camera.md#light-and-background)). Click an environment to set it up here; the heading's hover says which cameras it lights, and they follow its settings at once. Every change is a step of undo; changes to the same setting in quick succession — a slider dragged, a number typed — are one step. See [Environments and fog](../../concepts/scenes/environments-and-fog.md#environments).

The defaults below are what a setting's reset arrow puts back.

![Properties showing an environment: its map, Intensity, Exposure and Rotation, then the Fog section](/img/guide/properties/environment.png)

| Setting | What it does | Default |
| --- | --- | --- |
| Name | The environment's name, as the Explorer and a camera's **Environment** field show it. | Environment |
| Map | The environment map that lights the scene: an imported image whose **Texture Type** is **Environment** (see [Imported file](./file.md#texture)) — drop one from the Explorer onto the field — or pick one of the project's, the asset library's or the built-in ones. **None** lights the scene evenly with a color instead: the field then reads *None: a color*. | The default map |
| Color | The color that lights the scene from all around, and is shown behind it. Shown when Map is None, set in under it. | Light gray |
| Intensity | How its brightness is set: **Exposure**, the map's values times 2 to the EV, in nits; or **Lux**, the map scaled so its upper half lights a surface facing up with that much, whatever the map's own values. | Exposure |
| Exposure | The brightness in EV: a map of values about 1 at 13 EV gives a sky's light, some 25,000 lux. −10 to 20 EV. Shown when Intensity is Exposure, set in under it. | 13 EV |
| Lux | The light a surface facing up gets from the upper half: a clear sky without its sun about 20,000, an overcast one 1,000 to 10,000. 0 to 200,000. Shown when Intensity is Lux, set in under it. | 20,000 |
| Rotation | Turns the map about the scene's up, in degrees. 0 to 360. | 0 |

## Fog {#fog}

The scene's air, drawn by both renderers. Every row under Mode is set in under it while fog is on, and Quality a step further under Volumetric. **Color** chooses where the fog's light comes from; the color itself is the row under it, **Tint** or **Value**. Distances are in the scene's units (a unit is 10 cm). See [Fog](../../concepts/scenes/environments-and-fog.md#fog).

| Setting | What it does | Default |
| --- | --- | --- |
| Mode | **Off**: clear air. **Linear**: a veil by distance from the camera, none before Start, whole past Start and Depth. **Height**: a medium thinning upward, lit by the environment and its lights. | Off |
| Color | Where the fog's light comes from: **Environment**, the environment's light, tinted; or **Constant**, the color set, as it looks — no light reaching it changes it. Shown when Mode is not Off. | Environment |
| Tint | The tint over the environment's light. Shown when Color is Environment. | White |
| Value | The fog's constant color. Shown when Color is Constant. | White |
| Start | How far from the camera the veil begins. 0.01 to 200, on a slider spread by ratio. Shown when Mode is Linear. | 2 |
| Depth | How far past Start the veil becomes whole. 0.01 to 200. Shown when Mode is Linear. | 8 |
| Falloff | How the veil thickens between Start and Start plus Depth: **Quadratic**, **Linear** or **Inverse Quadratic**. Shown when Mode is Linear. | Quadratic |
| Max Opacity | The most the fog veils, so the model is never lost in it. 0 to 1. Shown when Mode is Linear, after Falloff; or when Mode is Height, after Anisotropy, unless the fog is lit as a volume (Volumetric on with Color Environment). | 1 |
| Distance | How far light goes in the fog at Base Height before 63% of it is gone: smaller is thicker. 0.05 to 1000. Shown when Mode is Height. | 12 |
| Base Height | The height at and below which the fog is thickest. −20 to 20. Shown when Mode is Height. | −1 |
| Height Falloff | How far above Base Height the fog thins by a factor of e; 0 keeps it even all the way up. 0 to 50. Shown when Mode is Height. | 1.5 |
| Max Distance | How far from the camera the fog reaches; past it the air is clear. 0.5 to 500. Shown when Mode is Height. | 40 |
| Anisotropy | How the fog's particles lean the light they scatter: 0 every way alike, toward 0.9 on ahead, a glow about each light. −0.9 to 0.9. Shown when Mode is Height and Color is Environment. | 0.3 |
| Volumetric | Lights the fog as a volume: the models shadow it and its lights fall through it in shafts (with **Shadows** on in the render profile), and Ray Traced follows light through it. Shown when Mode is Height and Color is Environment. | Off |
| Quality | Raster only: how finely the volume about the view is divided. Ray Traced follows light through the fog itself. Shown when Volumetric is on. | Medium |
