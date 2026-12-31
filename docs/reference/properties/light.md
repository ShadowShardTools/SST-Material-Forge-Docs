---
title: Light
description: Every setting of a scene's light in Properties, its place, anchor, brightness, shape, shadows, cookie and IES profile.
sidebar_position: 25
---

A light is one of a scene's own lights — a sun, a bulb, a spot, a softbox — in physical units, beside the light of its environment. Lights belong to [light groups](./light-group.md) under the scene's **Lights** heading in the Explorer, and a camera is lit by all of them, or by one group alone. Click a light to set it up here, or move it with the 3D View's handles. Every change is a step of undo: changes to the same setting in quick succession — a slider dragged, a number typed — are one step, and a preset picked under Anchor is a step of its own. See [Lights](../../concepts/scenes/lights.md).

![Properties showing a spot light: its name and Spot Light at the head, then the Transform, Anchor and Light sections](/img/guide/properties/light.png)

A setting changed from what a new light of its type and shape starts with — a box spot's Intensity is 5000 lux — shows a reset arrow beside its name, putting that back; **Name**, **Group**, **Type** and the rows under **Anchor** have none. Distances are in the scene's units (a unit is 10 cm). The editor shows its sections in this order: **Transform**, **Anchor**, **Environment projection** (a directional light's), the light's own settings below, then **Emission**, **Shape**, **Shadows** and **Cookie**.

| Setting | What it does | Default |
| --- | --- | --- |
| Name | The light's name, as the Explorer shows it. | Its type's: Directional Light, Point Light, Spot Light or Area Light |
| Group | The light group the light is in: drop one from under its scene in the Explorer onto the field, or pick one. A light is always in one of its own scene's groups. | The group it was made in |
| Light Layers | The scene's light layers the light lights: the models on any of them. Click the field for a menu with **Nothing**, **Everything** and each layer to tick. The layers are named in a light group's Properties. | Everything |
| Type | **Directional**: from far off, as the sun, all of it one way, in lux. **Point**: from a point, every way, as a bulb, in lumens or candela. **Spot**: into a cone or a pyramid from a point, in lumens or candela, or a box of parallel light from a face, in lux. **Area**: from a surface, as a softbox or a window, in lumens or nits. A type whose units do not include the light's unit starts its **Intensity** again at that type's default. | — |
| Shape | What a spot shines into: **Cone**, **Pyramid** or **Box** — a box of parallel light from a face, in lux. Shown when Type is Spot, set in under it. | Cone |
| Shape | An area light's shape: **Rectangle**, **Disc** or **Tube**. Shown when Type is Area, set in under it. | Rectangle |

## Transform {#transform}

| Setting | What it does | Default |
| --- | --- | --- |
| Position | Where the light stands, X, Y and Z. −1000 to 1000 each. Not shown for a directional light, which shines from far off. | Point 1.6, 1.4, 1.6; spot 2, 2.5, 2; area 0, 1.5, 2.5 |
| Rotation | Which way it shines, in degrees: X tips it up or down (±90°), Y turns it about the scene's up, Z rolls it about the way it shines; Y and Z wrap round within ±180°. | Directional −50, 35, 0; point 0, 0, 0; spot −41, 45, 0; area −31, 0, 0 |

## Anchor {#anchor}

Places the light by its turn about a point — a point of its own, or a model it follows — always aimed at it. Moving or turning the light another way sets the anchor from where it ends up. Not shown for a directional light with Environment Projection on. Each change is a step of undo; a dial dragged is one, and a preset pressed is a step of its own. The dials are dragged round (<kbd>Shift</kbd> snaps to 15°), stepped with the arrow keys a degree a press (15° with <kbd>Shift</kbd>, or <kbd>Page Up</kbd> and <kbd>Page Down</kbd>), taken to their ends with <kbd>Home</kbd> and <kbd>End</kbd>, or typed under them (see [Dials](../panels/properties.md#dials)). The rows under Anchored are set in under it, and have no reset arrows: switch Anchored off to let the light stand by itself again. See [Anchor](../../concepts/scenes/lights.md#anchor).

| Setting | What it does | Default |
| --- | --- | --- |
| Anchored | Places the light about a point, aimed at it: the scene's first model's middle to begin with. The light stays where it is. | Off |
| Orbit | Its turn about the point, seen from above: 0 in front, 90 on its right, −90 on its left. −180° to 180°. Shown when Anchored is on. | From where it stands |
| Elevation | How high over the point it stands: 90 straight above, −90 straight below. −90° to 90°. Shown when Anchored is on. | From where it stands |
| Roll | Its turn about the way it shines: a rectangle's, a pyramid's or a cookie's. −180° to 180°. Shown when Anchored is on. | From where it stands |
| Distance | How far from the point it stands. 0.01 to 1000. Shown when Anchored is on, for any type but Directional. | From where it stands |
| Up Direction | The up its orbit is about: **World**, the scene's, or **Model**, the model's own, so the light turns as the model is turned. Greyed at World while Model is None; taking the model away sets it back to World. Shown when Anchored is on. | World |
| Model | A model whose middle the point follows, the light carried with it as it moves: drop one from under its scene in the Explorer, or pick one. None for a point of its own. Shown when Anchored is on. | None |
| Point | The point it turns about, X, Y and Z. −1000 to 1000 each. Shown when Anchored is on and Model is None. | The scene's first model's middle |
| Presets | Picture buttons that set Orbit and Elevation at a press, named on hover: **Front**, **Front left**, **Front right**, **Left**, **Right**, **Top**, **Back left rim**, **Back right rim** or **Bottom**. The one the light is at shows pressed. Shown when Anchored is on. | — |

## Environment projection {#environment-projection}

Shown for a directional light.

| Setting | What it does | Default |
| --- | --- | --- |
| Environment Projection | Has the light stand for the environment map's own light — its sun, its softbox — shining from where it is in the map as the map is turned, so it is not counted twice. Its rotation is then taken from the map. For an environment in **Procedural** mode, its light, color and size are taken from the sky's sun too, its own set aside, and it is dark once the sun has set. | Off (on for the sun a new scene starts with) |

## Emission {#emission}

| Setting | What it does | Default |
| --- | --- | --- |
| Intensity | How bright, in its unit: a slider across where real lights fall, on a log scale (lux 0.001 to 150,000; lumens 1 to 100,000; candela 0.1 to 100,000; nits 1 to 100,000). The button beside it types an exact value instead, past the slider's ends too, up to 1,000,000. Its reset puts back Unit with it. | Directional 100,000 lux; point and spot 800 lm; box spot 5000 lux; area 2000 lm |
| Unit | Set in under Intensity. What Intensity is in: **Lux** (how much light falls on a surface facing it) for a directional light or a box spot; **Lumen** (all the light it gives off) or **Candela** (how bright toward any one way) for a point or spot; **Lumen** or **Nits** (how bright its surface looks) for an area light. Greyed where the type has one unit only. Changing it keeps the number: 800 lumens become 800 candela. Its reset puts back Intensity with it. | Its type's first |
| Temperature | The light's color as a temperature: lower is warmer, 6500 K white. 1000 K to 20,000 K. | Directional 5500 K; point 3000 K; spot 3200 K; area 5600 K |
| Tint | A filter over the temperature's color: white lets it all through. | White |
| Diffuse | How much of its light a surface's diffuse takes: lower for a light that gives highlights only. 0% to 100%. | 100% |
| Specular | How much of its light a surface's gloss takes: lower for a fill that gives no highlight. 0% to 100%. | 100% |
| Fog | How brightly it lights volumetric fog, times its light. 0% to 1600%. | 100% |

## Shape {#shape}

The rows shown depend on the light's type and shape. A pyramid's Aspect, a spot's Inner and the barn doors' Length are set in a step.

| Setting | What it does | Default |
| --- | --- | --- |
| Angular Diameter | A directional light's size in the sky, in degrees across (the sun's is about 0.53): larger gives softer shadows. 0° to 20°. Shown when Type is Directional. | 0.53° |
| Radius | The light's size: larger gives softer shadows and highlights; 0 is a point. 0 to 5. Shown for a point light, and a cone or pyramid spot. | 0.05 |
| Angle | The spot's angle across (a pyramid's across its width). 1° to 179°. Shown for a cone or pyramid spot. | 45° |
| Aspect | A pyramid's width over its height: 1 square, 2 twice as wide as high. 0.05 to 20. Shown for a pyramid spot. | 1 : 1 |
| Width | A box spot's width. 0.01 to 50. Shown for a box spot. | 2.5 |
| Height | A box spot's height. 0.01 to 50. Shown for a box spot. | 2.5 |
| Inner | How much of the spot is at full strength, the rest fading to its edge. 0% to 100%. Shown when Type is Spot. | 50% |
| Width | The rectangle's width. 0.01 to 50. Shown for a rectangle area light. | 2.5 |
| Height | The rectangle's height. 0.01 to 50. Shown for a rectangle area light. | 2.5 |
| Barn Doors | The angle of four flaps on the rectangle's edges from the way it shines, narrowing where its light goes: 90° lies them open, holding back nothing. 0° to 90°. Shown for a rectangle area light. | 90° |
| Length | How long the barn doors are. 0.01 to 50. Shown when Barn Doors is below 90°, set in under it. | 0.5 |
| Radius | The disc's radius. 0 to 5. Shown for a disc area light. | 0.5 |
| Length | The tube's length. 0.01 to 50. Shown for a tube area light. | 2.5 |
| Radius | The tube's radius. 0 to 5. Shown for a tube area light. | 0.5 |
| Range | How far its light reaches, fading smoothly to nothing there: the length its shape is drawn to in the 3D View. 0.1 to 1000. Shown for any type but Directional. | 15 |

## Shadows {#shadows}

The rows shown while Cast Shadows is on are set in under it. A shadow that falls in stripes across a lit surface wants more **Depth Bias** or **Normal Bias**; one that comes away from what casts it, less.

| Setting | What it does | Default |
| --- | --- | --- |
| Cast Shadows | Whether the light casts shadows from a shadow map. | On |
| Shadow Layers | The light layers whose models cast the light's shadow; models on none of them let its light through. Shown when Cast Shadows is on. | All |
| Resolution | How large the light's shadow map is: **Auto**, by its importance among the shadowed lights, or **Low (256)**, **Medium (512)**, **High (1024)**, **Ultra (2048)**, **Extreme (4096)** or **Maximum (8192)**. A point light's six faces, or a sun's cascades, share it. It is given less where the scene's [Shadow atlas](./scene.md#shadow-atlas) has no room for it. Shown when Cast Shadows is on. | Auto |
| Darkness | How dark its shadow falls: 0% none, 100% all of its light kept out. Shown when Cast Shadows is on. | 100% |
| Tint | The color the shadow is: what of the light the shadowed part keeps. Black keeps none. Shown when Cast Shadows is on. | Black |
| Depth Bias | How far the shadow test keeps clear of the surface, times the editor's own amount: raise it where a surface shadows itself in stripes, lower it where a shadow comes away from what casts it. 0× to 10×. Shown when Cast Shadows is on. | 1× |
| Normal Bias | The same, off the surface along its normal, more where it turns from the light. 0× to 10×. Shown when Cast Shadows is on. | 1× |
| Fade Distance | How far from the camera its shadows are drawn; they fade out over the last tenth of it. **Off** (0) draws them all the way. 0 to 10,000. Shown when Cast Shadows is on. | Off |
| Fog Darkness | How dark its shadows fall in volumetric fog. 0% to 100%. Shown when Cast Shadows is on. | 100% |
| Contact Shadows | The render profile's **SS-Shadows** from this light: the fine shadows its map misses, and with Cast Shadows off, those alone. | On |

## Cookie {#cookie}

Titled **Cookie**, **IES** or **Cookie and IES** by what the light can take: a cookie for a spot, a directional light or a rectangle area light; an IES profile for a point light or a cone or pyramid spot. Not shown for a disc or tube area light.

| Setting | What it does | Default |
| --- | --- | --- |
| Cookie | An image the light is shaped by: a spot throws it, a directional light tiles it across the scene, a rectangle shows it as the image it gives off. It takes an image whose **Texture Type** is **Cookie**, set in the image's Properties (see [Imported file](./file.md#texture)): drop one from the Explorer onto the field, or pick one — the field's window lists only those. How sharp it is follows the image's size (see [Cookie](./file.md#cookie)). | None |
| Size | How large one tile of a directional light's cookie is. 0.1 to 100. Shown for a directional light with a cookie, set in under it. | 10 |
| IES Profile | An IES profile the light spreads by, as a real fixture's measurements have it; its intensity is still set under Emission. The field's hover says the lumens the profile measured and its brightest candela. | None |
