---
title: What a plugin calls
description: "Every function a plugin can call: commands, edits, panels, badges, drawings, files and what it keeps."
sidebar_position: 1
---

What `@sstmf/plugin` gives a plugin by name. The things it reads and changes with them are on the pages after this one. [Write a plugin](../../how-to/write-a-plugin.md) says how to use it.

## log() {#log}

```text
log(...said: unknown[]): void;
```

Writes a line in the editor's Console, under the plugin's name.

## command() {#command}

```text
command<Kind extends keyof MenuThings, Of extends Settings = Record<never, never>>(name: string, run: (things: MenuThings[Kind][], settings: SettingValues<Of>) => unknown, more: CommandMore<Of> & { readonly on: Kind | readonly Kind[]; readonly when?: (things: MenuThings[Kind][]) => boolean; }): void;
```

Adds a command, which runs `run`: to the editor's Plugins menu; or, with `on`, to the right-click menu that things of that kind have in the Explorer, or nodes in the graph, for `run` to be given those it was asked for. With `settings`, the user is asked for them in a dialog first, and `run` is given what they set. The menu says what it does by `about`, and offers it only where `when` says it has something to do. All it changes is one step of undo. One of the same name takes the place of the one before.

```text
command<Of extends Settings = Record<never, never>>(name: string, run: (settings: SettingValues<Of>) => unknown, more?: CommandMore<Of> & { readonly when?: () => boolean; }): void;
```

## settings() {#settings}

```text
settings<Of extends Settings>(of: Of): OwnSettings<Of>;
```

Settings of the plugin itself, which the user finds under it on the Plugins page of Settings: `settings({ unit: { value: 'm', choices: ['m', 'ft'] } })`, read as `.values.unit`. Called again, it takes the place of what there was.

## edit() {#edit}

```text
edit(name: string, change: () => void): Promise<void>;
```

Changes the project: `change` is run at once, and what it changes is done whole or, where something of it cannot be done, not at all. The user undoes it as one step, called `name`. The promise is kept once the editor has done it.

## progress() {#progress}

```text
progress(done: number, total: number): Promise<void>;
```

Says how far a command, an import or a button's work is: `done` of `total`, for the status bar to show, with a Cancel. Write `await progress(done, total)` in a loop that takes long: once the user has cancelled, it throws, as anything asked of the editor does then, and so the command ends.

## panel() {#panel}

```text
panel(name: string, write: (panel: PanelWriter) => void): Panel;
```

Adds a panel, which the Plugins menu opens and the user docks as any other. `write` writes it, a call of what it is given for each row: `panel('Lights', (panel) => panel.text('No lights'))`. It is called whenever the panel is on show and may have changed, so it reads what it shows each time anew. One of the same name takes the place of the one before.

## inProperties() {#inproperties}

```text
inProperties<Kind extends keyof ShownThings>(on: Kind | readonly Kind[], title: string, write: (panel: PanelWriter, thing: ShownThings[Kind]) => void): Sheet;
```

Adds a section in Properties, under a thing's own settings, to things of the kinds given: `write` writes it as it does a panel, given the thing too. One that writes nothing for a thing is not there for it.

## badge() {#badge}

```text
badge<Kind extends keyof ListedThings>(on: Kind | readonly Kind[], said: string, is: (thing: ListedThings[Kind]) => boolean | string): Sheet;
```

Says something of things after their names in the Explorer: `is` is asked of each thing of the kinds given, and what is so of it shows `said`, or the words `is` gives instead: `badge('material', 'Reviewed', (material) => material.kept.get('reviewed', false))`. It is asked again as the project changes. One of the same `said` takes the place of the one before.

## drawOver() {#drawover}

```text
drawOver<Kind extends keyof DrawnOver>(kind: Kind, title: string, write: (drawing: DrawingWriter<DrawnOver[Kind]>, thing: ShownThings[Kind]) => void): Sheet;
```

Draws over the picture of a scene in the 3D View, or over a node's image in the Node View: lines, words and handles to drag, never in a render or an export. `write` draws it, a call of what it is given for each line, given the scene or the node too; it is called whenever one is on show and may have changed. The user hides what is drawn in the view's Gizmos menu.

## sceneTool() {#scenetool}

```text
sceneTool(name: string, tool: SceneTool): void;
```

Adds a tool to the 3D View, a button beside Move, Rotate and Scale: `sceneTool('Put a light', { icon: 'light', press: ({ at, scene }) => … })`. While it is the one in use, what the user presses and drags in the view goes to it, and what it changes from a press to letting go is one step of undo. One of the same name takes the place of the one before.

## show() {#show}

```text
show(...things: Thing<object>[]): Promise<void>;
```

Brings things before the user, as a click on each would: they are picked, so Properties shows them; a material or a scene is opened, a node with its material. Several are of one kind, or nodes of one material.

## showWindow() {#showwindow}

```text
showWindow(name: WindowName): Promise<void>;
```

Brings one of the editor's windows forward, opened where it is not: `showWindow('Console')`.

## openFiles() {#openfiles}

```text
openFiles(...endings: string[]): Promise<NamedFile[]>;
```

Asks the user for files, with names of these endings or of any: `openFiles('csv', 'txt')`. Gives those they chose, and none where they chose none.

## saveFile() {#savefile}

```text
saveFile(name: string, contents: Contents): Promise<boolean>;
```

Asks the user where to keep a file, offered under `name`, and saves it there; whether they did.

## chooseFolder() {#choosefolder}

```text
chooseFolder(): Promise<ChosenFolder | null>;
```

Asks the user for a folder to write files in, and gives it, or null where they chose none: for many files, where `saveFile` would ask for each.

## enginePresets() {#enginepresets}

```text
enginePresets(): Promise<EnginePreset[]>;
```

