---
title: Environment
description: Every setting of an environment in Properties, its mode, map or sky, intensity and rotation, and its fog.
sidebar_position: 24
---

An environment is how a scene can be lit from all around: a plain color, an environment map, or a sun and sky worked out from the air, with its brightness, and the scene's fog. Every scene has at least one, under its **Environments** heading in the Explorer; each camera is lit by one of them (its **Environment** row, see [Camera](./camera.md#light-and-background)). Click an environment to set it up here; the heading's hover says which cameras it lights, and they follow its settings at once. Every change is a step of undo; changes to the same setting in quick succession — a slider dragged, a number typed — are one step. See [Environments and fog](../../concepts/scenes/environments-and-fog.md#environments).

The defaults below are what a setting's reset arrow puts back.

![Properties showing an environment: its map, Intensity, Exposure and Rotation, then the Fog section](/img/guide/properties/environment.png)

| Setting | What it does | Default |
| --- | --- | --- |
| Name | The environment's name, as the Explorer and a camera's **Environment** field show it. | Environment |
| Mode | How it lights the scene: **Color**, evenly from all around by a color; **Map**, by an environment map; or **Procedural**, by a sun and sky worked out from the air (see below). The settings of each are kept while another is in use. To or from Procedural, Exposure starts again where each starts. | Map |
| Color | The color that lights the scene from all around, and is shown behind it. Shown when Mode is Color, set in under it. | Light gray |
| Map | The environment map that lights the scene: an imported image whose **Texture Type** is **Environment** (see [Imported file](./file.md#texture)) — drop one from the Explorer onto the field — or pick one of the project's, the asset library's or the built-in ones. Shown when Mode is Map, set in under it. | The default map |
| Sun Height | How high the sun stands above the horizon, in degrees: low for a long, warm evening light, its sun dimmer and redder; below 0, twilight, and night past about −6. −10 to 90. Shown when Mode is Procedural, as are the rows to Sun Size, set in under it. | 35° |
| Sun Direction | Which way the sun stands, turned about the scene's up, in degrees: the sky turns with it, at once. 0 to 360. | 0 |
| Turbidity | How hazy the air is, as the share of the light the air and its haze take together over what the air alone would: 1 is air alone, a deep blue sky and a sharp sun; about 2.5 a clear day, some 30 km to see; 10 a thick haze that whitens the sky and dims and reddens the sun. 1 to 10. | 2.5 |
| Ground Color | The ground below the horizon, as it is picked: seen there, lit by the sun and sky, and lighting the sky a little from below. | A warm gray |
| Sun Size | How wide the sun is, in degrees: 0.53 as it is. Wider makes its shadows and its highlights softer; its light stays the same. 0.5 to 10. | 0.53° |
| Intensity | How its brightness is set: **Exposure**, the map's values times 2 to the EV, in nits; or **Lux**, the map scaled so its upper half lights a surface facing up with that much, whatever the map's own values. | Exposure |
| Exposure | The brightness in EV: a map of values about 1 at 13 EV gives a sky's light, some 25,000 lux. −10 to 20 EV. In Procedural mode, counted from the sky's real light instead: 0 EV is a real day, for a camera at about 15 EV; −2, where it starts, suits a camera at its default exposure. −10 to 10 EV. Shown when Intensity is Exposure, set in under it. | 13 EV (−2 EV in Procedural mode) |
| Lux | The light a surface facing up gets from the upper half: a clear sky without its sun about 20,000, an overcast one 1,000 to 10,000. 0 to 200,000. Shown when Intensity is Lux, set in under it. | 20,000 |
| Rotation | Turns the map about the scene's up, in degrees. 0 to 360. Shown when Mode is Map. | 0 |

A procedural sky is worked out from the air of a planet the Earth's size — its air, which scatters blue far more than red; its haze, which scatters every color nearly alike and mostly onward; and its ozone. Its sun is the environment's light, casting shadows in both renderers, and a directional light with **Environment Projection** on stands for it, taking its light, color and size from it. A change of its settings makes the sky again, in a moment, while the light before stays; Sun Direction turns it at once. See [Environments](../../concepts/scenes/environments-and-fog.md#environments).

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
