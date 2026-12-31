---
title: Render profile
description: Every setting of a render profile in Properties, section by section, with its default and range.
sidebar_position: 20
---

A render profile is a look: how the 3D View lights the picture in real time, how far the ray tracer follows light, and how the light it renders becomes the picture you see — exposure, tone mapping, grading and lens effects. Render profiles are the project's, listed under **Render Profiles** after the scenes in the Explorer; each camera is shown through one (its **Render Profile** row, see [Camera](./camera.md#rendering)). The five built-in looks cannot be changed: make a render profile of your own (right-click **Render Profiles** → **New render profile**) and click it to set it up here. Click the **Render Profiles** heading itself to see every look and the cameras shown through each (see [Render profiles](./render-profiles.md)). See [Render profiles](../../concepts/scenes/render-profiles.md) for what each effect does to the picture.

A new render profile starts with the **Default** look's settings, the defaults below. A setting changed from its default shows a reset arrow beside its name. Every change is a step of undo; a slider dragged is one step, and **Start From** is a step of its own. Settings marked Raster only do nothing in a Ray Traced view, and the other way round. A row shown only while an effect is on is set in under it, a step for each setting it depends on.

![Properties showing a render profile: its name and Start From, then Realtime lighting with Occlusion on and its settings set in under it](/img/guide/properties/render-profile.png)

## Render profile {#profile}

| Setting | What it does | Default |
| --- | --- | --- |
| Name | The profile's name, as the Explorer and the cameras' **Render Profile** field show it. | New Render Profile |
| Start From | Sets every setting to a built-in look's: **Default**, **Neutral**, **Natural**, **Cinematic** or **Vivid**. A one-off choice: the field reads **Choose a look…** again afterwards, and the settings are yours to change. | Choose a look… |

## Realtime lighting {#realtime-lighting}

Raster only: Ray Traced finds occlusion, reflections, bounced light and shadows by tracing. Each effect's **Quality** is **Low**, **Medium** or **High**: Low for a slower graphics card, High for stills and close looks at two to three times the cost. Distances are in the scene's units (a unit is 10 cm).

