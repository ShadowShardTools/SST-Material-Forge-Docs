---
title: Scenes
description: "Scenes with their cameras, environments, models, lights and probes, and every setting of each."
sidebar_position: 6
---

What the Scenes list of the Explorer holds. [Write a plugin](../../how-to/write-a-plugin.md) says how to use it.

## CameraSettings {#camerasettings}

| Name | Gives | What it is |
| --- | --- | --- |
| `inGroup` | [`Entity \| null`](values.md#entity) | The group it is in; null for none. |
| `width` | `number` | The picture's size in pixels: what Render Image writes, and the frame the 3D View shows. |
| `height` | `number` |  |
| `renderer` | `'raster' \| 'raytraced'` |  |
| `mode` | `'orbit' \| 'free'` | How the 3D View moves it: orbiting what it looks at, or flown freely. |
| `fov` | `number` | Its angle of view, top to bottom, in degrees: narrow as a long lens's, wide as a wide one's. |
| `near` | `number` | Its clipping planes, in the scene's units: what is nearer than `near` — a wall the camera stands just behind — or farther than `far` is not drawn. Ray Traced takes the near one; it traces as far as there is. |
| `far` | `number` |  |
| `shadowDistance` | `number \| null` | How far from it directional lights' shadows reach, in the scene's units (a render profile's range): null for its render profile's Shadow Distance. |
| `previewSamples` | `number` | Ray traced, the samples the 3D View's picture gathers through it before it stops: enough to judge by. |
| `renderSamples` | `number` | Ray traced, the samples Render Image gathers for its picture: as many as the finished picture is worth. |
| `denoise` | `boolean` | Ray traced, whether the picture is denoised as it settles. |
| `denoiseQuality` | `'low' \| 'medium' \| 'high'` | Ray traced, which denoising networks it is given: Low never the largest, High the largest from 256 samples. |
| `adaptiveSampling` | `boolean` | Ray traced, whether its pixels stop gathering samples as each is clean enough, the rest going on, and the picture stops once all are: sooner, short of its samples. |
| `adaptiveQuality` | `'low' \| 'medium' \| 'high'` | How clean a pixel is let to stop at: Low soonest, High cleanest. |
| `renderProfile` | `string` | The render profile the picture is shown through, by id: a built-in look or one made in the project. One no longer in the project shows as the default meanwhile, and comes back if the profile does. |
| `view` | [`CameraView \| null`](values.md#cameraview) | Where it stands and looks; null for where a camera starts. |
| `focusPoint` | [`Vec3`](values.md#vec3) | The point depth of field focuses on, in the scene's units, where its render profile focuses on a point: the picture is sharp at its distance along the view. The model's middle to begin with. |
| `environmentId` | `string` | Which of its scene's environments lights its picture, by id; the scene's first where it names none. |
| `litBy` | `'group' \| 'none' \| 'all'` | Which of its scene's lights light it besides: every one, one light group's alone, or none. |
| `lightGroupId` | `string \| null` | The light group that alone lights it while `litBy` is `'group'`, by id, and kept while it is not; null until one is chosen, when every light lights it. |
| `background` | [`CameraBackground`](values.md#camerabackground) | What it shows behind the model. |

## EnvironmentSettings {#environmentsettings}

| Name | Gives | What it is |
| --- | --- | --- |
| `intensityMode` | `'exposure' \| 'lux'` |  |
| `intensity` | `number` | Exposure: the map's values times 2^intensity, in nits. |
| `lux` | `number` | Lux: the illuminance its upper half gives a surface facing up. |
| `mode` | `'color' \| 'map' \| 'procedural'` | How it lights the scene: by `color`, `map` or `sky`. The others are kept while one is in use. |
| `map` | `string` | The map, by id: empty for the default one. In use in Map mode. |
| `color` | [`Color`](values.md#color) | In Color mode, the light all around: a color, as it is picked, at the intensity (a white of 1 is a nit at 0 EV). |
| `sky` | [`SkySettings`](values.md#skysettings) | A sun and sky's settings: in use in Procedural mode. |
| `rotation` | `number` | Turn of the map about the vertical axis, in degrees: for a sun and sky, the sun's compass direction. |
| `fog` | [`FogSettings`](values.md#fogsettings) | The air of the scene: none, a veil by distance, or a medium thinning upward. |
| `inGroup` | [`Entity \| null`](values.md#entity) | The group it is in; null for none. |

## LightSettings {#lightsettings}

| Name | Gives | What it is |
| --- | --- | --- |
| `inGroup` | [`Entity \| null`](values.md#entity) | The group it is in; null for none. |
| `kind` | `'directional' \| 'point' \| 'spot' \| 'area'` |  |
| `position` | [`Vec3`](values.md#vec3) | Where it stands, in the scene's units; a directional light's is only where its gizmo is drawn. |
| `rotation` | [`Vec3`](values.md#vec3) | Its turn in degrees, as a camera's (Y, then X, then Z): it shines along its own −Z. |
| `intensity` | `number` | How bright, in `unit`. |
| `unit` | `'lux' \| 'lumen' \| 'candela' \| 'nits'` |  |
| `temperature` | `number` | Its color as a temperature, in kelvin. |
| `tint` | [`Color`](values.md#color) | A filter over its temperature's color: white lets it all through. |
| `castShadows` | `boolean` |  |
| `angularDiameter` | `number` | A directional light's size in the sky, in degrees across (the sun's is about 0.53): how soft its shadows are. |
| `radius` | `number` | A point or spot light's size (scene units): how soft its shadows and highlights are; 0 for a point. A disc's or tube's radius. |
| `spotShape` | `'cone' \| 'pyramid' \| 'box'` | What a spot shines into. |
| `spotAngle` | `number` | A cone's or pyramid's angle, in degrees across (a pyramid's across its width), and how much of a spot is at full strength, 0 to 100 percent. |
| `innerShare` | `number` |  |
| `aspect` | `number` | A pyramid's width over its height: 1 square, 2 twice as wide as it is high. |
| `shape` | `'rectangle' \| 'disc' \| 'tube'` | An area light's shape, and its size (scene units): a rectangle's width and height, a tube's length (width); a box spot's width and height. |
| `width` | `number` |  |
| `height` | `number` |  |
| `cookie` | `string \| null` | A texture of the project's the light is shaped by (spot, directional, rectangle); null for none. |
| `cookieSize` | `number` | How large one tile of a directional light's cookie is, in the scene's units. |
| `ies` | `string \| null` | An IES profile of the project's the light spreads by (point, spot); null for none. |
| `environmentProjection` | `boolean` | A directional light standing for the environment map's own light, its way taken from it (Environment Projection). |
| `range` | `number` | How far a point's, spot's or area light's light reaches (scene units): it fades smoothly to nothing there, as real-time lights commonly do, so the shape it is drawn as ends where its light does — and the raster view finds which lights reach a part of the screen by it. A directional light has none. |
| `lightLayers` | `number` | The scene's light layers it lights: the models on any of them; a bit a layer. |
| `shadowLayers` | `number` | The layers whose models cast its shadow: the rest let its light through. |
| `shadowDarkness` | `number` | How dark its shadow falls, 0 (none) to 1 (all of its light kept out). |
| `shadowTint` | [`Color`](values.md#color) | The color its shadow is: what of its light the shadowed part keeps, black for none. |
| `shadowDepthBias` | `number` | How far its shadow test keeps clear of the surface it falls on, times the editor's own amount — a texel and a half of its map (Depth Bias), and a texel or so off the surface, more where it turns from the light (Normal Bias): raise them where a surface shadows itself in stripes (acne), lower them where a shadow comes away from what casts it (peter-panning). 1 for each as it was before the settings were. |
| `shadowNormalBias` | `number` |  |
| `shadowResolution` | `number` | How large its shadow map is in the atlas, in texels across; 0 for as its importance gives it (Auto). |
| `contactShadows` | `boolean` | Contact shadows (the render profile's SS-Shadows) from this light: on its own, without a shadow map, where it casts none. |
| `shadowFadeDistance` | `number` | How far from the camera its shadows are drawn (scene units): they fade out over the last tenth of it; 0 for all the way. |
| `diffuseAmount` | `number` | How much of its light a surface's diffuse and its gloss take, 0 to 1: a light that gives no highlight, or only one. |
| `specularAmount` | `number` |  |
| `fogAmount` | `number` | How brightly it lights volumetric fog, times its light, and how dark its shadows fall in it, 0 to 1. |
| `fogShadowDarkness` | `number` |  |
| `barnDoorAngle` | `number` | A rectangle's barn doors: four flaps on its edges, `barnDoorLength` long (scene units), turned `barnDoorAngle` degrees from the way it shines — 90 lies them open, flat with its face, so they hold back nothing. |
| `barnDoorLength` | `number` |  |
| `anchor?` | [`LightAnchor`](values.md#lightanchor) | The point it is anchored to, where it is: its orbit, elevation, roll and distance about the point, which give it its position and rotation; none where it is placed by them alone. |

## ModelSettings {#modelsettings}

| Name | Gives | What it is |
| --- | --- | --- |
| `inGroup` | [`Entity \| null`](values.md#entity) | The group it is in; null for none. |
| `mesh` | [`SceneMesh`](values.md#scenemesh) | A built-in shape, or 'custom' for a model imported into the project. |
| `model` | `string \| null` | The imported model shown, by id — a custom model's; null for a primitive, or a custom model with none chosen. It is shown where its file puts it and as large as the file made it — a street, a room, a chair at a chair's size — its position, turn and scale about the file's origin. |
| `position` | [`Vec3`](values.md#vec3) | Where its middle stands, in the scene's units. |
| `rotation` | [`Vec3`](values.md#vec3) | Its turn about X, then Y, then Z, in degrees. |
| `scale` | [`Vec3`](values.md#vec3) | How large it is along its own X, Y and Z: 1 as its shape is made. Scaled first, then turned, then placed. |
| `allMeshes` | [`MeshSurface`](values.md#meshsurface) | What every mesh of it is dressed in where it sets nothing of its own. |
| `meshes` | [`Readonly<Record<string, MeshOwn>>`](values.md#meshown) | Each mesh's own, by key; a mesh with none is as `allMeshes`, where the file put it. |

## ProbeVolumeSettings {#probevolumesettings}

| Name | Gives | What it is |
| --- | --- | --- |
| `inGroup` | [`Entity \| null`](values.md#entity) | The group it is in; null for none. |
| `position` | [`Vec3`](values.md#vec3) | Its middle, and its size each way. |
| `size` | [`Vec3`](values.md#vec3) |  |
| `mode` | `'detail' \| 'exclude'` |  |
| `spacing` | `number` | A Detail volume's spacing (scene units): its probes no farther apart than this. |

## ReflectionProbeSettings {#reflectionprobesettings}

| Name | Gives | What it is |
| --- | --- | --- |
| `inGroup` | [`Entity \| null`](values.md#entity) | The group it is in; null for none. |
| `shape` | `'box' \| 'sphere' \| 'plane' \| 'custom'` | What it stands for. |
| `reflects` | `'scene' \| 'texture'` | What it reflects (ReflectionSource; showsTexture). |
| `texture` | `string \| null` | The texture it reflects, an environment's map by its id; null for none, and then it reflects nothing. |
| `textureRotation` | `number` | The texture's turn about the world's Y, in degrees, and its values' brightness: times 2^EV, in nits — both as an environment's. |
| `textureExposure` | `number` |  |
| `position` | [`Vec3`](values.md#vec3) | Its middle, and its size each way along its own axes: a box's; a plane's rectangle (X, Z) and the space above it (Y). |
| `size` | [`Vec3`](values.md#vec3) |  |
| `radius` | `number` | A sphere's radius. |
| `outline` | [`readonly OutlinePoint[]`](values.md#outlinepoint) | A custom shape's outline: its corners in turn, either way round, about its middle — its walls between them, straight up and down as far as half its Size's Y each way. Kept whatever its shape, for a return to it. |
| `captureOffset` | [`Vec3`](values.md#vec3) | Where its picture is captured from, from its middle, along its own axes: away from a table or a pillar the middle falls in, the box or sphere it reads by staying where it is. A plane's is above it: where it is seen from best. |
| `rotation` | [`Vec3`](values.md#vec3) | Its box's turn about X, then Y, then Z, in degrees, as a model's: a room not lined up with the scene's axes. |
| `priority` | `number` | Which wins where boxes overlap: the higher; of the same, the smaller box. A corridor's probe over the room's it runs through, say. |
| `edgeFade` | `number` | How far in from its sides it fades out to what is about it (scene units). |
| `resolution` | `64 \| 128 \| 256 \| 512 \| 1024 \| 2048 \| 4096` | Its cube's faces' size, in texels. |
| `intensity` | `number` | How bright what it reflects is, times. |
| `fitToShape` | `boolean` | Whether what it reflects is corrected to the box — the room it stands for — or taken as far off, as an environment is. |
| `near` | `number` | The capture's clipping planes: nothing nearer than `near` or past `far` is in its picture (scene units). |
| `far` | `number` |  |
| `background` | `'environment' \| 'color'` | What its picture shows where no surface is, and the color, for 'color'. |
| `backgroundColor` | [`Color`](values.md#color) |  |
| `shadowDistance` | `number` | How far from its capture point a sun's shadows reach in its picture (scene units), as a render profile's Shadow Distance. |

## SceneGroupSettings {#scenegroupsettings}

| Name | Gives | What it is |
| --- | --- | --- |
| `position` | [`Vec3`](values.md#vec3) |  |
| `rotation` | [`Vec3`](values.md#vec3) |  |
| `scale` | `number` |  |
| `inGroup` | [`Entity \| null`](values.md#entity) | The group it is in; null for none. |
| `category` | `'cameras' \| 'environments' \| 'objects' \| 'lights' \| 'probe-volumes' \| 'reflection-probes'` | The heading it is listed under while it is in no other group. It may hold things of any. |

## RenderProfileSettings {#renderprofilesettings}

| Name | Gives | What it is |
| --- | --- | --- |
| `exposure` | `number` | Exposure compensation in stops, over the camera's exposure. |
| `exposureMode` | `'manual' \| 'automatic'` | How the light is exposed: at an EV100 set (ev100), or one metered from the picture. |
| `ev100` | `number` | Manual: the EV100 the light is exposed at. |
| `autoMinEv` | `number` | Automatic: the darkest and brightest EV100 it meters to — a picture brighter or darker is exposed at the limit. |
| `autoMaxEv` | `number` |  |
| `adaptBrighter` | `number` | Automatic: how fast it follows a picture growing brighter, and darker. |
| `adaptDarker` | `number` |  |
| `toneMapper` | `'aces' \| 'agx' \| 'neutral' \| 'reinhard' \| 'lpm' \| 'none'` |  |
| `temperature` | `number` | The white the picture is balanced for, in kelvin: 6500 is daylight, as rendered; lower is warmer light, so the picture comes out cooler. |
| `tint` | `number` | Green (negative) to magenta (positive), across the temperature's line. |
| `contrast` | `number` | -1 to 1, around middle gray. |
| `saturation` | `number` | 0 is gray, 1 as rendered, 2 twice as vivid. |
| `hue` | `number` | Degrees every hue is turned by. |
| `lift` | [`GradeWheel`](values.md#gradewheel) |  |
| `gamma` | [`GradeWheel`](values.md#gradewheel) |  |
| `gain` | [`GradeWheel`](values.md#gradewheel) |  |
| `lut` | `string` | A color table (an imported `.cube` file, a LutResource) applied to the picture as shown — after tone mapping, as grading tools export them — by id; empty for none. |
| `lutAmount` | `number` | How much of the table's look: 0 none, 1 all of it. |
| `effects` | [`readonly ProfileEffect[]`](values.md#profileeffect) | The effects written for the project, in the order they are drawn. |
| `keywords` | [`KeywordValues`](values.md#keywordvalues) | The global keywords of the project's render effects and material shaders, by name; one left out is as its source starts it. |
| `bloom` | `number` | How much of the light is spread into the glow around bright things: 0 none. Energy is kept, not added. |
| `bloomThreshold` | `number` | Light below this (after exposure) does not glow; 0 lets all light glow, as a lens does. |
| `bloomSpread` | `number` | How wide the glow spreads: 0 tight, 1 wide. |
| `bloomTint` | [`Color`](values.md#color) | The glow's color; white keeps the light's own. |
| `vignette` | `number` | Darkening toward the corners: 0 none, 1 black at the corners. |
| `vignetteSoftness` | `number` | 0 a hard edge kept to the corners, 1 a soft falloff from the middle. |
| `chromaticAberration` | `number` | Red and blue parted toward the edges, as a simple lens does: 0 none. |
| `distortion` | `number` | Barrel (above zero) or pincushion (below) distortion. |
| `grain` | `number` | Film grain, strongest in the midtones: 0 none. |
| `grainSize` | `number` | The grain's size, in pixels. |
| `sharpen` | `number` | Sharpening of detail, by brightness only and bounded by the detail around it, so it makes no halos: 0 none. |
| `depthOfField` | `boolean` | Whether what is nearer or farther than the focus is blurred, as a lens of the f-stop below would. |
| `dofMode` | `'physical' \| 'manual'` | Whether it blurs as a lens does, or by the ranges below. |
| `nearStart` | `number` | Manual: the near blur, most at `nearStart` and none from `nearEnd` on; the far blur, none to `farStart` and most from `farEnd` on — distances along the view, in the view's units — and each one's most, as a share of the picture's height, in percent: as wide on a picture of any size. |
| `nearEnd` | `number` |  |
| `farStart` | `number` |  |
| `farEnd` | `number` |  |
| `nearBlur` | `number` |  |
| `farBlur` | `number` |  |
| `focusMode` | `'auto' \| 'point' \| 'distance'` | What is in focus: the front of the model, each camera's own focus point, or `focusDistance`. |
| `focusDistance` | `number` | How far along the view the plane in focus is, in the view's units, where the focus is a distance. |
| `dofQuality` | `'low' \| 'medium' \| 'high'` | How many samples, and how wide a blur at most, the raster view gathers it with: the ray tracer's is exact. |
| `fStop` | `number` | The aperture as a camera says it: lower is wider, and blurs more. |
| `bokehBlades` | `number` | The aperture's blades, which shape the blur of bright points: 0 round, 3 to 9 a polygon. |
| `bokehRotation` | `number` | The polygon's turn, in degrees. |
| `bladeRoundness` | `number` | How round the polygon's sides bow, 0 straight to 1 a circle: a lens's blades curved, as most are. |
| `bokehSqueeze` | `number` | The aperture squeezed, -1 to 1: positive wider than tall, as an anamorphic lens draws bright points; 0 none. |
| `bokehCatEye` | `number` | How much the lens's barrel cuts the aperture toward the picture's edges, 0 to 1: bright points there come out as a cat's eye, cut on the side away from the middle, as many real lenses draw them; 0 none. |
| `ambientOcclusion` | `boolean` | Ambient occlusion found on screen, from the scene's depth: crevices and contact the materials' own maps do not hold — a model's folds, where displacement meets itself. Raster only: the ray tracer finds occlusion by tracing. |
| `aoRadius` | `number` | How far a surface can hide the sky, in the view's units (a shape of radius 1 is 1). |
| `aoQuality` | `'low' \| 'medium' \| 'high'` | How many directions and steps the occlusion is searched in. |
| `aoDownsample` | `boolean` | Found at half the picture's size and brought up to it: about a quarter of the work, a little softer. |
| `aoIntensity` | `number` | How dark what is hidden gets: 1 as found, more darker. |
| `aoThickness` | `number` | How deep a surface is taken to go behind what the view sees of it: thin, light passes behind it; thick, it hides what is behind. |
| `screenReflections` | `boolean` | Reflections found on screen: what a glossy surface's reflection meets of the model itself, in place of the environment it would otherwise show there. Raster only: the ray tracer finds reflections by tracing. |
| `ssrDistance` | `number` | How far a reflection is followed, in the view's units. |
| `ssrQuality` | `'low' \| 'medium' \| 'high'` | How far a reflection's ray is marched, and at what resolution it is traced. |
| `ssrDownsample` | `boolean` | Traced at half the picture's size whatever the quality, and brought up to it. |
| `indirectLighting` | `boolean` | Indirect light found on screen: the light the model bounces onto itself — a red wall's glow on the floor beside it, light carried into a fold — in place of the environment's from where the model is in the way, bounce after bounce as the frames go by. Raster only: the ray tracer bounces light by tracing. |
| `giDistance` | `number` | How far away a surface can light another, in the view's units (a shape of radius 1 is 1). |
| `giQuality` | `'low' \| 'medium' \| 'high'` | How many directions and steps the bounced light is gathered over. |
| `giDownsample` | `boolean` | Gathered at half the picture's size whatever the quality, and brought up to it. |
| `giIntensity` | `number` | How strong the bounced light is: 1 as found. |
| `giThickness` | `number` | How deep a surface is taken to go behind what the view sees of it, as Occlusion's Thickness. |
| `subsurfaceScattering` | `boolean` | Subsurface light spread under the surface (OpenPBR's subsurface), and light through thin parts, in real time. Raster only: the ray tracer walks the light through the body itself. |
| `sssQuality` | `'low' \| 'medium' \| 'high'` | How many samples the subsurface light is spread with. |
| `shadows` | `boolean` | Shadows from the environment's lights — a sun, softboxes — that the model casts on itself. Raster only: the ray tracer finds them by tracing. |
| `shadowQuality` | `'low' \| 'medium' \| 'high'` | How large the lights' shadow maps are, and how many taps soften their edges. |
| `shadowDistance` | `number` | How far from the camera directional lights' shadows reach (scene units; a shape of radius 1 is 20 cm across that): their cascades are cut from it, or from the scene's far side where that is nearer. |
| `cascadeSplitMode` | `'auto' \| 'manual'` | How the cascades are cut: from the view's depth on a curve (Auto), or at set shares of the shadow distance. |
| `cascadeSplit1` | `number` | Where the first three cascades end, as shares of the shadow distance (Manual), each past the one before. |
| `cascadeSplit2` | `number` |  |
| `cascadeSplit3` | `number` |  |
| `screenShadows` | `boolean` | Screen space shadows (SS-Shadows, contact shadows): a short march from each point toward each light through the view's depth, for the shadows of detail too fine for the lights' maps — a groove's, a pore's, where a part meets another. With Shadows; raster only. |
| `ssShadowLength` | `number` | How far toward the light the march goes, in the scene's units (a shape of radius 1 is 20 cm across that). |
| `ssShadowThickness` | `number` | How deep a surface the march passes behind is taken to be: deeper, and it shadows what lies far behind it. |
| `ssShadowOpacity` | `number` | How dark a contact shadow is, 0 to 1. |
| `ssShadowQuality` | `'low' \| 'medium' \| 'high'` | The march's steps. |
| `microShadows` | `boolean` | Micro shadows: the shadows of a surface's own small detail — its normal map's bumps, its occlusion map's crevices — on the lights, from the maps alone, where no geometry stands to cast them. With Shadows; raster only: the ray tracer shadows what its geometry has. |
| `horizonOcclusion` | `boolean` | Horizon occlusion: reflections a normal map turns below the surface itself faded, where nothing but the surface could be reflected — so crevices and the undersides of bumps do not shine with the sky. Raster only: Ray Traced follows each reflection to what it meets. |
| `horizonOcclusionStrength` | `number` | How strongly they fade: 0 none, more the sooner a reflection dipping below the horizon goes dark. |
| `lightProbes` | `boolean` | Light probes: the scene's light baked at points in its air by the ray tracer — the environment's and every bounce — lighting the models' diffuse in place of the environment alone. Raster only: Ray Traced finds that light by tracing. |
| `lightProbeSampling` | `'pixel' \| 'vertex'` | Where the light probes are read: at each pixel (best), or at each vertex of the models and blended across their triangles — far cheaper, for dense or distant models, the light's detail as fine as the mesh. |
| `reflectionProbes` | `boolean` | Reflection probes: cubes of the scene captured by cameras at boxes placed by hand, reflected inside them in place of the environment alone. Raster only: Ray Traced finds reflections by tracing. |
| `microShadowOpacity` | `number` | How dark they fall, 0 to 1. |
| `traceLightPaths` | [`TraceLightPaths`](values.md#tracelightpaths) | How far Ray Traced follows light, in one: a quality sets the bounces of each kind, glass's crossings and the walk under the skin together; Custom takes the counts below and Subsurface Depth as set. |
| `traceTransmissionQuality` | `'low' \| 'medium' \| 'high'` | How far light is followed inside glass: its internal reflections, and its walk through a medium that scatters. |
| `traceSubsurfaceQuality` | `'low' \| 'medium' \| 'high'` | How far light is followed through the subsurface (OpenPBR's random walk), and how long the walk keeps the medium's own phase. |
| `traceClampQuality` | [`FireflyClamp`](values.md#fireflyclamp) | How bright one bounce of ray traced light may come back before it is held down: fireflies against caustics and highlights. Off holds none down. |
| `traceMaxBounces` | `number` | Bounces a ray traced path may take in all: off surfaces, through glass, off the fog's particles. |
| `traceDiffuseBounces` | `number` | ... of them diffuse — diffuse, fuzz, subsurface — and glossy — the gloss, the coat, a metal. |
| `traceGlossyBounces` | `number` |  |
| `traceTransmissionBounces` | `number` | Times a path may go through glass: into it, and through its surface from within (reflected back in or out). |
| `antiAliasing` | `'none' \| 'fxaa' \| 'smaa' \| 'taa'` | How the raster picture's edges are smoothed once it is drawn. |
| `multisampling` | `boolean` | Whether each pixel's edges are found from four samples (4× multisampling) as the picture is drawn. |
| `renderScale` | `number` | How many times larger than the view the raster picture is drawn, then filtered down to it: supersampling. |
| `lodBias` | `number` | LOD bias: how many times larger each model's size on screen is taken as its level of detail is chosen (render/lod) — above 1 the finer levels are kept further off, below 1 the coarser ones come sooner. Per profile, so a camera's Render Image can draw finer than the 3D View's working look. 1: as each model's screen sizes say. |

## SceneSettings {#scenesettings}

How the 3D Views, and the renders of its cameras, draw a scene; no export or bake changes by them.

| Name | Gives | What it is |
| --- | --- | --- |
| `mapLimit` | [`ViewMapLimitChoice`](values.md#viewmaplimitchoice) | The largest size its 3D Views show a material's maps at: `'auto'`, what the GPU it is open on is given, or 2048, 4096 or 8192. Larger maps are averaged down for the view alone. |
| `streamMaps` | `boolean` | Whether its 3D Views show each material's maps at the size the picture needs, smaller far away; off, at the material's own size. |
| `compressMaps` | `boolean` | Whether its 3D Views hold a material's maps block-compressed once it has not changed for a moment, on a GPU that can. |
| `shadowAtlas` | `'256x256' \| '512x256' \| '512x512' \| '1024x512' \| '1024x1024' \| '2048x1024' \| '2048x2048' \| '4096x2048' \| '4096x4096' \| '8192x4096' \| '8192x8192'` | How large the texture all its shadow maps share is, in the Raster view: width by height. A smaller one takes less GPU memory and gives coarser shadows. |
| `cookieAtlas` | `'256x256' \| '512x256' \| '512x512' \| '1024x512' \| '1024x1024' \| '2048x1024' \| '2048x2048' \| '4096x2048' \| '4096x4096' \| '8192x4096' \| '8192x8192'` | The most room its lights' cookies may take in the texture they share, width by height: where they do not fit, the largest are shown smaller. |
| `reflectionAtlas` | [`ReflectionAtlasChoice`](values.md#reflectionatlaschoice) | The most GPU memory its reflection probes' pictures may take in a 3D View, in megabytes; `'none'` for no limit. |
| `occlusionCulling` | `boolean` | Whether its Raster cameras, and its reflection probes' captures, leave out what is hidden behind other models. |

## RenderAsked {#renderasked}

How a camera's picture is made; what is left out is as the camera has it.

| Name | Gives | What it is |
| --- | --- | --- |
| `width?` | `number` |  |
| `height?` | `number` |  |
| `renderer?` | `'raster' \| 'raytraced'` |  |
| `samples?` | `number` | Ray traced samples for each pixel. |
| `light?` | `boolean` | The light itself, before exposure and color, in place of the picture as it is shown. |

## Camera {#camera}

It is a [`Copyable<CameraSettings>`](#copyable) and has all that one has.

| Name | Gives | What it is |
| --- | --- | --- |
| `render(asked?: RenderAsked)` | [`Promise<ReadPicture>`](files.md#readpicture) | The picture it takes of its scene, as Render Image makes it. |

## Environment {#environment}

It is a [`Copyable<EnvironmentSettings>`](#copyable) and has all that one has.

## Light {#light}

It is a [`Copyable<LightSettings>`](#copyable) and has all that one has.

## Model {#model}

It is a [`Copyable<ModelSettings>`](#copyable) and has all that one has.

## ProbeVolumeThing {#probevolumething}

It is a [`Copyable<ProbeVolumeSettings>`](#copyable) and has all that one has.

## ReflectionProbeThing {#reflectionprobething}

It is a [`Copyable<ReflectionProbeSettings>`](#copyable) and has all that one has.

## SceneGroupThing {#scenegroupthing}

Things of a scene that move, turn and grow as one. What is in it says so by its `inGroup`: this group's id, or null for none.

It is a [`Copyable<SceneGroupSettings>`](#copyable) and has all that one has.

| Name | Gives | What it is |
| --- | --- | --- |
| `prefab` | [`Prefab \| null`](#prefab) | The prefab it was placed from; null for a plain group. |
| `makePrefab(name?: string)` | [`Prefab`](#prefab) | Makes a prefab of what is in it, and it the first placed from that. Cameras and environments are in no prefab. |
| `applyToPrefab()` | `void` | Gives the prefab what is different here, so that every one placed has it. |
| `resetToPrefab()` | `void` | Puts all in it back as the prefab has it. |
| `unpack()` | `void` | Makes it a plain group, that follows the prefab no more. |

## Prefab {#prefab}

Things of a scene kept once, to be placed any number of times. Changed by changing one that is placed, then `applyToPrefab`.

It is a [`Thing<Record<never, never>>`](project.md#thing) and has all that one has.

| Name | Gives | What it is |
| --- | --- | --- |
| `holds` | [`PrefabContent \| null`](values.md#prefabcontent) | What each one placed has in it, about the prefab's own middle; null for one made in this edit. |
| `placed` | [`SceneGroupThing[]`](#scenegroupthing) | The groups placed from it. |
| `place(scene: Scene, settings?: Partial<SceneGroupSettings>, name?: string)` | [`SceneGroupThing`](#scenegroupthing) | Places one in a scene. What is in it can be read once the edit is done. |

## RenderProfile {#renderprofile}

The look a camera is shown through: exposure, color, effects.

It is a [`Copyable<RenderProfileSettings>`](#copyable) and has all that one has.

## LightGroup {#lightgroup}

It is a [`Copyable<AnySettings>`](#copyable) and has all that one has.

| Name | Gives | What it is |
| --- | --- | --- |
| `lights` | [`Things<Light, LightSettings>`](project.md#things) |  |

## Scene {#scene}

A scene: what is in it, and — its `settings` — how the 3D Views draw it.

It is a [`Thing<SceneSettings>`](project.md#thing) and has all that one has.

| Name | Gives | What it is |
| --- | --- | --- |
| `cameras` | [`Things<Camera, CameraSettings>`](project.md#things) |  |
| `environments` | [`Things<Environment, EnvironmentSettings>`](project.md#things) |  |
| `models` | [`Things<Model, ModelSettings>`](project.md#things) |  |
| `lightGroups` | [`Things<LightGroup>`](project.md#things) |  |
| `lights` | [`Light[]`](#light) | The lights of all its groups. |
| `probeVolumes` | [`Things<ProbeVolumeThing, ProbeVolumeSettings>`](project.md#things) |  |
| `reflectionProbes` | [`Things<ReflectionProbeThing, ReflectionProbeSettings>`](project.md#things) |  |
| `groups` | [`Things<SceneGroupThing, SceneGroupSettings>`](project.md#things) | Its groups of things that move together. |

## Copyable {#copyable}

A copy of a thing of a scene, right after it. What is in the copy can be read once the edit is done.

It is a [`Thing<Settings>`](project.md#thing) and has all that one has.

| Name | Gives | What it is |
| --- | --- | --- |
| `duplicate()` | `this` |  |