The engines `material.export` writes files for: those in the Bake dialog's list, by `id` and `name`.

## pictureFile() {#picturefile}

```text
pictureFile(picture: Picture, format: PictureFormat, options?: PictureFileOptions): Promise<PictureFile>;
```

Pixels as a file in one of the formats of an export: `await pictureFile(await map.pixels(2048), 'png16', { holds: 'data' })`.

## readPicture() {#readpicture}

```text
readPicture({ name, bytes }: NamedFile, size?: number): Promise<ReadPicture>;
```

The pixels in a picture file of any kind the editor imports, but a vector image: `size` on the longer side, or its own where that is less.

## ownFile() {#ownfile}

```text
ownFile(path: string): Promise<NamedFile>;
```

A file of the plugin's own folder, by its path there: `await ownFile('stamps/leaf.png')`.

## modelMaker() {#modelmaker}

```text
modelMaker<Of extends Settings>(name: string, settings: Of, make: MakeModel<Of>, more?: MakerMore): ModelMaker<Of>;
```

Adds a kind of model with settings of its own: `modelMaker('Crate', { size: { value: 1, min: 0.1, max: 4 } }, ({ size }) => shapes.box(size).bevelled(0.02))`. The user adds one from the **New** menus of the Explorer and changes its settings in Properties, and `make` is run for each change. The project keeps the model it gave beside the settings: it is not run as a project opens, and the project shows the model without the plugin too.

## importer() {#importer}

```text
importer(endings: string | readonly string[], run: (file: NamedFile, into: Folder | null) => unknown): void;
```

Imports files the editor does not know, by what their names end with: `run` is given each one the user drops on the Explorer or chooses in **Import files…**, and the folder it is for.

## whenDone() {#whendone}

```text
whenDone<What extends keyof DoneWork>(what: What, run: (done: DoneWork[What]) => unknown): () => void;
```

Runs `run` each time the editor has saved the project, exported maps, baked a Model Bake node or rendered a picture: `whenDone('export', ({ material, files }) => log(material.name, files.length))`. Only what went well is told, and not what the plugin had made itself. What the function gives, called, ends it.

## ChosenFolder {#chosenfolder}

A folder the user chose for the plugin to write files in, until the plugin ends. What else is in it the plugin does not see.

| Name | Gives | What it is |
| --- | --- | --- |
| `name` | `string` | Its own name, not where it is. |
| `save(name: string, contents: Contents)` | `Promise<void>` | Writes a file in it, by its name with its ending, in the place of one there of that name. The name can go into folders, which are made: `folder.save('maps/wood.png', bytes)`. |

## Contents {#contents}

```text
type Contents = Uint8Array | string;
```

What is written in a file: bytes, or text, which is written as UTF-8.

## NamedFile {#namedfile}

A file as it is handed over: one the user chose, or one of the plugin's own.

| Name | Gives | What it is |
| --- | --- | --- |
| `name` | `string` |  |
| `bytes` | `Uint8Array<ArrayBuffer>` |  |

## BakedNode {#bakednode}

A Model Bake node was baked.

| Name | Gives | What it is |
| --- | --- | --- |
| `material` | [`Material`](materials.md#material) | The material or subgraph the node is in. |
| `node` | [`GraphNode`](materials.md#graphnode) |  |

## DoneWork {#donework}

What `whenDone` waits for, and what it tells of each.

| Name | Gives | What it is |
| --- | --- | --- |
| `'save'` | [`SavedProject`](#savedproject) |  |
| `'export'` | [`ExportedMaps`](#exportedmaps) |  |
| `'bake'` | [`BakedNode`](#bakednode) |  |
| `'render'` | [`RenderedPicture`](#renderedpicture) |  |

## ExportedMaps {#exportedmaps}

Maps of a material were exported, or what one node gives was saved.

| Name | Gives | What it is |
| --- | --- | --- |
| `material` | [`Material`](materials.md#material) |  |
| `node` | [`GraphNode \| null`](materials.md#graphnode) | The node whose image it was; null for an export of the material's maps. |
| `files` | `readonly string[]` | The files' names, not where they are. |

## RenderedPicture {#renderedpicture}

A camera's picture was rendered and saved, with Render Image.

| Name | Gives | What it is |
| --- | --- | --- |
| `camera` | [`Camera`](scenes.md#camera) |  |
| `file` | `string` | The file's name, not where it is. |
| `width` | `number` |  |
| `height` | `number` |  |

## SavedProject {#savedproject}

The project was saved.

| Name | Gives | What it is |
| --- | --- | --- |
| `file` | `string` | Its file's name, not where it is. |

## Kept {#kept}

What a plugin keeps for this user from one start to the next, whatever project is open: settings of its own, what was done last. Up to 1 MB in all, gone when the plugin is removed.

| Name | Gives | What it is |
| --- | --- | --- |
| `start(all: string \| null)` | `void` | Begins with what was kept, before the plugin's code runs. |
| `get(name: string, otherwise: Value)` | `Value` | What is kept under a name; `otherwise` where nothing is. |
| `set(name: string, value: KeptValue)` | `void` | Keeps a value under a name, in place of the one before. |
| `remove(name: string)` | `void` |  |

## KeptValue {#keptvalue}

```text
type KeptValue = string | number | boolean | null | readonly KeptValue[] | { readonly [name: string]: KeptValue; };
```

Anything written as JSON is.

## DrawnOver {#drawnover}

What can be drawn over, and the points it is drawn by: a scene in the 3D View, a node's image in the Node View.

| Name | Gives | What it is |
| --- | --- | --- |
| `scene` | [`ScenePoint`](sheets.md#scenepoint) |  |
| `node` | [`ImagePoint`](sheets.md#imagepoint) |  |
