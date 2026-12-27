---
title: Values
description: "The smaller values settings are made of: points, colors, choices and the parts of larger settings."
sidebar_position: 7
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

## MaterialShader {#materialshader}

The shader a material is lit by, and what is set of its settings, by id; one left out is as the source starts it.

| Name | Gives | What it is |
| --- | --- | --- |
| `id` | `string` | The custom node file it is written in, by id. |
| `settings` | [`Readonly<Record<string, ParameterValue>>`](#parametervalue) |  |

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
| `shader` | `string` | The custom node file it is written in, by id. |
| `enabled` | `boolean` |  |
| `settings` | [`Readonly<Record<string, EffectSettingValue>>`](#effectsettingvalue) | What is set of its settings, by id; one left out is as the source starts it. |

## TraceLightPaths {#tracelightpaths}

```text
type TraceLightPaths = EffectQuality | 'custom';
```

How far Ray Traced follows light: a quality, or the counts set one by one.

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
type EffectSettingValue = number | boolean | string | Color;
```

A value one of an effect's settings holds: what its source declares it as, a number, a switch, a choice or a color.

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

## BezierHandle {#bezierhandle}

A Bézier handle: an offset from its point, in output UV.

| Name | Gives | What it is |
| --- | --- | --- |
| `x` | `number` |  |
| `y` | `number` |  |
