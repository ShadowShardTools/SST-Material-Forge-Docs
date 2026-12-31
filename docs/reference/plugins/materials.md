---
title: Materials and nodes
description: "Materials, subgraphs, nodes, wires and inputs, as a plugin has them."
sidebar_position: 3
---

A subgraph is a material to a plugin, with the same nodes, wires and inputs. [Write a plugin](../../how-to/write-a-plugin.md) says how to use it.

## MaterialMap {#materialmap}

One of the maps an export of a material makes: a channel of its Output that something is wired to, or an output of its author's own.

| Name | Gives | What it is |
| --- | --- | --- |
| `id` | `string` |  |
| `name` | `string` |  |
| `suffix` | `string` |  |
| `isColor` | `boolean` |  |
| `values` | `1 \| 3 \| 4` |  |
| `pixels(size?: number)` | [`Promise<ReadPicture>`](files.md#readpicture) | The finished map, `size` on its longer side, with the material's inputs as they are set. |

## OutputPort {#outputport}

It is a [`Port`](#port) and has all that one has.

| Name | Gives | What it is |
| --- | --- | --- |
| `channel(channel: PortChannel)` | [`OutputPort`](#outputport) | One channel of it, for a wire to carry in place of all of them. |
| `to` | [`InputPort[]`](#inputport) | The inputs it is wired to, whichever channel their wires carry. |
| `pixels(size?: number)` | [`Promise<ReadPicture>`](files.md#readpicture) | What it gives as an image, `size` on its longer side, with the material's inputs as they are set. |
| `wireTo(input: InputPort)` | `void` | Wires it to an input, in place of what was wired there. |

## InputPort {#inputport}

It is a [`Port`](#port) and has all that one has.

| Name | Gives | What it is |
| --- | --- | --- |
| `from` | [`OutputPort \| null`](#outputport) | The output wired to it; null with none. |
| `wireFrom(output: OutputPort)` | `void` | Wires an output to it, in place of what was wired here. |
| `unwire()` | `void` | Takes away the wire that ends here. |

## NodeSettings {#nodesettings}

The settings of each node the editor has, by the name the node menu gives it: in the types authors have, filled from the node definitions.

## NodeName {#nodename}

```text
type NodeName = keyof NodeSettings | (string & {});
```

The name of a node: one the editor has, or a custom node's.

## SettingsOf {#settingsof}

```text
type SettingsOf<Name extends NodeName> = Name extends keyof NodeSettings ? NodeSettings[Name] : AnySettings;
```

What a node of a name can be set to: a custom node to anything, which the editor checks.

## NodeValue {#nodevalue}

```text
type NodeValue = ParameterValue;
```

What a node's setting can hold: a number, a choice, a color, a curve.

## GraphNode {#graphnode}

It is a [`Thing<Settings>`](project.md#thing) and has all that one has.

| Name | Gives | What it is |
| --- | --- | --- |
| `bake()` | `Promise<void>` | Bakes a Model Bake node, as its Bake button does. The promise is kept once its maps are there. |
| `type` | `string` | Its type, as the project's file names it; `name` is what the node menu calls it. |
| `at` | [`Place`](project.md#place) | Can be set. Where it stands in the graph. |
| `exposed` | `readonly string[]` | Can be set. The settings shown as inputs, by their names; set it to show others. |
| `inputs` | [`InputPort[]`](#inputport) | Its ports: of one just added, known once its edit is done. |
| `outputs` | [`OutputPort[]`](#outputport) |  |
| `output(name?: string)` | [`OutputPort`](#outputport) | One of its outputs, by the name it shows; its first with none given. |
| `input(name?: string)` | [`InputPort`](#inputport) | One of its inputs, by the name it shows; its first with none given. A setting's is named as the setting. |
| `remove()` | `void` | Its wires go with it. |

## Nodes {#nodes}

The nodes of a graph.

It is a [`Things<GraphNode>`](project.md#things) and has all that one has.

| Name | Gives | What it is |
| --- | --- | --- |
| `add(type: Name, settings?: Partial<SettingsOf<Name>>, at?: Place)` | [`GraphNode<SettingsOf<Name>>`](#graphnode) | Adds a node of a type, by the name the node menu gives it. With no place, it is placed by its wires. |
| `addInput(input: MaterialInput, at?: Place)` | [`GraphNode`](#graphnode) | Adds an Input node, which gives one of the material's inputs. |
| `ofType(type: Name)` | [`GraphNode<SettingsOf<Name>>[]`](#graphnode) | Those of a type, by the name the node menu gives it or the file's. |

## InputSettings {#inputsettings}

The four numbers an input holds, and what it holds that is no number: a texture, a gradient, a text.

| Name | Gives | What it is |
| --- | --- | --- |
| `type` | `'boolean' \| 'float' \| 'vector2' \| 'vector3' \| 'vector4' \| 'matrix2' \| 'matrix3' \| 'matrix4' \| 'enum' \| 'color' \| 'texture' \| 'spline' \| 'text' \| 'svg' \| 'font' \| 'gradient' \| 'material' \| 'subgraph' \| 'model' \| 'button' \| 'structure'` |  |
| `value` | [`InputValue`](values.md#inputvalue) | The value used where nothing is connected; read according to the type. |
| `options?` | `readonly string[]` | Enum inputs: the names to choose between, in order. The value is the index. |
| `group?` | `string` | Id of the group this input is filed under, or absent for none. A material with four settings needs no headings; one with twenty is unusable without them. The group itself lives on the graph — see `GraphInputGroup`. |
| `mode?` | `'slider'` | Float and vector inputs: set by a slider rather than typed, between `min` and `max`. Absent is Regular. |
| `min?` | `number` |  |
| `max?` | `number` |  |
| `intMode?` | `true` | Float, vector and matrix inputs: whole numbers only — the value rounded, and a Float carried on the integer wire. Absent is not. |
| `keyword?` | `'own' \| 'global'` | Boolean and Enum inputs of a visual graph: a keyword, which the code is compiled again for with only what is chosen in it — `own`, set wherever the effect is used, or `global`, set by the render profile for every source with a keyword of its name. Absent is a value the code reads as it runs. |
| `profile?` | `string` | Material and Subgraph inputs: the profile a material or subgraph must have, or be under, to be chosen — what the input gives, and for a subgraph takes, is that profile's. |
| `fields?` | [`readonly CustomOutput[]`](values.md#customoutput) | Structure inputs: the fields the subgraph takes, each declared as an output is. What is wired to it gives each the field of the same id, else of the same name; one it lacks reads as nothing. |
| `description?` | `string` | What the setting is for: its hover text in the material's Settings, and on the port of a node using the subgraph. |
| `shownWhen?` | [`InputCondition`](values.md#inputcondition) | Shown in Settings only while another input — a Boolean or an Enum — holds one of the values named. |
| `current` | [`InputValue \| null`](values.md#inputvalue) |  |

## MaterialInput {#materialinput}

An input of a material: `settings` say how it is declared, `current` among them what the material sets it to; null puts it back to its default.

It is a [`Thing<InputSettings>`](project.md#thing) and has all that one has.

## NoteSettings {#notesettings}

Where a group or a comment stands in the graph, and its color.

| Name | Gives | What it is |
| --- | --- | --- |
| `bounds` | [`Rect`](values.md#rect) |  |
| `color` | `'red' \| 'green' \| 'blue' \| 'slate' \| 'yellow' \| 'orange' \| 'purple'` |  |

## GraphNote {#graphnote}

A group, which frames nodes under a title, or a comment. Its `name` is what is written on it.

It is a [`Thing<NoteSettings>`](project.md#thing) and has all that one has.

## Groups {#groups}

The groups of a graph.

It is a [`Things<GraphNote, NoteSettings>`](project.md#things) and has all that one has.

| Name | Gives | What it is |
| --- | --- | --- |
| `around(nodes: readonly GraphNode[], name: string, settings?: Partial<Pick<NoteSettings, 'color'>>)` | [`GraphNote`](#graphnote) | Adds a group that stands around these nodes of the material. |

## PresetSettings {#presetsettings}

What a preset sets each input to, by the input's `id`; one it does not name goes to its default.

| Name | Gives | What it is |
| --- | --- | --- |
| `inputs` | [`Readonly<Record<string, InputValue>>`](values.md#inputvalue) |  |

## Preset {#preset}

A preset of a material: a named set of what its inputs are set to.

It is a [`Thing<PresetSettings>`](project.md#thing) and has all that one has.

| Name | Gives | What it is |
| --- | --- | --- |
| `apply()` | `void` | Sets the material's inputs to what it says. |

## Presets {#presets}

The presets of a material.

It is a [`Things<Preset, PresetSettings>`](project.md#things) and has all that one has.

| Name | Gives | What it is |
| --- | --- | --- |
| `add(name: string, settings?: PresetSettings)` | [`Preset`](#preset) | Adds one of what the inputs are set to now, or to what `settings` says. |

## MaterialSettings {#materialsettings}

The size of a material's own images, each way, how finely each of their values is held, and what it sets of the material shader of its profile.

| Name | Gives | What it is |
| --- | --- | --- |
| `width` | `number` |  |
| `height` | `number` |  |
| `precision` | `'byte' \| 'half' \| 'float32'` |  |
| `shaderSettings` | [`ShaderSettings \| null`](values.md#shadersettings) | The value of each setting of the shader's, by its id; null for a material whose profile is of none. |

## Material {#material}

A material, or a subgraph.

It is a [`Thing<MaterialSettings>`](project.md#thing) and has all that one has.

| Name | Gives | What it is |
| --- | --- | --- |
| `nodes` | [`Nodes`](#nodes) |  |
| `inputs` | [`Things<MaterialInput, InputSettings>`](project.md#things) | What the material can be set to from outside. |
| `inputValues` | [`Record<string, InputValue>`](values.md#inputvalue) | What its inputs are set to, by their ids: as a preset has it. |
| `presets` | [`Presets`](#presets) |  |
| `preset` | [`Preset \| null`](#preset) | The preset applied last, though inputs may have been set otherwise since; null for none. |
| `variantOf` | [`Material \| null`](#material) | The material it is a variant of; null for one that is none. A variant has that one's nodes and inputs, and what each input is set to there, but for what is set in it: `variant.inputs[0].set({ current: … })`, or null to follow again. |
| `variants` | [`Material[]`](#material) | The variants made of it, not those made of them. |
| `addVariant(name: string)` | [`Material`](#material) | Makes a variant of it, in its folder. |
| `groups` | [`Groups`](#groups) | Its groups and its comments. |
| `comments` | [`Things<GraphNote, NoteSettings>`](project.md#things) |  |
| `maps()` | [`Promise<MaterialMap[]>`](#materialmap) | The maps an export of it makes: those something is wired to. |
| `export({ presets, ...options }?: MaterialExport)` | [`Promise<NamedFile[]>`](calls.md#namedfile) | Its maps as finished files, named, packed and written as the Bake dialog does it for an engine, and the document some engines read beside them: `await material.export({ engine: 'godot', size: 2048 })`. |
| `path` | `string` | Its folders and package, from the outside in: `Package/Folder/Name`. |

## Port {#port}

A port of a node.

| Name | Gives | What it is |
| --- | --- | --- |
| `node` | [`GraphNode`](#graphnode) |  |
| `name` | `string` | The name it shows. |
