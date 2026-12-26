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
command(name: string, run: () => unknown): void;
```

Adds a command, which runs `run`: to the editor's Plugins menu; or, with `on`, to the right-click menu that things of that kind have in the Explorer, or nodes in the graph, for `run` to be given those it was asked for. One of the same name takes the place of the one before.

```text
command<Kind extends keyof MenuThings>(name: string, run: (things: MenuThings[Kind][]) => unknown, about: { readonly on: Kind | readonly Kind[]; }): void;
```

## edit() {#edit}

```text
edit(name: string, change: () => void): Promise<void>;
```

Changes the project: `change` is run at once, and what it changes is done whole or, where something of it cannot be done, not at all. The user undoes it as one step, called `name`. The promise is kept once the editor has done it.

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
openFiles(...endings: string[]): Promise<ChosenFile[]>;
```

Asks the user for files, with names of these endings or of any: `openFiles('csv', 'txt')`. Gives those they chose, and none where they chose none.

## saveFile() {#savefile}

```text
saveFile(name: string, contents: Uint8Array | string): Promise<boolean>;
```

Asks the user where to keep a file, offered under `name`, and saves it there; whether they did.

## importer() {#importer}

```text
importer(endings: string | readonly string[], run: (file: ChosenFile, into: Folder | null) => unknown): void;
```

Imports files the editor does not know, by what their names end with: `run` is given each one the user drops on the Explorer or chooses in **Import files…**, and the folder it is for.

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

## ChosenFile {#chosenfile}

A file the user chose.

| Name | Gives | What it is |
| --- | --- | --- |
| `name` | `string` |  |
| `bytes` | `Uint8Array` |  |

## DrawnOver {#drawnover}

What can be drawn over, and the points it is drawn by: a scene in the 3D View, a node's image in the Node View.

| Name | Gives | What it is |
| --- | --- | --- |
| `scene` | [`ScenePoint`](sheets.md#scenepoint) |  |
| `node` | [`ImagePoint`](sheets.md#imagepoint) |  |