| Setting | What it does | Default |
| --- | --- | --- |
| Occlusion | Ambient occlusion found on screen from the scene's depth: crevices and contact the materials' own maps do not hold. | Off |
| Quality | How many directions and steps the occlusion is searched in. Shown when Occlusion is on. | Medium |
| Downsample | Finds the occlusion at half the picture's size and brings it up: about a quarter of the work, a little softer. Shown when Occlusion is on. | Off |
| Radius | How far a surface can hide the sky. 0.02 to 2. Shown when Occlusion is on. | 1 |
| Intensity | How dark what is hidden gets: 1 as found, more darker. 0.25 to 3. Shown when Occlusion is on. | 1.5 |
| Thickness | How deep a surface is taken to go behind what the view sees of it: thin lets light pass behind it, thick hides what is behind. 0.02 to 2. Shown when Occlusion is on. | 0.3 |
| SSR | Screen space reflections: what a glossy surface reflects of the models themselves, found on screen, in place of the environment it would otherwise show there. | Off |
| Quality | How far a reflection's ray is marched, and at what resolution. Shown when SSR is on. | Medium |
| Downsample | Traces at half size whatever the quality: faster, a little softer. Shown when SSR is on. | Off |
| Distance | How far a reflection is followed. 0.25 to 10. Shown when SSR is on. | 3 |
| Horizon Occlusion | Fades reflections that a normal map turns below the surface, so crevices and the undersides of bumps do not shine with the sky. | On |
| Strength | How strongly they fade: 0 none, more the sooner a reflection dipping below the horizon goes dark. 0 to 4. Shown when Horizon Occlusion is on. | 1.3 |
| SSGI | Screen space global illumination: light the models bounce onto themselves, found on screen, building up bounce after bounce as frames go by. | Off |
| Quality | How many directions and steps the bounced light is gathered over. Shown when SSGI is on. | Medium |
| Downsample | Gathers at half size whatever the quality: faster, a little softer. Shown when SSGI is on. | Off |
| Distance | How far away a surface can light another. 0.1 to 10. Shown when SSGI is on. | 2 |
| Intensity | How strong the bounced light is: 1 as found. 0 to 4. Shown when SSGI is on. | 1 |
| Thickness | How deep a surface is taken to go behind what the view sees of it, as Occlusion's Thickness. 0.02 to 2. Shown when SSGI is on. | 0.5 |
| Light Probes | Lights the models' diffuse with the scene's [light probes](./light-probes.md), where the scene has them baked. | On |
| Sampling | Where the probes are read: **Per pixel**, or **Per vertex** — far cheaper, for dense or distant models, the light's detail only as fine as the mesh. Shown when Light Probes is on. | Per pixel |
| Reflection Probes | Has the models reflect the scene's [reflection probes](./reflection-probes.md) inside their shapes, in place of the environment alone. | On |
| Shadows | Lets the lights cast shadows on the models: the lights found in the environment map (a sun, a studio's softboxes) and the scene's lights. | On |
| Quality | How large the lights' shadow maps are, and how many taps soften their edges. Shown when Shadows is on. | Medium |
| Distance | How far from the camera directional lights' shadows reach; their cascades are cut from it. A camera can set its own (see [Camera](./camera.md)). 10 to 10,000. Shown when Shadows is on. | 1500 |
| Cascades | How a directional light's four cascades are cut: **Auto**, on a curve from the view's depth, or **Manual**, at the shares of the distance set below. Shown when Shadows is on. | Auto |
| Split 1 | Where the first cascade ends, as a share of the shadow distance. 1% to 97%, kept below Split 2. Shown when Cascades is Manual. | 5% |
| Split 2 | Where the second cascade ends, kept between Split 1 and Split 3. 2% to 98%. Shown when Cascades is Manual. | 15% |
| Split 3 | Where the third cascade ends, kept above Split 2. 3% to 99%. Shown when Cascades is Manual. | 30% |
| SS-Shadows | Screen space (contact) shadows: a short march toward each light through the view's depth, for the shadows of detail too fine for the lights' maps. Each light can turn its own off (**Contact Shadows**, see [Light](./light.md#shadows)). Shown when Shadows is on. | Off |
| Quality | The march's steps. Shown when SS-Shadows is on. | Medium |
| Length | How far toward the light the march goes. 0.005 to 2. Shown when SS-Shadows is on. | 0.15 |
| Thickness | How deep a surface the march passes behind is taken to be: deeper shadows what lies far behind it. 0.002 to 1. Shown when SS-Shadows is on. | 0.05 |
| Opacity | How dark a contact shadow is. 0 to 1. Shown when SS-Shadows is on. | 1 |
| Micro Shadows | The shadows of a surface's own small detail — its normal map's bumps, its occlusion map's crevices — on the lights, from the maps alone. Shown when Shadows is on. | Off |
| Opacity | How dark micro shadows fall. 0 to 1. Shown when Micro Shadows is on. | 1 |
| SS-SSS | Subsurface light spread under the surface, and light through thin parts, in real time. | On |
| Quality | How many samples the subsurface light is spread with. Shown when SS-SSS is on. | Medium |

## Ray traced lighting {#ray-traced-lighting}

Ray Traced only: how far light is followed, and how bright a bounce may come back.

| Setting | What it does | Default |
| --- | --- | --- |
| Light Paths | How far light is followed — bounces of every kind, through glass and under the skin — in one choice. **Low** (6 bounces, 2 diffuse, 2 glossy, 6 through glass) settles soonest, a little darker where light comes the long way round; **Medium** (12, 4, 4, 12); **High** (24, 8, 8, 32) follows it furthest, for stills; **Custom** sets each count below, starting from the quality chosen before. | Medium |
| Bounces | Bounces a path may take in all: off surfaces, through glass, off fog. 1 to 31. Shown when Light Paths is Custom. | 12 |
| Diffuse | How many of them may be diffuse: diffuse, fuzz, subsurface. 0 to 31. Shown when Light Paths is Custom. | 4 |
| Glossy | How many may be glossy: the gloss, the coat, a metal. 0 to 31. Shown when Light Paths is Custom. | 4 |
| Glass | How many times a path may pass into or through glass. 0 to 256. Shown when Light Paths is Custom. | 12 |
| Subsurface Depth | How long light wanders under the skin, in wax or marble, before it is let go: Low, Medium or High. Shown when Light Paths is Custom. | Medium |
| Firefly Clamp | How bright one bounce of light may come back. **Low** clears bright speckles soonest but dulls caustics and highlights a bounce away; **High** is truer, and slower to settle; **Off** holds nothing back: the picture is as bright as the light is, and a speckle from a small bright light may take thousands of samples to even out. | Medium |

## Anti-aliasing {#anti-aliasing}

Raster only: Ray Traced smooths every edge as its samples gather.

| Setting | What it does | Default |
| --- | --- | --- |
| Method | How edges are smoothed once the picture is drawn. **None**: as drawn. **FXAA**: fast, softens every edge in one pass, a little blur on fine detail. **SMAA**: finds the shape of each jagged edge and blends only across it, crisper than FXAA. **TAA**: each frame drawn a fraction of a pixel aside and blended with the frames before, smoothing edges, shimmering highlights and fine detail; it settles while the view is still. | None |
| Multisampling | Finds each pixel's edges from four samples as the picture is drawn. Shown when Method is not TAA, which already smooths those edges. | Off |
| Supersampling | Draws the picture **1.5×** or **2×** as large each way, then filters it down: the cleanest edges, at the square of that the cost. | Off |

## Levels of detail {#levels-of-detail}

Raster only: Ray Traced always draws every model's full shape.

| Setting | What it does | Default |
| --- | --- | --- |
| LOD Bias | How many times larger each model is taken to be on screen as its level of detail is chosen. Above 1 keeps the finer levels further off, for a final render; below 1 brings the coarser ones sooner, for a faster working view; 1 uses each level where its model sets it. 0.25 to 4. | 1 |

## Tone mapping {#tone-mapping}

| Setting | What it does | Default |
| --- | --- | --- |
| Tone Mapper | How the light rendered is brought into the screen's range. **AgX**: a soft, film-like roll-off, bright colors desaturating toward white. **ACES Filmic**: punchy contrast and saturated highlights. **Neutral**: keeps base colors as they are up to the highlights, closest to the material as authored. **Reinhard**: a gentle curve with little added contrast. **Luma preserving**: keeps each color's brightness and hue, and uses an HDR display's headroom for highlights. **None**: light past 1 is clipped, for checking values. | ACES Filmic |

## LUT {#lut}

A color table exported by a grading tool (a `.cube` file you have imported), applied to the picture as shown, after tone mapping.

| Setting | What it does | Default |
| --- | --- | --- |
| Table | The LUT applied: drop one from the Explorer onto the field, or pick one. | None |
| Amount | How much of the table's look: 0% none, 100% all of it. Shown when a table is set. | 100% |

## Exposure {#exposure}

| Setting | What it does | Default |
| --- | --- | --- |
| Mode | **Manual**: the light exposed at the EV100 set, as a camera set by hand. **Automatic**: metered from the picture, weighted to its middle, within the limits and followed at the speeds below, as an eye adapts. | Manual |
| Limit Min | The darkest EV100 Automatic meters to: a darker picture is exposed at this. −10 to 20 EV. Shown when Mode is Automatic. | −4 EV |
| Limit Max | The brightest EV100 Automatic meters to. −10 to 20 EV. Shown when Mode is Automatic. | 18 EV |
| To Brighter | How fast Automatic follows a picture growing brighter. 0.1 (slow) to 20 (all but at once). Shown when Mode is Automatic. | 3 |
| To Darker | How fast Automatic follows a picture growing darker. 0.1 to 20. Shown when Mode is Automatic. | 1 |
| EV100 | The exposure Manual uses: a clear day's sun about 15, an overcast day 12 or 13, a lit room 7 or 8, a street at night 2 or 3. 12.74, where a profile starts, shows the default environment's map as its own values. −10 to 20 EV. Shown when Mode is Manual. | 12.74 EV |
| Compensation | Brightens or darkens either mode, in stops. −6 to +6 EV. | 0 EV |

## Color {#color}

| Setting | What it does | Default |
| --- | --- | --- |
| Contrast | Contrast around middle gray. −1 to 1. | 0 |
| Saturation | 0 gray, 1 as rendered, 2 twice as vivid. 0 to 2. | 1 |
| Hue | Turns every hue by this many degrees. −180° to 180°. | 0° |
| Lift | A tint for the shadows, and how far they are pushed darker or lighter. Drag from the wheel's middle toward a hue (further out is stronger; double-click for none), or use the keys (see [Grading wheels](../panels/properties.md#grading-wheels)); the slider under it is the amount, −1 to 1. Each wheel has its own reset arrow beside its name. | No tint, 0 |
| Gamma | The same for the midtones: the amount makes them flatter or deeper. | No tint, 0 |
| Gain | The same for the highlights. | No tint, 0 |

## White balance {#white-balance}

| Setting | What it does | Default |
| --- | --- | --- |
| Temperature | The white the picture is balanced for, in kelvin. 6500 K is daylight, as rendered; set it lower and the picture comes out cooler, higher and it warms. 2000 K to 15,000 K. | 6500 K |
| Tint | Shifts the white toward green (below 0) or magenta (above). −1 to 1. | 0 |

## Lens {#lens}

| Setting | What it does | Default |
| --- | --- | --- |
| Vignette | Darkens toward the corners: 0 none, 1 black at the corners. 0 to 1. | 0 |
| Softness | 0 a hard edge kept to the corners, 1 a soft falloff from the middle. 0 to 1. Shown when Vignette is above 0. | 0.5 |
| Aberration | Chromatic aberration: red and blue parted toward the edges, as a simple lens does. 0 to 1. | 0 |
| Distortion | Barrel distortion above 0, pincushion below. −1 to 1. | None (0) |
| Sharpen | Sharpens detail by brightness only, bounded by the detail around it so it makes no halos. 0 to 1. | 0 |
| Grain | Film grain, strongest in the midtones. 0 to 1. | 0 |
| Grain Size | The grain's size in pixels. 1 to 4 px. Shown when Grain is above 0. | 1.5 px |

## Bloom {#bloom}

| Setting | What it does | Default |
| --- | --- | --- |
| Amount | How much of the light spreads into a glow around bright things. The light is moved, not added. 0 to 1. | 0 |
| Threshold | Light below this, after exposure, does not glow; 0 (**All light**) lets all light glow, as a lens does. 0 to 10. Shown when Amount is above 0. | All light (0) |
| Spread | How wide the glow spreads: 0 tight, 1 wide. 0 to 1. Shown when Amount is above 0. | 0.7 |
| Tint | The glow's color; white keeps the light's own. Shown when Amount is above 0. | White |

## Depth of field {#depth-of-field}

Both renderers blur through the same lens; the raster view gathers the blur at the quality set, the ray tracer exactly. While it is on, the heading's hover says how the blur is set.

| Setting | What it does | Default |
| --- | --- | --- |
| Enabled | Blurs what is nearer or farther than the focus. | Off |
| Quality | Raster only: the taps the blur is gathered with, and how wide it may be. Shown when Enabled is on. | Medium |
| Mode | **Physical** blurs as a camera lens of the aperture set would; **Manual** by near and far ranges set by hand. Shown when Enabled is on. | Physical |
| Focus | What is in focus: **Auto**, the front of the model; **Focus Point**, each camera's own [focus point](./focus-point.md); **Distance**, the distance set. Shown when Mode is Physical. | Auto |
| Distance | How far along the view the plane in focus is, in the scene's units. 0.05 to 100. Shown when Focus is Distance. | 3 |
| Aperture | The f-stop: lower is wider and blurs more. f/0.7 to f/22. Shown when Mode is Physical. | f/2.0 |
| Near Start | Where the near blur is at its most, along the view. 0.01 to 100. Shown when Mode is Manual. | 1 |
| Near End | Where the near blur has faded to none. 0.01 to 100. Shown when Mode is Manual. | 2.4 |
| Near Blur | The near blur's most, as a share of the picture's height. 0% to 5%. Shown when Mode is Manual. | 1.50% |
| Far Start | Where the far blur begins. 0.01 to 100. Shown when Mode is Manual. | 4 |
| Far End | Where the far blur reaches its most. 0.01 to 100. Shown when Mode is Manual. | 8 |
| Far Blur | The far blur's most, as a share of the picture's height. 0% to 5%. Shown when Mode is Manual. | 1.50% |
| Blades | The aperture's blades, which shape the blur of bright points: **Round**, or 3 to 9 for a polygon. Shown when Enabled is on. | Round |
| Rotation | The polygon's turn. 0° to 180°. Shown when Blades is 3 or more. | 0° |
| Roundness | How round the blades' sides bow: 0 straight, 1 a circle. Shown when Blades is 3 or more. | 0 |
| Squeeze | Squeezes the aperture: above 0 wider than tall, as an anamorphic lens draws bright points. −1 to 1. Shown when Enabled is on. | 0 |
| Cat's Eye | How much the lens barrel cuts the aperture toward the picture's edges, so bright points there come out as a cat's eye. 0 to 1. Shown when Enabled is on. | 0 |

## Render effects {#effects}

[Render effects](../shader-language/render-effects.md) written for the project, drawn over what the 3D View shows (see [Writing your own render effects](../shader-language/render-effects.md)). They are drawn from the top down, each over what the one before it left: those that work over the light before the camera's exposure, those that work over the picture after the look. An effect can also be [drawn in place of](../shader-language/render-effects.md#in-place-of) the ambient occlusion, the bloom or the look: the settings above for that then do nothing.

| Setting | What it does | Default |
| --- | --- | --- |
| Add | Adds an effect after those the look has. Drop one on it from the Explorer or the [Asset Library](../panels/asset-library.md), or press its button to choose one: the project's are on the first tab of the window, and your library's and your plugins' on the second, each copied into the project as it is chosen. The same effect can be added twice, each with settings of its own. | — |
| *An effect's name* | Whether it is drawn. The arrows move it earlier and later, and the bin removes it. | On |
| WGSL | For an effect [written in WGSL](../shader-language/render-effects.md#allow-wgsl) that you have not allowed: **Allow** has it drawn, in every project on this computer. | Left out |
| *Its settings* | What the effect's code declares. Shown while it is on. | As its code says |

An effect whose code has errors draws as it last did, or not at all if it never compiled. One that needs the scene's surfaces — their depth, normals, roughness or occlusion — is left out of the Ray Traced view.

## Keywords {#keywords}

The [global keywords](../shader-language/keywords.md#global) of the project's render effects and material shaders, such as one **Quality** for all of them. Each is set once here for everything the profile draws that has a keyword of its name. A change builds the shaders for it, which takes a moment the first time. The section shows once a source of the project declares one.
