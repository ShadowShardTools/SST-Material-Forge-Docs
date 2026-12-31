---
title: The project
description: "The open project as a plugin reads it, and what everything in it has: a name, settings, a way to change them."
sidebar_position: 2
---

`project` is the open project. What is said here of a thing is true of everything in it. [Write a plugin](../../how-to/write-a-plugin.md) says how to use it.

## ListedThings {#listedthings}

The kinds of things the Explorer lists, and what each is.

| Name | Gives | What it is |
| --- | --- | --- |
| `'package'` | [`Folder`](files.md#folder) |  |
| `'folder'` | [`Folder`](files.md#folder) |  |
| `'material'` | [`Material`](materials.md#material) |  |
| `'subgraph'` | [`Material`](materials.md#material) |  |
| `'shader subgraph'` | [`ShaderSubgraph`](files.md#shadersubgraph) |  |
| `'custom node'` | [`CustomNode`](files.md#customnode) |  |
| `'render effect'` | [`RenderEffect`](files.md#rendereffect) |  |
| `'material shader'` | [`MaterialShader`](files.md#materialshader) |  |
| `'shared code'` | [`SharedCode`](files.md#sharedcode) |  |
| `'profile'` | [`Profile`](files.md#profile) |  |
| `'prefab'` | [`Prefab`](scenes.md#prefab) |  |
| `'texture'` | [`Texture`](files.md#texture) |  |
| `'vector image'` | [`VectorImage`](files.md#vectorimage) |  |
| `'font'` | [`Font`](files.md#font) |  |
| `'model file'` | [`ModelFile`](files.md#modelfile) |  |
| `'lut'` | [`Lut`](files.md#lut) |  |
| `'ies profile'` | [`IesProfile`](files.md#iesprofile) |  |
| `'scene'` | [`Scene`](scenes.md#scene) |  |
| `'camera'` | [`Camera`](scenes.md#camera) |  |
| `'environment'` | [`Environment`](scenes.md#environment) |  |
| `'model'` | [`Model`](scenes.md#model) |  |
| `'light group'` | [`LightGroup`](scenes.md#lightgroup) |  |
| `'light'` | [`Light`](scenes.md#light) |  |
| `'probe volume'` | [`ProbeVolumeThing`](scenes.md#probevolumething) |  |
| `'reflection probe'` | [`ReflectionProbeThing`](scenes.md#reflectionprobething) |  |
| `'scene group'` | [`SceneGroupThing`](scenes.md#scenegroupthing) |  |
| `'render profile'` | [`RenderProfile`](scenes.md#renderprofile) |  |

## MenuThings {#menuthings}

The kinds of things with a right-click menu, which commands can be about.

It is a [`ListedThings`](#listedthings) and has all that one has.

| Name | Gives | What it is |
| --- | --- | --- |
| `'node'` | [`GraphNode`](materials.md#graphnode) |  |

## ShownThings {#shownthings}

The kinds of things Properties shows.

It is a [`MenuThings`](#menuthings) and has all that one has.

| Name | Gives | What it is |
| --- | --- | --- |
| `'input'` | [`MaterialInput`](materials.md#materialinput) |  |

## Place {#place}

```text
type Place = readonly [x: number, y: number];
```

## Thing {#thing}

Anything of the project.

| Name | Gives | What it is |
| --- | --- | --- |
| `id` | `string` |  |
| `kind` | `'project' \| 'package' \| 'folder' \| 'material' \| 'subgraph' \| 'shader subgraph' \| 'custom node' \| 'render effect' \| 'material shader' \| 'shared code' \| 'profile' \| 'prefab' \| 'texture' \| 'vector image' \| 'font' \| 'model file' \| 'lut' \| 'ies profile' \| 'node' \| 'wire' \| 'input' \| 'group' \| 'comment' \| 'preset' \| 'profile input' \| 'profile output' \| 'scene' \| 'camera' \| 'environment' \| 'model' \| 'light group' \| 'light' \| 'probe volume' \| 'reflection probe' \| 'render profile' \| 'scene folder' \| 'scene group'` |  |
| `exists` | `boolean` | Whether it is still there. |
| `name` | `string` | Can be set. |
| `settings` | [`Settings`](values.md#settings) | What is set of it, under the names the project's file has for them. Set one to change it. |
| `set(given: Partial<Settings>)` | `void` | Sets several settings at once. |
| `kept` | [`ThingKept`](values.md#thingkept) | What the plugin keeps of it in the project: `material.kept.set('reviewed', true)`. |
| `remove()` | `void` | Takes it out of the project, with what is in it. |
| `is(other: Thing<object>)` | `boolean` |  |
| `whenChanged(listener: (by: ChangedBy) => void)` | `() => void` | Calls `listener` each time it changed; the function returned ends it. |

## Things {#things}

The things of one kind in another, as they stood when it was asked for: a list like any, which one more can be added to.

It is a `Array<Of>` and has all that one has.

| Name | Gives | What it is |
| --- | --- | --- |
| `add(name: string, settings?: Partial<Settings>)` | `Of` | Makes one more, set as a new one is but for `settings`. |

## Project {#project}

The open project.

| Name | Gives | What it is |
| --- | --- | --- |
| `kept` | [`ThingKept`](values.md#thingkept) | What the plugin keeps in the project, of no one thing in it: `project.kept.set('client', 'Harbor')`. |
| `packages` | [`Things<Folder>`](#things) |  |
| `materials` | [`Material[]`](materials.md#material) | Every one there is, whatever folder it is in; and so the lists after it. |
| `subgraphs` | [`Material[]`](materials.md#material) |  |
| `shaderSubgraphs` | [`ShaderSubgraph[]`](files.md#shadersubgraph) |  |
| `textures` | [`Texture[]`](files.md#texture) |  |
| `vectorImages` | [`VectorImage[]`](files.md#vectorimage) |  |
| `fonts` | [`Font[]`](files.md#font) |  |
| `modelFiles` | [`ModelFile[]`](files.md#modelfile) |  |
| `luts` | [`Lut[]`](files.md#lut) |  |
| `iesProfiles` | [`IesProfile[]`](files.md#iesprofile) |  |
| `customNodes` | [`CustomNode[]`](files.md#customnode) |  |
| `renderEffects` | [`RenderEffect[]`](files.md#rendereffect) |  |
| `materialShaders` | [`MaterialShader[]`](files.md#materialshader) |  |
| `sharedCode` | [`SharedCode[]`](files.md#sharedcode) |  |
| `profiles` | [`Profile[]`](files.md#profile) |  |
| `prefabs` | [`Prefab[]`](scenes.md#prefab) |  |
| `scenes` | [`Scene[]`](scenes.md#scene) |  |
| `renderProfiles` | [`Things<RenderProfile, RenderProfile['settings']>`](#things) |  |
| `openMaterial` | [`Material \| null`](materials.md#material) | The material or subgraph the user has open; null with none. |
| `openScene` | [`Scene`](scenes.md#scene) | The scene a new 3D View shows. A project always has one. |
| `addMaterial(name: string, into?: Folder \| null)` | [`Material`](materials.md#material) | Makes a material: in a folder, or where the Explorer would put one. |
| `addProfile(name: string, settings?: Partial<ProfileSettings> & { target?: 'material' \| 'subgraph'; }, into?: Folder \| null)` | [`Profile`](files.md#profile) | Makes a profile, for materials unless `target` or the parent says otherwise. It adds nothing until given `outputs`. |
| `addCustomNode(name: string, source: string, into?: Folder \| null)` | [`CustomNode`](files.md#customnode) | Makes a custom node of its source; its name is what the Explorer calls it. |
| `addRenderEffect(name: string, source: string, into?: Folder \| null)` | [`RenderEffect`](files.md#rendereffect) | Makes a render effect of its source, for a render profile's `effects`. |
| `addMaterialShader(name: string, source: string, into?: Folder \| null)` | [`MaterialShader`](files.md#materialshader) | Makes a material shader of its source, for a profile's `shader`. |
| `addSharedCode(name: string, source: string, into?: Folder \| null)` | [`SharedCode`](files.md#sharedcode) | Makes shared code of its source, for the others' to include by its name. |
| `importFile(name: string, bytes: Uint8Array, into?: Folder \| null)` | [`Promise<ImportedFile \| Code \| Material \| ShaderSubgraph \| Profile>`](files.md#importedfile) | Imports a file, as one dropped on the Explorer is: its name says what it is, so give it its ending. It goes in `into` or in its kind's own folder, as a step of undo of its own. |
| `addTexture(name: string, picture: Picture, into?: Folder \| null)` | [`Promise<Texture>`](files.md#texture) | Adds pixels as a texture: bytes are kept as a PNG, floats as an OpenEXR file. |
| `addModelFile(name: string, model: PlainModel, into?: Folder \| null)` | [`Promise<ModelFile>`](files.md#modelfile) | Adds a model file of these vertices and triangles; a scene's `models` show it. |
| `pickedNodes` | [`GraphNode[]`](materials.md#graphnode) | The nodes picked in the open material. |
| `picked` | [`Thing[]`](#thing) | What is picked in the Explorer or a 3D View. |
| `whenChanged(listener: (changed: Thing[], by: ChangedBy) => void)` | `() => void` | Calls `listener` with the things that changed, once for each edit, and with who changed them: `'user'`, `'me'` for this plugin itself, or `'plugin'` for another. One that changes the project in answer leaves what it did itself alone, or it answers itself without end. The function returned ends it. |

## AnySettings {#anysettings}

```text
type AnySettings = Record<string, any>;
```

A node's settings are of whatever its type has; what each may be, the editor checks.
