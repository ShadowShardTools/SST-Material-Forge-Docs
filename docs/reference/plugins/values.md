---
title: Values
description: "The smaller values settings are made of: points, colors, choices and the parts of larger settings."
sidebar_position: 8
---

What the settings on the pages before this one are made of. [Write a plugin](../../how-to/write-a-plugin.md) says how to use it.

## CommandMore {#commandmore}

What a command is besides its name and what it runs.

| Name | Gives | What it is |
| --- | --- | --- |
| `about?` | `string` | What it does, in a line: told in the menu. |
| `settings?` | `Of` | What the user is asked for in a dialog each time before it runs, by the names it is given them by. From the command line they are given as options. |

## EnginePreset {#enginepreset}

One of the engines in the Bake dialog's list: the app's own, those of the studio's preset file and those plugins bring.

| Name | Gives | What it is |
| --- | --- | --- |
| `id` | `string` |  |
| `name` | `string` |  |

## MaterialExport {#materialexport}

How a material's maps are written as files.

| Name | Gives | What it is |
| --- | --- | --- |
| `engine?` | `string` | The engine that reads them, by its id or its name: which files it wants, what each holds and in which format. Every map in a file of its own, where it is left out. |
| `size?` | `number` | The longer side of each file, a multiple of 64 up to 8192: 2048, where it is not said. |
| `format?` | `'png8' \| 'png16' \| 'jpeg' \| 'webp' \| 'tga' \| 'tiff8' \| 'tiff16' \| 'exr16' \| 'exr32' \| 'hdr' \| 'jxl8' \| 'jxl16' \| 'jxl32' \| 'jxl8-lossy' \| 'jxl16-lossy' \| 'jxl32-lossy' \| 'dds' \| 'dds-bc1' \| 'dds-bc3' \| 'dds-bc4' \| 'dds-bc5' \| 'dds-bc6h' \| 'dds-bc7' \| 'ktx2' \| 'ktx2-bc1' \| 'ktx2-bc3' \| 'ktx2-bc4' \| 'ktx2-bc5' \| 'ktx2-bc6h' \| 'ktx2-bc7'` | One format for all of them, in place of the engine's own; PNG with 8 bits where there is no engine either. |
| `normals?` | `'opengl' \| 'directx'` | Which way the green of a normal map goes: up in `opengl`, down in `directx`. As the engine's preset says, or `opengl`. |
| `quality?` | `number` | For the lossy formats, from 0 to 1: 0.92, where it is not said. |
| `presets?` | [`readonly Preset[]`](materials.md#preset) | Presets of the material, for the files of each; as its inputs are set, where it is left out. |

## OwnSettings {#ownsettings}

Settings of the plugin itself, which the user finds under it on the Plugins page of Settings. They are kept from one start to the next.

| Name | Gives | What it is |
| --- | --- | --- |
| `values` | [`SettingValues<Of>`](#settingvalues) | What each is set to now: `settings.values.unit`. |
| `set(name: Name, value: SettingValues<Of>[Name])` | `void` |  |
| `whenChanged(listener: () => void)` | `() => void` | Calls `listener` each time one is set, by the user or the plugin; the function returned ends it. |

## ChoiceSetting {#choicesetting}

One of a list of names, or of pairs of a value and its name.

It is a [`Called`](#called) and has all that one has.

| Name | Gives | What it is |
| --- | --- | --- |
| `value` | `string` |  |
| `choices` | [`readonly (string \| Choice)[]`](sheets.md#choice) |  |

## ColorSetting {#colorsetting}

It is a [`Called`](#called) and has all that one has.

| Name | Gives | What it is |
| --- | --- | --- |
| `value` | [`Color`](#color) |  |

## NumberSetting {#numbersetting}

It is a [`Called`](#called) and has all that one has.

| Name | Gives | What it is |
| --- | --- | --- |
| `value` | `number` |  |

## Setting {#setting}

```text
type Setting = NumberSetting | SwitchSetting | ChoiceSetting | TextSetting | ColorSetting;
```

Something the user sets: `value` is what it starts as, which says what kind of setting it is.

## Settings {#settings}

```text
type Settings = Readonly<Record<string, Setting>>;
```

Settings by the names the code has for them.

## SettingValues {#settingvalues}

```text
type SettingValues<Of extends Settings> = { readonly [Name in keyof Of]: Of[Name]['value'] extends boolean ? boolean : Of[Name]['value'] extends number ? number : Of[Name]['value'] extends string ? string : Color; };
```

What settings are set to, by the same names.

## SwitchSetting {#switchsetting}

It is a [`Called`](#called) and has all that one has.

| Name | Gives | What it is |
| --- | --- | --- |
| `value` | `boolean` |  |

## TextSetting {#textsetting}

A line of text.

It is a [`Called`](#called) and has all that one has.

| Name | Gives | What it is |
| --- | --- | --- |
| `value` | `string` |  |

## ThingKept {#thingkept}

What the plugin keeps of a thing, in the project: saved with it, copied with it, undone as any edit, and seen by no other plugin. It stays in the project where the plugin is not. Up to 1 MB of each thing; of a node, keep it with its material.

| Name | Gives | What it is |
| --- | --- | --- |
| `get(name: string, otherwise: Value)` | `Value` | What is kept under a name; `otherwise` where nothing is. |
| `set(name: string, value: KeptValue)` | `void` | Keeps a value under a name, in place of the one before; inside an edit. |
| `remove(name: string)` | `void` | Keeps nothing under a name any more; inside an edit. |

## Color {#color}

Linear 0..1 RGB triplet used by color parameters.

| Name | Gives | What it is |
| --- | --- | --- |
| `r` | `number` |  |
| `g` | `number` |  |
| `b` | `number` |  |

## Called {#called}

| Name | Gives | What it is |
| --- | --- | --- |
| `label?` | `string` | What it is called, where the name it has in the code is not what the user should read. |
| `tip?` | `string` | What it does, said while the pointer rests on it. |

## ParameterValue {#parametervalue}

```text
type ParameterValue = number | boolean | string | Color | Gradient | ToneCurves | Spline | SplineSet | readonly CustomOutput[] | readonly number[];
```

Any value a node parameter can hold.

## InputValue {#inputvalue}

The four numbers behind an input's default, whatever its type shows.

| Name | Gives | What it is |
| --- | --- | --- |
| `x` | `number` |  |
| `y` | `number` |  |
| `z` | `number` |  |
| `w` | `number` |  |
| `texture?` | `string` | Texture inputs: the imported texture chosen for them, if any. |
| `spline?` | [`Spline`](#spline) | Spline inputs: the curve, drawn in the input's own small editor. |
| `svg?` | `string` | SVG inputs: the imported drawing chosen, by resource id. |
| `font?` | `string` | Font inputs: the family chosen, an imported one or a generic. |
| `text?` | `string` | Text inputs: the string, for the text nodes exposing their Text to it. |
| `gradient?` | [`Gradient`](#gradient) | Gradient inputs: the ramp, for the nodes exposing a gradient to it. |
| `matrix?` | `readonly number[]` | Matrix inputs: sixteen numbers, a 4 × 4 by rows; a 2 × 2 or 3 × 3 uses its top left corner. Absent is the identity. |
| `material?` | `string` | Material inputs: the material chosen for them, by resource id. |
| `subgraph?` | `string` | Subgraph inputs: the subgraph chosen for them, by resource id. |
| `model?` | `string` | Model inputs: the model chosen for them, by resource id. A Button input has no field here, nor anywhere: it holds nothing, so a press of it moves no setting, no preset and no save. |

## CustomOutput {#customoutput}

An output an author declares: a name, a type and a slot on the graph's Output node. A material's own outputs are these, exported beside its channels; a subgraph's are these too, and become the ports of every node using it. Same list, same node stack, same editor in Properties — only what may be declared differs, which is the node's to say. The record lives here, below the graph model and the nodes alike, since both hold it.

| Name | Gives | What it is |
| --- | --- | --- |
| `id` | `string` |  |
| `name` | `string` |  |
| `type` | `'boolean' \| 'float' \| 'vector2' \| 'vector3' \| 'vector4' \| 'matrix2' \| 'matrix3' \| 'matrix4' \| 'enum' \| 'color' \| 'texture' \| 'spline' \| 'text' \| 'svg' \| 'font' \| 'gradient' \| 'material' \| 'subgraph' \| 'model' \| 'button' \| 'structure'` |  |
| `intMode?` | `true` | Whole numbers only, for the types with an Int mode; a Float so is an integer port. |
| `fields?` | [`readonly CustomOutput[]`](#customoutput) | A Structure output's fields, each declared as an output is; none for any other type. |
| `shaderMap?` | [`ShaderMapOutput`](#shadermapoutput) | Which of its material shader's maps it fills, where the shader of the material's profile declares it. |
| `holds?` | `'color' \| 'normal' \| 'tangent' \| 'data'` | What that map holds, as its shader says: how a file it is written to is kept. Values as they are, where it says nothing. |

## InputCondition {#inputcondition}

An input shown while `input`, a Boolean (0 off, 1 on) or an Enum (a choice's index), holds one of `values`.

| Name | Gives | What it is |
| --- | --- | --- |
| `input` | `string` |  |
| `values` | `readonly number[]` |  |

## Rect {#rect}

| Name | Gives | What it is |
| --- | --- | --- |
| `x` | `number` |  |
| `y` | `number` |  |
| `width` | `number` |  |
| `height` | `number` |  |

## ShaderSettings {#shadersettings}

```text
type ShaderSettings = Readonly<Record<string, ParameterValue>>;
```

What a render effect or a material shader is set to, by setting; one left out is as its source starts it.

## CookieChannel {#cookiechannel}

```text
type CookieChannel = 'color' | GrayChannel;
```

What of a cookie shapes the light: its color, or one channel as gray.

## SvgBox {#svgbox}

```text
type SvgBox = readonly [x: number, y: number, width: number, height: number];
```

A box in a drawing's own units: left, top, width, height.

## Entity {#entity}

```text
type Entity = string;
```

What a thing in the world is known by: the id it is saved with.

## CameraView {#cameraview}

Where a camera stands and the point it looks at, which it turns about; a free camera's turn about its line of sight too (`roll`, degrees, none where missing), which an orbit has none of.

| Name | Gives | What it is |
| --- | --- | --- |
| `position` | [`Vec3`](#vec3) |  |
| `target` | [`Vec3`](#vec3) |  |
| `roll?` | `number` |  |

## Vec3 {#vec3}

```text
type Vec3 = readonly [number, number, number];
```

Three numbers — a point or a direction, x, y and z, a turn about each in degrees, or a factor along each.

## CameraBackground {#camerabackground}

```text
type CameraBackground = { readonly kind: 'environment'; } | { readonly kind: 'color'; readonly color: Color; readonly alpha: number; };
```

What a camera shows behind the model: its environment, as it lights it, or a color, in the picture as it is picked, through any alpha down to none: a picture of the model alone.

## SkySettings {#skysettings}

A sun and sky worked out from the air they shine through, rather than photographed: an environment whose Mode is Procedural is lit by these. The sky's turn, and so the sun's compass direction, is the environment's Rotation, which turns it at once; these make the sky anew.

| Name | Gives | What it is |
| --- | --- | --- |
| `sunElevation` | `number` | How high the sun stands, in degrees above the horizon: below it, twilight and then night. |
| `turbidity` | `number` | How hazy the air is: 1 air alone, a deep blue sky; about 2.5 a clear day; 10 a thick haze. |
| `groundColor` | [`Color`](#color) | The ground below the horizon, as it is picked (display-encoded): what it reflects back up into the sky. |
| `sunSize` | `number` | The sun's width, in degrees: 0.53 as it is; wider for softer shadows, its light the same. |

## FogSettings {#fogsettings}

| Name | Gives | What it is |
| --- | --- | --- |
| `mode` | `'off' \| 'linear' \| 'height'` |  |
| `colorMode` | `'environment' \| 'constant'` | Its light: the environment's, tinted by `color`; or `color` as it is. |
| `color` | [`Color`](#color) |  |
| `maxOpacity` | `number` | The most it veils, 0 to 1: so the model is never lost in it. Linear, and Height not volumetric. |
| `start` | `number` |  |
| `depth` | `number` |  |
| `falloff` | `'linear' \| 'quadratic' \| 'inverse-quadratic'` |  |
| `distance` | `number` | How far light goes in it at Base Height before 63% of it is gone, in the scene's units. |
| `baseHeight` | `number` |  |
| `heightFalloff` | `number` | How far above Base Height it thins by e; 0 for even all the way up. |
| `maxDistance` | `number` | How far from the camera it reaches: past it, the air is clear (and the sky shows through as far as that). |
| `anisotropy` | `number` | How its particles lean the light they scatter: 0 every way alike, toward 1 on ahead (a glow about each light). |
| `volumetric` | `boolean` | Lit as a volume: shadowed by the model, with shafts of its lights; the ray tracer follows light through it. |
| `quality` | `'low' \| 'medium' \| 'high'` | How finely the raster view's volume is divided. |

## LightAnchor {#lightanchor}

A light anchored to a point: placed by how it is turned about the point rather than by its own position and rotation — its orbit about the up (degrees, 0 in front of the point, on its +Z side; 90 on its right, +X), its elevation over the level (90 straight above, −90 straight below), how far from the point it stands and its roll about the way it shines — and always aimed at the point. The point is where the anchor keeps it, or a model's middle where it names one (`modelId`), following the model as it is moved; turned as the model is turned too where its up is the model's (`up`). The anchor gives the light its position and rotation, which the light keeps as any light does: the rest of the editor reads those and never the anchor. A light moved another way while anchored — dragged, typed — gives its anchor new numbers from where it is moved to, so the two always agree.

| Name | Gives | What it is |
| --- | --- | --- |
| `point` | [`Vec3`](#vec3) | The point it turns about, in the scene's units: its model's middle where it has one, as it was last read. |
| `modelId` | `string \| null` | The scene's model whose middle the point follows; null for the point itself. |
| `orbit` | `number` |  |
| `elevation` | `number` |  |
| `roll` | `number` |  |
| `distance` | `number` |  |
| `up` | `'world' \| 'model'` | The up it orbits about: the scene's, or its model's own, turned as the model is. |

## SceneMesh {#scenemesh}

```text
type SceneMesh = ScenePrimitive | 'custom';
```

What a model is: one of the primitives, or custom — a model imported into the project, its `model` (none chosen yet, nothing shown).

## MeshSurface {#meshsurface}

What a mesh of a model is dressed in: the material on it — on every slot without one of its own — and on its slots by name, how the material repeats across it and how far its height pushes it out, the scene's light layers it is on, and whether light probes are placed about it.

| Name | Gives | What it is |
| --- | --- | --- |
| `materialId` | `string \| null` | The material on it — on every slot without one of its own; null for none, the plain default. |
| `slotMaterials` | `Readonly<Record<string, string>>` | The materials on its slots, by slot name, each over `materialId` there; an empty id for none, over one the mesh has. |
| `slotLooks` | [`Readonly<Record<string, SlotLook>>`](#slotlook) | How the material lies on its slots, by slot name: what a slot sets of its own, over the mesh's own look. |
| `tiling` | [`UvPair`](#uvpair) | How many times the material repeats across it, along U and along V. |
| `offset` | [`UvPair`](#uvpair) | How far the material is slid across it, along U and along V, in repeats of it. |
| `displacement` | `number` |  |
| `subdivision` | `number` | How many times its triangles are split in four, where its material is tessellated. |
| `subdivisionKind` | `'flat' \| 'smooth'` |  |
| `lightLayers` | `number` | The scene's light layers it is on: lit by the lights of any of them, casting their shadows. |
| `noProbes` | `boolean` | No light probes placed about it: it still lights and shadows what is about it as any mesh does. |

## MeshOwn {#meshown}

A mesh's own: where it is moved to from where the file put it, and what it sets of its surface over its model's `allMeshes`.

It is a [`Partial<MeshSurface>`](#meshsurface) and has all that one has.

| Name | Gives | What it is |
| --- | --- | --- |
| `position?` | [`Vec3`](#vec3) | How far it is moved, in its model's own space; turned and scaled about its own middle. |
| `rotation?` | [`Vec3`](#vec3) |  |
| `scale?` | [`Vec3`](#vec3) |  |

## OutlinePoint {#outlinepoint}

```text
type OutlinePoint = readonly [number, number];
```

A custom shape's corner: across (its X) and deep (its Z) from the probe's middle, along its own axes (scene units).

## GradeWheel {#gradewheel}

A grading wheel: a tint, as a color whose hue and strength are what it pushes toward, and an amount.

| Name | Gives | What it is |
| --- | --- | --- |
| `color` | [`Color`](#color) | White is no tint. |
| `amount` | `number` | -1 to 1: darker or lighter (Lift, Gain), or flatter or deeper (Gamma). |

## ProfileEffect {#profileeffect}

An effect a render profile draws with: a source of the project's headed [Effect], and how the profile sets it.

| Name | Gives | What it is |
| --- | --- | --- |
| `shader` | `string` | The render effect it is, by id. |
| `enabled` | `boolean` |  |
| `settings` | [`Readonly<Record<string, EffectSettingValue>>`](#effectsettingvalue) | What is set of its settings, by id; one left out is as the source starts it. |

## KeywordValues {#keywordvalues}

```text
type KeywordValues = Readonly<Record<string, number>>;
```

What the keywords of a source are set to, by name: a choice by its place, a bool as 1 or 0. One left out is as it starts.

## TraceLightPaths {#tracelightpaths}

```text
type TraceLightPaths = EffectQuality | 'custom';
```

How far Ray Traced follows light: a quality, or the counts set one by one.

## FireflyClamp {#fireflyclamp}

```text
type FireflyClamp = EffectQuality | 'off';
```

How bright one bounce of ray traced light may come back: held to a quality's limit — the lowest first, as the qualities come — or, last, not held at all.

## ViewMapLimitChoice {#viewmaplimitchoice}

```text
type ViewMapLimitChoice = 'auto' | number;
```

A scene's map limit: `'auto'`, or a size a side.

## ReflectionAtlasChoice {#reflectionatlaschoice}

```text
type ReflectionAtlasChoice = keyof typeof REFLECTION_ATLAS_LIMITS;
```

## PrefabContent {#prefabcontent}

What a prefab is: things kept once in the project, to be placed in its scenes any number of times. They stand in a space of the prefab's own, about its middle, and a thing in no group of the prefab's is in none. A group placed from another prefab names that one, as it would in a scene. Cameras are not held: a scene always has one of its own, set to its environments and its light groups. Nor are environments, which light a whole scene.

| Name | Gives | What it is |
| --- | --- | --- |
| `groups` | [`readonly SceneGroup[]`](#scenegroup) |  |
| `models` | [`readonly SceneModel[]`](#scenemodel) |  |
| `lights` | [`readonly SceneLight[]`](#scenelight) |  |
| `volumes` | [`readonly ProbeVolume[]`](#probevolume) |  |
| `probes` | [`readonly ReflectionProbe[]`](#reflectionprobe) |  |

## Gradient {#gradient}

A color gradient with any number of stops (at least one). Stops are kept in the order they were added, so an editor's selection survives one stop being dragged past another; readers sort with `sortedStops`.

| Name | Gives | What it is |
| --- | --- | --- |
| `stops` | [`readonly GradientStop[]`](#gradientstop) |  |
| `interpolation?` | `'linear' \| 'smooth' \| 'constant' \| 'spline'` | Linear when absent. |

## ToneCurves {#tonecurves}

```text
type ToneCurves = Readonly<Record<ToneChannel, readonly CurvePoint[]>>;
```

## Spline {#spline}

A curve through a list of points. Points are kept in the order they were added rather than sorted, because the order *is* the curve: a path that doubles back is a path, and sorting one by x would straighten it out. That is the same reason a gradient keeps its stops unsorted, and the reason an editor's selection survives a drag. Closed joins the last point back to the first, which makes a loop rather than a stroke that happens to end where it started: the join is smooth, and a scatter spaced along it comes out evenly all the way round.

| Name | Gives | What it is |
| --- | --- | --- |
| `points` | [`readonly SplinePoint[]`](#splinepoint) |  |
| `closed?` | `boolean` | Open when absent. |

## SplineSet {#splineset}

Several curves drawn in one node, as the Path tool of a drawing program makes them: each its own curve, open or closed, all edited in the same Node View. An object rather than a bare list, because a list is already what a node's declared outputs are stored as.

| Name | Gives | What it is |
| --- | --- | --- |
| `paths` | [`readonly Spline[]`](#spline) |  |

## ShaderMapOutput {#shadermapoutput}

An output of a material's as one of its shader's maps.

| Name | Gives | What it is |
| --- | --- | --- |
| `place` | [`ShaderMap`](#shadermap) |  |
| `unwired` | `readonly number[]` | What the map is with nothing wired to it, RGBA. |
| `standsFor?` | `string` | The standard channel its shader says it is, by id. |
| `shownWhen?` | [`readonly ShaderSettingIs[]`](#shadersettingis) | The settings of the shader it is there for, while each is set so. |

## SlotLook {#slotlook}

What a slot sets of its look itself; the rest is its model's.

| Name | Gives | What it is |
| --- | --- | --- |
| `tiling` | [`UvPair`](#uvpair) |  |
| `offset` | [`UvPair`](#uvpair) |  |
| `displacement` | `number` |  |
| `subdivision` | `number` | How many times it is split in four where its material is tessellated, and how. |
| `subdivisionKind` | `'flat' \| 'smooth'` |  |

## UvPair {#uvpair}

```text
type UvPair = readonly [number, number];
```

Two numbers along a model's texture coordinates: U across, V up.

## EffectSettingValue {#effectsettingvalue}

```text
type EffectSettingValue = number | boolean | string | Color | Gradient | ToneCurves;
```

A value one of an effect's settings holds: what its source declares it as, a number, a switch, a choice, a color, a gradient or a curve.

## SceneGroup {#scenegroup}

Things of a scene that move, turn and grow as one. They keep places of their own in the scene, as things in no group do; a group that is moved carries them along, and one of them moved alone stays in it. An environment stands nowhere, so it is in a group to be kept with the rest, and is as it was wherever that goes.

It is a [`GroupPlace`](#groupplace) and has all that one has.

| Name | Gives | What it is |
| --- | --- | --- |
| `id` | `string` |  |
| `name` | `string` |  |
| `category` | `'cameras' \| 'environments' \| 'objects' \| 'lights' \| 'probe-volumes' \| 'reflection-probes'` | The heading it is listed under while it is in no other group. It may hold things of any. |
| `prefab?` | [`Entity`](#entity) | The prefab it was placed from, and follows; none for a group of the user's own making. |

## SceneModel {#scenemodel}

One of a scene's models: what a material is shown on — a built-in shape, or a model imported into the project — and where it stands and how it is turned. Its meshes each have their own place about where the file put them, their own materials, light layers and probes (`meshes`, by key), over what every mesh of it starts with (`allMeshes`). A scene holds any number, drawn together in the 3D View; a new scene starts with one.

It is a [`Groupable`](#groupable) and has all that one has.

| Name | Gives | What it is |
| --- | --- | --- |
| `id` | `string` |  |
| `name` | `string` |  |
| `mesh` | [`SceneMesh`](#scenemesh) | A built-in shape, or 'custom' for a model imported into the project. |
| `model` | `string \| null` | The imported model shown, by id — a custom model's; null for a primitive, or a custom model with none chosen. It is shown where its file puts it and as large as the file made it — a street, a room, a chair at a chair's size — its position, turn and scale about the file's origin. |
| `position` | [`Vec3`](#vec3) | Where its middle stands, in the scene's units. |
| `rotation` | [`Vec3`](#vec3) | Its turn about X, then Y, then Z, in degrees. |
| `scale` | [`Vec3`](#vec3) | How large it is along its own X, Y and Z: 1 as its shape is made. Scaled first, then turned, then placed. |
| `allMeshes` | [`MeshSurface`](#meshsurface) | What every mesh of it is dressed in where it sets nothing of its own. |
| `meshes` | [`Readonly<Record<string, MeshOwn>>`](#meshown) | Each mesh's own, by key; a mesh with none is as `allMeshes`, where the file put it. |

## SceneLight {#scenelight}

It is a [`Groupable`](#groupable) and has all that one has.

| Name | Gives | What it is |
| --- | --- | --- |
| `id` | `string` |  |
| `name` | `string` |  |
| `kind` | `'directional' \| 'point' \| 'spot' \| 'area'` |  |
| `position` | [`Vec3`](#vec3) | Where it stands, in the scene's units; a directional light's is only where its gizmo is drawn. |
| `rotation` | [`Vec3`](#vec3) | Its turn in degrees, as a camera's (Y, then X, then Z): it shines along its own −Z. |
| `intensity` | `number` | How bright, in `unit`. |
| `unit` | `'lux' \| 'lumen' \| 'candela' \| 'nits'` |  |
| `temperature` | `number` | Its color as a temperature, in kelvin. |
| `tint` | [`Color`](#color) | A filter over its temperature's color: white lets it all through. |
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
| `shadowTint` | [`Color`](#color) | The color its shadow is: what of its light the shadowed part keeps, black for none. |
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
| `anchor?` | [`LightAnchor`](#lightanchor) | The point it is anchored to, where it is: its orbit, elevation, roll and distance about the point, which give it its position and rotation; none where it is placed by them alone. |
| `origin?` | [`SceneOrigin`](#sceneorigin) | Where it was copied from, where it is a copy of a model file's light. |

## ProbeVolume {#probevolume}

A box of the scene's (world-aligned, scene units) where the probes are placed as it asks.

It is a [`Groupable`](#groupable) and has all that one has.

| Name | Gives | What it is |
| --- | --- | --- |
| `id` | `string` |  |
| `name` | `string` |  |
| `position` | [`Vec3`](#vec3) | Its middle, and its size each way. |
| `size` | [`Vec3`](#vec3) |  |
| `mode` | `'detail' \| 'exclude'` |  |
| `spacing` | `number` | A Detail volume's spacing (scene units): its probes no farther apart than this. |

## ReflectionProbe {#reflectionprobe}

A box of the scene's (world-aligned, scene units) whose reflections a cube captured at its middle stands for.

It is a [`Groupable`](#groupable) and has all that one has.

| Name | Gives | What it is |
| --- | --- | --- |
| `id` | `string` |  |
| `name` | `string` |  |
| `shape` | `'box' \| 'sphere' \| 'plane' \| 'custom'` | What it stands for. |
| `reflects` | `'scene' \| 'texture'` | What it reflects (ReflectionSource; showsTexture). |
| `texture` | `string \| null` | The texture it reflects, an environment's map by its id; null for none, and then it reflects nothing. |
| `textureRotation` | `number` | The texture's turn about the world's Y, in degrees, and its values' brightness: times 2^EV, in nits — both as an environment's. |
| `textureExposure` | `number` |  |
| `position` | [`Vec3`](#vec3) | Its middle, and its size each way along its own axes: a box's; a plane's rectangle (X, Z) and the space above it (Y). |
| `size` | [`Vec3`](#vec3) |  |
| `radius` | `number` | A sphere's radius. |
| `outline` | [`readonly OutlinePoint[]`](#outlinepoint) | A custom shape's outline: its corners in turn, either way round, about its middle — its walls between them, straight up and down as far as half its Size's Y each way. Kept whatever its shape, for a return to it. |
| `captureOffset` | [`Vec3`](#vec3) | Where its picture is captured from, from its middle, along its own axes: away from a table or a pillar the middle falls in, the box or sphere it reads by staying where it is. A plane's is above it: where it is seen from best. |
| `rotation` | [`Vec3`](#vec3) | Its box's turn about X, then Y, then Z, in degrees, as a model's: a room not lined up with the scene's axes. |
| `priority` | `number` | Which wins where boxes overlap: the higher; of the same, the smaller box. A corridor's probe over the room's it runs through, say. |
| `edgeFade` | `number` | How far in from its sides it fades out to what is about it (scene units). |
| `resolution` | `64 \| 128 \| 256 \| 512 \| 1024 \| 2048 \| 4096` | Its cube's faces' size, in texels. |
| `intensity` | `number` | How bright what it reflects is, times. |
| `fitToShape` | `boolean` | Whether what it reflects is corrected to the box — the room it stands for — or taken as far off, as an environment is. |
| `near` | `number` | The capture's clipping planes: nothing nearer than `near` or past `far` is in its picture (scene units). |
| `far` | `number` |  |
| `background` | `'environment' \| 'color'` | What its picture shows where no surface is, and the color, for 'color'. |
| `backgroundColor` | [`Color`](#color) |  |
| `shadowDistance` | `number` | How far from its capture point a sun's shadows reach in its picture (scene units), as a render profile's Shadow Distance. |

## GradientStop {#gradientstop}

One color of a gradient at a position in [0, 1].

| Name | Gives | What it is |
| --- | --- | --- |
| `position` | `number` |  |
| `color` | [`Color`](#color) |  |
| `alpha?` | `number` | Opacity in [0, 1]; opaque when absent. |

## CurvePoint {#curvepoint}

Tone curves, as the Curves node holds them: one curve for all channels and one for each of red, green and blue. Each maps an input value (x) to an output (y), both 0 to 1 across the editor's square; a curve's first and last points sit on its left and right edges, so it spans the whole input range.

| Name | Gives | What it is |
| --- | --- | --- |
| `x` | `number` |  |
| `y` | `number` |  |

## SplinePoint {#splinepoint}

One control point of a spline, in output UV with **y down** — the frame the shaders and every gizmo work in. `width` scales the stroke where the curve passes through this point, so a ribbon can taper without needing a second curve to describe its edge. One means the node's own Width; absent means one.

| Name | Gives | What it is |
| --- | --- | --- |
| `x` | `number` |  |
| `y` | `number` |  |
| `width?` | `number` |  |
| `height?` | `number` | How high the curve stands where it passes through this point, for the nodes that read a height off it (2D Spline Render's Height output). One is full height; absent means one. |
| `in?` | [`BezierHandle`](#bezierhandle) | Bézier handles, as offsets from the point: where the curve arrives from (`in`) and leaves towards (`out`). Read only by the Bézier interpolation; absent, the point is given smooth handles worked out from its neighbours, so switching to Bézier keeps the curve's shape until a handle is dragged. |
| `out?` | [`BezierHandle`](#bezierhandle) |  |

## ShaderMap {#shadermap}

```text
type ShaderMap = `shaderColor${number}` | `shaderVector${number}` | `shaderValue${number}`;
```

## ShaderSettingIs {#shadersettingis}

A setting of a shader that holds one of `values`, as text; `start` is what it holds where the material does not set it.

| Name | Gives | What it is |
| --- | --- | --- |
| `setting` | `string` |  |
| `values` | `readonly string[]` |  |
| `start` | `string` |  |

## GroupPlace {#groupplace}

Where a group stands, how it is turned — about X, then Y, then Z, in degrees, as a model — and how large it is, the same each way.

| Name | Gives | What it is |
| --- | --- | --- |
| `position` | [`Vec3`](#vec3) |  |
| `rotation` | [`Vec3`](#vec3) |  |
| `scale` | `number` |  |

## Groupable {#groupable}

A thing that can be put in a group: a model, a camera, an environment, a light, a probe volume, a reflection probe, or another group.

| Name | Gives | What it is |
| --- | --- | --- |
| `inGroup` | [`Entity \| null`](#entity) | The group it is in; null for none. |
| `prefabThing?` | [`Entity`](#entity) | The thing of a prefab that this is there, in a group placed from that prefab. |

## SceneOrigin {#sceneorigin}

Where a scene's camera, light or light group came from, where it is a copy of one of a model file's (the model's Scene settings: Import cameras, Import lights): the imported model (`model`, its resource id), the scene's model it was placed with (`sceneModel`), and which of the file's it is (`source`: `camera:<n>`, `light:<n>`, or `lights` for the group its lights went into). Adding them again replaces the copies of the same origin rather than adding more. Saved with the thing only where it has one: an older version of the editor reads the thing and lets its origin go, and adding them again then adds copies beside it.

| Name | Gives | What it is |
| --- | --- | --- |
| `model` | `string` |  |
| `sceneModel` | `string` |  |
| `source` | `string` |  |

## BezierHandle {#bezierhandle}

A Bézier handle: an offset from its point, in output UV.

| Name | Gives | What it is |
| --- | --- | --- |
| `x` | `number` |  |
| `y` | `number` |  |
