---
title: Packages and files
description: "Folders and imported files, their import settings, and the pixels and shapes in them."
sidebar_position: 4
---

What the Packages list of the Explorer holds. The settings of a file are its import settings. [Write a plugin](../../how-to/write-a-plugin.md) says how to use it.

## ImportedFile {#importedfile}

An imported file. `settings` are its import settings: how it is read, the file itself as it was imported.

It is a [`Thing<Settings>`](project.md#thing) and has all that one has.

| Name | Gives | What it is |
| --- | --- | --- |
| `mime` | `string` | Its type, as `image/png`. |
| `linked` | `boolean` | Whether it is read from the disk rather than kept in the project; and then, whether it was not found there. |
| `missing` | `boolean` |  |
| `bytes()` | `Promise<Uint8Array>` | The file as it was imported. |
| `replace(name: string, bytes: Uint8Array)` | `Promise<void>` | Puts another file of its kind in its place, as a step of undo of its own: what uses it uses the new one, read by the import settings it has. The ending of the name says what it is. A linked file is kept in the project from then on. |

## TextureSettings {#texturesettings}

| Name | Gives | What it is |
| --- | --- | --- |
| `colorSpace` | `'auto' \| 'srgb' \| 'linear'` | How its values are taken; Auto as its file says (EXR, HDR, float TIFF and a JPEG XL that says so linear, the rest sRGB). |
| `maxSize` | `number` | The largest side it is ever read at, whatever a node asks; 0 for its own. |
| `channels` | `readonly ['r' \| 'g' \| 'b' \| 'a' \| '1-r' \| '1-g' \| '1-b' \| '1-a' \| '0' \| '1', 'r' \| 'g' \| 'b' \| 'a' \| '1-r' \| '1-g' \| '1-b' \| '1-a' \| '0' \| '1', 'r' \| 'g' \| 'b' \| 'a' \| '1-r' \| '1-g' \| '1-b' \| '1-a' \| '0' \| '1', 'r' \| 'g' \| 'b' \| 'a' \| '1-r' \| '1-g' \| '1-b' \| '1-a' \| '0' \| '1']` | Where each of red, green, blue and alpha is read from. |
| `grayChannel` | `'r' \| 'g' \| 'b' \| 'a' \| 'luminance'` | The channel an image of Texture Type Grayscale is held as. |
| `alpha` | `'file' \| 'none' \| 'gray'` | Where its alpha comes from. |
| `fill` | `boolean` | The color under fully clear pixels spread out from the edges. |
| `premultiplied` | `boolean` | Its file's color is multiplied by its alpha (premultiplied), and is divided back out as it is read. |
| `renormalize` | `boolean` | A normal map's normals made one long again after it is resized. |
| `exrLayer` | `string` | The layer of a layered EXR it is read as; '' for its main image (or, a file of layers only, its first). |
| `clampEv` | `number \| null` | An environment map's brightest values held under this many stops over white (0–24); null for none. |
| `environmentMapping` | `'auto' \| 'latlong' \| 'faces' \| 'ball'` | How an environment map is laid out. |
| `cookieEdges` | `'auto' \| 'clamp' \| 'repeat'` | How a cookie meets its edges. |
| `cookieChannel` | [`CookieChannel`](values.md#cookiechannel) | What of a cookie shapes the light. |
| `textureType` | `'texture' \| 'normal' \| 'grayscale' \| 'environment' \| 'cookie'` |  |

## VectorImageSettings {#vectorimagesettings}

| Name | Gives | What it is |
| --- | --- | --- |
| `bounds` | `'viewBox' \| 'drawing'` |  |
| `drawn` | [`SvgBox \| null`](values.md#svgbox) | What is drawn, as measured when Bounds was applied; null where it was not, or nothing is drawn. |
| `padding` | `number` | Room kept about its frame on every side, in percent of the frame's longer side (0–100). |
| `colors` | `'drawn' \| 'mask'` |  |

## FontSettings {#fontsettings}

| Name | Gives | What it is |
| --- | --- | --- |
| `weight` | `number` | 1–1000 (400 regular, 700 bold); 0 for the file's own. |
| `style` | `'auto' \| 'normal' \| 'italic'` |  |

## ModelFileSettings {#modelfilesettings}

| Name | Gives | What it is |
| --- | --- | --- |
| `lods` | `'none' \| 'file' \| 'generate' \| 'fileElseGenerate'` |  |
| `lodLevels` | `number` | How many levels past the full shape are made (1–6). |
| `lodReduction` | `number` | How much each made level takes away from the one before, in percent of its triangles. |
| `lodErrorLimit` | `number` | How far a made level may stray from the full shape, in percent of the part's size: a level that would stray further keeps more triangles. |
| `lodLockBorders` | `boolean` | The open edges of each part (where one material meets another, or the mesh ends) kept as they are, so levels never open cracks there. |
| `lodScreenSizes` | `string` | The screen size below which each level is drawn, in percent of the view's height the part's bounds cover, comma separated, one a level; empty: made from the reduction. |
| `lodCull` | `boolean` | Whether the model is left out altogether — its levels' units, their shadows too — below a screen size. |
| `lodCullBelow` | `number` | The screen size below which it is left out, in percent of the view's height its bounds cover, where it is. |
| `materialImport` | `'none' \| 'create' \| 'remap'` |  |
| `units` | `'file' \| 'mm' \| 'cm' \| 'm' \| 'in' \| 'ft'` |  |
| `scale` | `number` | The real size multiplied by this, after the units: a model made too large or small. |
| `upAxis` | `'file' \| 'z'` |  |
| `weld` | `boolean` | Corners at one place joined into one vertex, so displacement opens no seam: on unless a file's split corners matter. |
| `normals` | `'import' \| 'calculate'` |  |
| `smoothingAngle` | `number` | Calculated normals are smooth across folds shallower than this, in degrees; sharp across deeper ones. |
| `flipV` | `boolean` | Texture coordinates turned upside down, for a file written with V running down. |
| `hardSeams` | `boolean` | Normals made hard wherever the first set of texture coordinates has a seam, so a low poly's shading breaks exactly where its UV islands do — what a map baked onto it expects. Off by default. |
| `slots` | `'file' \| 'one'` |  |
| `normalsWeighting` | `'standard' \| 'area' \| 'angle' \| 'areaAngle'` | How faces are weighed where normals are made: calculated ones, and those at hard UV seams. |
| `smoothAcross` | `'angle' \| 'groups' \| 'groupsOrAngle'` | What calculated normals are smooth across: the smoothing angle, the file's smoothing groups, or groups where a mesh has them. |
| `tangents` | `'calculate' \| 'import'` |  |
| `mainUvSet` | `number` | The set of texture coordinates made the first (from 0): the file's first by default; another swaps places with it. |
| `uvSetsKept` | `'all' \| 'main'` |  |
| `vertexColors` | `boolean` | Whether the file's vertex colors are kept. |
| `meshOrder` | `'file' \| 'name'` |  |
| `importCameras` | `boolean` | Whether the file's cameras and lights are copied into a scene the model is placed in (app/models/sceneImport): off by default. Neither reads the shape otherwise, so neither is in its key. |
| `importLights` | `boolean` |  |
| `quadFaces` | `boolean` |  |
| `generateUvs` | `'off' \| 'missing' \| 'newSet' \| 'replace'` |  |
| `uvAtlasSize` | `number` | The square texture the layout is made for, in texels a side: padding is in its texels. |
| `uvPadding` | `number` | Texels left between charts at that size, so a texture's filtering and its mip levels do not bleed. |
| `uvChartStretch` | `number` | How far a chart may bend from flat before another is begun: lower makes more, flatter charts with less stretch. |
| `uvRotateCharts` | `boolean` | Charts turned to pack tighter. |
| `uvHardEdges` | `boolean` | Charts always cut where the normals break (hard edges), so a map baked onto them has no seam inside a chart. |

## IesProfileSettings {#iesprofilesettings}

| Name | Gives | What it is |
| --- | --- | --- |
| `brightness` | `'light' \| 'file'` |  |
| `turn` | `number` | Degrees about its axis, -180 to 180. |
| `tilt` | `number` | Degrees off its axis, toward the light's right, -180 to 180. |
| `multiplier` | `number` | What the file's light is multiplied by where the brightness is the file's: several lamps, or a lamp of another output. 0 or more. |

## Texture {#texture}

It is a [`ImportedFile<TextureSettings>`](#importedfile) and has all that one has.

| Name | Gives | What it is |
| --- | --- | --- |
| `width` | `number` | Its own size, in pixels; 0 where its file does not say. |
| `height` | `number` |  |
| `pixels(size?: number)` | [`Promise<ReadPicture>`](#readpicture) | Its pixels, read as its import settings say: `size` on its longer side, or its own where that is less. |
| `setPixels(picture: Picture)` | `Promise<void>` | Puts these pixels in place of its file, as `replace` does: bytes are kept as a PNG, floats as an OpenEXR file. |

## VectorImage {#vectorimage}

It is a [`ImportedFile<VectorImageSettings>`](#importedfile) and has all that one has.

## Font {#font}

It is a [`ImportedFile<FontSettings>`](#importedfile) and has all that one has.

| Name | Gives | What it is |
| --- | --- | --- |
| `family` | `string` | What nodes know it by. |

## ModelFile {#modelfile}

A model as imported; a scene's `models` show it.

It is a [`ImportedFile<ModelFileSettings>`](#importedfile) and has all that one has.

| Name | Gives | What it is |
| --- | --- | --- |
| `format` | `string` |  |
| `geometry()` | [`Promise<PlainModel>`](#plainmodel) | Its shape as its import settings make it, at its real size. |
| `setGeometry(model: PlainModel)` | `Promise<void>` | Puts this shape in place of its file, as `replace` does; only for one whose `format` is glb. |

## Lut {#lut}

It is a [`ImportedFile<Record<never, never>>`](#importedfile) and has all that one has.

| Name | Gives | What it is |
| --- | --- | --- |
| `size` | `number` | Cells a side. |

## IesProfile {#iesprofile}

It is a [`ImportedFile<IesProfileSettings>`](#importedfile) and has all that one has.

| Name | Gives | What it is |
| --- | --- | --- |
| `peak` | `number` | Its brightest intensity, in candela, and all its light, in lumens. |
| `lumens` | `number` |  |

## CodeSettings {#codesettings}

What something written in code is set to.

| Name | Gives | What it is |
| --- | --- | --- |
| `source` | `string` |  |

## Code {#code}

Something written in code in the project.

It is a [`Thing<CodeSettings>`](project.md#thing) and has all that one has.

| Name | Gives | What it is |
| --- | --- | --- |
| `source` | `string` | Can be set. Its text. Changed, it is compiled anew, and all that uses it shows it: the editor's Console says what is wrong with it. |

## CustomNode {#customnode}

A custom node, which materials and subgraphs have nodes of.

It is a [`Code`](#code) and has all that one has.

## RenderEffect {#rendereffect}

A render effect, which render profiles draw with: its source starts with `[Effect]`.

It is a [`Code`](#code) and has all that one has.

## MaterialShader {#materialshader}

A material shader, which the materials of a profile are drawn by: its source starts with `[Shader]`.

It is a [`Code`](#code) and has all that one has.

## SharedCode {#sharedcode}

Code the others can include, by its name: `#include "Noise"`.

It is a [`Code`](#code) and has all that one has.

## ShaderSubgraph {#shadersubgraph}

A shader subgraph: a piece of render effects built from nodes, which have nodes of it. It is built in the editor's graph: a plugin can list it, name it and remove it.

It is a [`Thing<Record<never, never>>`](project.md#thing) and has all that one has.

## ProfileInputSettings {#profileinputsettings}

What a profile's input declares: as a material's own does.

| Name | Gives | What it is |
| --- | --- | --- |
| `type` | `'boolean' \| 'float' \| 'vector2' \| 'vector3' \| 'vector4' \| 'matrix2' \| 'matrix3' \| 'matrix4' \| 'enum' \| 'color' \| 'texture' \| 'spline' \| 'text' \| 'svg' \| 'font' \| 'gradient' \| 'material' \| 'subgraph' \| 'model' \| 'button' \| 'structure'` |  |
| `value` | [`InputValue`](values.md#inputvalue) | The value used where nothing is connected; read according to the type. |
| `options?` | `readonly string[]` | Enum inputs: the names to choose between, in order. The value is the index. |
| `mode?` | `'slider'` | Float and vector inputs: set by a slider rather than typed, between `min` and `max`. Absent is Regular. |
| `min?` | `number` |  |
| `max?` | `number` |  |
| `intMode?` | `true` | Float, vector and matrix inputs: whole numbers only — the value rounded, and a Float carried on the integer wire. Absent is not. |
| `keyword?` | `'own' \| 'global'` | Boolean and Enum inputs of a visual graph: a keyword, which the code is compiled again for with only what is chosen in it — `own`, set wherever the effect is used, or `global`, set by the render profile for every source with a keyword of its name. Absent is a value the code reads as it runs. |
| `profile?` | `string` | Material and Subgraph inputs: the profile a material or subgraph must have, or be under, to be chosen — what the input gives, and for a subgraph takes, is that profile's. |
| `fields?` | [`readonly CustomOutput[]`](values.md#customoutput) | Structure inputs: the fields the subgraph takes, each declared as an output is. What is wired to it gives each the field of the same id, else of the same name; one it lacks reads as nothing. |
| `description?` | `string` | What the setting is for: its hover text in the material's Settings, and on the port of a node using the subgraph. |
| `shownWhen?` | [`InputCondition`](values.md#inputcondition) | Shown in Settings only while another input — a Boolean or an Enum — holds one of the values named. |

## ProfileInput {#profileinput}

An input a profile adds to its subgraphs.

It is a [`Thing<ProfileInputSettings>`](project.md#thing) and has all that one has.

## ProfileOutputSettings {#profileoutputsettings}

| Name | Gives | What it is |
| --- | --- | --- |
| `type` | `'boolean' \| 'float' \| 'vector2' \| 'vector3' \| 'vector4' \| 'matrix2' \| 'matrix3' \| 'matrix4' \| 'enum' \| 'color' \| 'texture' \| 'spline' \| 'text' \| 'svg' \| 'font' \| 'gradient' \| 'material' \| 'subgraph' \| 'model' \| 'button' \| 'structure'` |  |

## ProfileOutput {#profileoutput}

An output a profile adds to its materials or subgraphs.

It is a [`Thing<ProfileOutputSettings>`](project.md#thing) and has all that one has.

## ProfileSettings {#profilesettings}

| Name | Gives | What it is |
| --- | --- | --- |
| `parent` | `string` | The id of the profile it is under: a built-in one's — `flat-color`, `simple-pbr`, `openpbr`, `shader` or `subgraph` — or another's of the project. |
| `shader` | `string \| null` | Of one under `shader`: the material shader that draws its materials, whose maps are among its outputs. Given by its id or its name; that of one your plugin brings is copied into the project. |

## Profile {#profile}

A profile made in the project, for materials or subgraphs.

It is a [`Thing<ProfileSettings>`](project.md#thing) and has all that one has.

| Name | Gives | What it is |
| --- | --- | --- |
| `target` | `'material' \| 'subgraph'` |  |
| `inputs` | [`Things<ProfileInput, ProfileInputSettings>`](project.md#things) | What it adds to those of its parent. Only one for subgraphs has inputs. |
| `outputs` | [`Things<ProfileOutput, ProfileOutputSettings>`](project.md#things) |  |

## Folder {#folder}

A package, or a folder in one.

It is a [`Thing<Record<never, never>>`](project.md#thing) and has all that one has.

| Name | Gives | What it is |
| --- | --- | --- |
| `folders` | [`Things<Folder>`](project.md#things) |  |
| `materials` | [`Things<Material>`](project.md#things) |  |
| `subgraphs` | [`Things<Material>`](project.md#things) |  |
| `shaderSubgraphs` | [`Things<ShaderSubgraph>`](project.md#things) |  |
| `contents` | [`Thing<object>[]`](project.md#thing) | Everything in it, whatever it is; what is in its folders is theirs. |

## PictureFileOptions {#picturefileoptions}

How a picture is written as a file.

| Name | Gives | What it is |
| --- | --- | --- |
| `holds?` | `'color' \| 'data' \| 'normals'` | What its numbers are. A color is written as other programs read colors: light in the float formats, sRGB in the others. The numbers of data and of normals are written as they are. A color, where it is not said. |
| `channels?` | `1 \| 3 \| 4` | How many of its channels are written: 1 for red alone, as gray; 3 for no alpha; 4, where it is not said. |
| `quality?` | `number` | For the lossy formats, from 0 to 1: 0.92, where it is not said. |

## PictureFile {#picturefile}

A picture as a file's bytes.

| Name | Gives | What it is |
| --- | --- | --- |
| `ending` | `string` | What a name of such a file ends with, without the dot: `png`. |
| `bytes` | `Uint8Array` |  |

## Picture {#picture}

Pixels, the top row first, four numbers each: red, green, blue and alpha. Bytes are 0 to 255; floats are light, 1 being white.

| Name | Gives | What it is |
| --- | --- | --- |
| `width` | `number` |  |
| `height` | `number` |  |
| `data` | `Uint8Array \| Uint8ClampedArray \| Float32Array` |  |

## ReadPicture {#readpicture}

An image as it was read.

It is a [`Picture`](#picture) and has all that one has.

| Name | Gives | What it is |
| --- | --- | --- |
| `data` | `Float32Array` | 0–1, or past it where the file goes past it. |
| `isLinear` | `boolean` | Whether its numbers are light itself, as in OpenEXR files, rather than encoded for display, as in most. |

## PlainModel {#plainmodel}

A model as plain arrays, in meters, Y up: what plugins read and make.

| Name | Gives | What it is |
| --- | --- | --- |
| `positions` | `Float32Array` | Where each vertex is: x, y, z. |
| `normals?` | `Float32Array` | How each vertex faces: x, y, z. Left out, they are calculated. |
| `uvs?` | `readonly Float32Array[]` | Its sets of texture coordinates, each u, v for every vertex: 0, 0 at an image's bottom left. |
| `colors?` | `Float32Array` | Each vertex's color as painted: red, green, blue, alpha, 0–1. |
| `triangles` | `Uint32Array` | Three vertices for each triangle, by their numbers, counter-clockwise seen from its front. |
| `parts?` | [`readonly ModelPart[]`](#modelpart) | Which triangles are of which mesh and material slot; all of one, where left out. |

## ModelPart {#modelpart}

A run of a model's triangles.

| Name | Gives | What it is |
| --- | --- | --- |
| `mesh` | `string` | The mesh's name. |
| `slot` | `string` | The material slot's name. |
| `start` | `number` | The first triangle, and how many. |
| `count` | `number` |  |
