---
title: Panels and drawings
description: "What a panel, a section in Properties and a drawing over a view are written with."
sidebar_position: 6
---

What `panel`, `inProperties` and `drawOver` hand to the function that writes them. [Write a plugin](../../how-to/write-a-plugin.md) says how to use it.

## DrawingWriter {#drawingwriter}

Draws over a view: a call for each thing drawn, a later one over the ones before.

| Name | Gives | What it is |
| --- | --- | --- |
| `line(points: readonly Point[], { color, width, closed }?: LineLook)` | `void` | A line from point to point. |
| `label(at: Point, said: string, { color }?: Pick<LineLook, 'color'>)` | `void` | Words beside a point. |
| `handle(name: string, at: Point, move: (to: Point) => unknown, { color, along }?: HandleLook<Point>)` | `void` | A point the user drags: `move` is called with where it is taken, as that changes. `name` is what the user is told it is. In a scene it goes across the view, at the distance it is; with `along`, only that way and back. |

## HandleLook {#handlelook}

| Name | Gives | What it is |
| --- | --- | --- |
| `color?` | [`Color`](values.md#color) |  |
| `along?` | `Point` | The way it is dragged along, and back; left out, it is dragged freely. |

## ImagePoint {#imagepoint}

```text
type ImagePoint = readonly [x: number, y: number];
```

A point of an image, from 0 to 1 across it and down it.

## LineLook {#linelook}

| Name | Gives | What it is |
| --- | --- | --- |
| `color?` | [`Color`](values.md#color) |  |
| `width?` | `number` | In pixels of the screen. |
| `closed?` | `boolean` | Whether it goes back to where it began. |

## ScenePoint {#scenepoint}

```text
type ScenePoint = readonly [x: number, y: number, z: number];
```

A point of a scene, in meters.

## ButtonLook {#buttonlook}

How a button looks.

It is a [`RowLook`](#rowlook) and has all that one has.

| Name | Gives | What it is |
| --- | --- | --- |
| `icon?` | [`'function' \| 'plus' \| 'trash' \| 'check' \| 'close' \| 'undo' \| 'redo' \| 'search' \| 'pick' \| 'pipette' \| 'brush' \| 'pen' \| 'dice' \| 'rotate' \| 'scale' \| 'frame' \| 'download' \| 'external' \| 'settings' \| 'sliders' \| 'help' \| 'package' \| 'folder' \| 'material' \| 'subgraph' \| 'image' \| 'model' \| 'mesh' \| 'scene' \| 'camera' \| 'light' \| 'environment' \| 'grid' \| 'outline' \| 'wireframe' \| 'histogram' \| 'graph' \| 'lut' \| 'shape' \| 'font' \| Picture`](files.md#picture) | One of the editor's own icons, or a small picture, before its name. |
| `isOn?` | `boolean` | For a button that turns something on and off: whether it is on. |

## ButtonsLook {#buttonslook}

What stands before several buttons side by side.

It is a [`Pick<RowLook, 'tip'>`](#rowlook) and has all that one has.

| Name | Gives | What it is |
| --- | --- | --- |
| `name?` | `string` | What they are for, as the name of another row. |

## Choice {#choice}

```text
type Choice<Value extends string | number = string | number> = readonly [value: Value, name: string, tip?: string];
```

One to choose: what it is, what it is called, and what is said of it while the pointer rests on it.

## NumberLook {#numberlook}

How a row with a number looks.

It is a [`ValueLook<number>`](#valuelook) and has all that one has.

| Name | Gives | What it is |
| --- | --- | --- |
| `isTyped?` | `boolean` | A field to type in even with both ends, where nobody would slide to the value they want. |
| `valueText?` | `string \| ((value: number) => string)` | The value with its unit, as it is read aloud, or what says it of the value. |

## NumberRange {#numberrange}

What a number can be: slid along where it has both ends, typed in where not.

| Name | Gives | What it is |
| --- | --- | --- |
| `min?` | `number` |  |
| `max?` | `number` |  |
| `step?` | `number` |  |
| `whole?` | `boolean` | Whether it counts in whole numbers. |
| `logarithmic?` | `boolean` | Whether equal ways along the slider are equal ratios, as 1 to 10 and 10 to 100; `min` is then more than 0. |

## PanelButton {#panelbutton}

One of several buttons side by side.

It is a [`ButtonLook`](#buttonlook) and has all that one has.

| Name | Gives | What it is |
| --- | --- | --- |
| `name` | `string` |  |
| `press` | `() => unknown` |  |

## PictureChoice {#picturechoice}

One to choose by how it looks.

| Name | Gives | What it is |
| --- | --- | --- |
| `value` | `Value` |  |
| `name` | `string` |  |
| `picture` | [`Picture`](files.md#picture) |  |

## PictureLook {#picturelook}

How a picture looks, and what pressing it does.

It is a [`Pick<RowLook, 'tip'>`](#rowlook) and has all that one has.

| Name | Gives | What it is |
| --- | --- | --- |
| `press?` | [`(at: ImagePoint) => unknown`](#imagepoint) | Called with the point of it that is pressed. |

## PointLook {#pointlook}

How a row with a point looks.

It is a [`ValueLook<ScenePoint>`](#valuelook) and has all that one has.

| Name | Gives | What it is |
| --- | --- | --- |
| `isTurn?` | `boolean` | Whether it is a turn in degrees, about X, then Y, then Z, rather than a place or a size. |

## RowLook {#rowlook}

What a row says of itself besides its name.

| Name | Gives | What it is |
| --- | --- | --- |
| `tip?` | `string` | What it does, said while the pointer rests on it. |
| `spoken?` | `string` | What it is called where it is read aloud, if its name says too little on its own. |
| `isDisabled?` | `boolean` | Shown, and not to be changed now. |

## ValueLook {#valuelook}

How a row with a value looks.

It is a [`RowLook`](#rowlook) and has all that one has.

| Name | Gives | What it is |
| --- | --- | --- |
| `start?` | `Value` | What the value starts as: away from it, the row has a button that puts it back. |

## PanelWriter {#panelwriter}

Writes a panel: a call for each row, from the top down. A control is given what it calls with its new value as the user changes it, and last, where it needs any, how it looks. The rows are the editor's own, and most of its own panels are written with this too, so a plugin's look and work as they do.

| Name | Gives | What it is |
| --- | --- | --- |
| `text(said: string)` | `void` | A paragraph. |
| `info(name: string, said: string, { tip }?: Pick<RowLook, 'tip'>)` | `void` | A name and what is so of it, for the user to read. |
| `section(title: string, write: (panel: PanelWriter) => void)` | `void` | What `write` writes goes under a heading that folds it. |
| `under(write: (panel: PanelWriter) => void)` | `void` | What `write` writes is set in a step: it belongs to the row before it, which turns it on, say. |
| `of(values: Values, change: (change: Partial<Values>) => unknown, known?: SettingsKnown<Values>)` | [`SettingRows<Values>`](#settingrows) | Rows for the settings of something: `panel.of(settings, change)` gives a writer that names a setting where this one is given a value and what to call. `change` is called with those the user changed. |
| `button(name: string, press: () => unknown, look?: ButtonLook)` | `void` |  |
| `buttons(buttons: readonly PanelButton[], { name, tip }?: ButtonsLook)` | `void` | Several buttons, side by side. |
| `number(name: string, value: number, change: (value: number) => unknown, look?: NumberLook)` | `void` | A number: a slider, or a field to type in where it has no `min` and `max`. |
| `point(name: string, value: ScenePoint, change: (value: ScenePoint) => unknown, look?: PointLook)` | `void` | Three numbers, X, Y and Z: a place or a size in a scene, or a turn. |
| `checkbox(name: string, value: boolean, change: (value: boolean) => unknown, look?: ValueLook<boolean>)` | `void` | Something on or off. |
| `choice(name: string, value: Value, choices: readonly (Value \| Choice<Value>)[], change: (value: Value) => unknown, look?: ValueLook<Value>)` | `void` | One of several: a list of what they are, or of pairs of that and what it is called. |
| `field(name: string, value: string, change: (value: string) => unknown, look?: ValueLook<string>)` | `void` | A line of text to type in. |
| `color(name: string, value: Color, change: (value: Color) => unknown, look?: ValueLook<Color>)` | `void` |  |
| `picture(name: string, picture: Picture, { tip, press }?: PictureLook)` | `void` | Pixels, as wide as the panel has room for. `name` says what they show to who cannot see them. |
| `pictures(name: string, value: Value, choices: readonly PictureChoice<Value>[], change: (value: Value) => unknown, look?: ValueLook<Value>)` | `void` | One of several, chosen by how they look. |

## SettingLook {#settinglook}

```text
type SettingLook<Values, Value, Look = ValueLook<Value>> = Omit<Look, 'start'> & { /** What a new value changes, where that is more than the setting or other than the value: `(near) => ({ near, far: near * 2 })`. */ readonly changes?: (value: Value) => Partial<Values>; };
```

How a row for a setting looks: as any other, but for what it starts as, which is known.

## SettingRows {#settingrows}

Writes rows of a panel for the settings of something, each by the setting's name in the code: its value, what changing it does, its range and what it starts as are the setting's. `panel.of` gives one.

| Name | Gives | What it is |
| --- | --- | --- |
| `panel` | [`PanelWriter`](#panelwriter) | The panel the rows go in, for those that are not of a setting. |
| `values` | `Values` | The settings, as they are now. |
| `change` | `(change: Partial<Values>) => unknown` | Changes some of them. |
| `under(write: () => void)` | `void` | What `write` writes is set in a step: it belongs to the row before it. |
| `number(setting: SettingsThatAre<Values, number>, name: string, look?: SettingLook<Values, number, NumberLook>)` | `void` |  |
| `point(setting: SettingsThatAre<Values, ScenePoint>, name: string, look?: SettingLook<Values, ScenePoint, PointLook>)` | `void` | Its range is each of the three's. |
| `checkbox(setting: SettingsThatAre<Values, boolean>, name: string, look?: SettingLook<Values, boolean>)` | `void` |  |
| `choice(setting: Name, name: string, choices: readonly (Values[Name] \| Choice<Values[Name] & (string \| number)>)[], look?: SettingLook<Values, Values[Name]>)` | `void` | One of several, as `panel.choice` has them. |
| `field(setting: SettingsThatAre<Values, string>, name: string, look?: SettingLook<Values, string>)` | `void` |  |
| `color(setting: SettingsThatAre<Values, Color>, name: string, look?: SettingLook<Values, Color>)` | `void` |  |

## SettingsKnown {#settingsknown}

What is known of the settings of something, for the rows that show them.

| Name | Gives | What it is |
| --- | --- | --- |
| `start?` | `Partial<Values>` | What each starts as, for the button that puts one back. |
| `ranges?` | `{ readonly [Name in keyof Values]?: readonly [min: number, max: number]; }` | From what to what each number goes. |

## SettingsThatAre {#settingsthatare}

```text
type SettingsThatAre<Values, Value> = { [Name in keyof Values]-?: Values[Name] extends Value ? Name : never; }[keyof Values] & string;
```

The settings of `Values` that are a `Value`.

## SceneTool {#scenetool}

What a tool of the 3D View does as the user presses, drags and lets go.

| Name | Gives | What it is |
| --- | --- | --- |
| `icon?` | `'function' \| 'plus' \| 'trash' \| 'check' \| 'close' \| 'undo' \| 'redo' \| 'search' \| 'pick' \| 'pipette' \| 'brush' \| 'pen' \| 'dice' \| 'rotate' \| 'scale' \| 'frame' \| 'download' \| 'external' \| 'settings' \| 'sliders' \| 'help' \| 'package' \| 'folder' \| 'material' \| 'subgraph' \| 'image' \| 'model' \| 'mesh' \| 'scene' \| 'camera' \| 'light' \| 'environment' \| 'grid' \| 'outline' \| 'wireframe' \| 'histogram' \| 'graph' \| 'lut' \| 'shape' \| 'font'` | One of the editor's icons, for its button. |
| `about?` | `string` | What it does, in a line: told as the pointer rests on its button. |
| `press(point: ToolPoint)` | `unknown` | The pointer was pressed on a model or on the ground. |
| `move(point: ToolPoint)` | `unknown` | It was moved, pressed still. Over neither a model nor the ground nothing is told. |
| `release()` | `unknown` | It was let go. |

## ToolPoint {#toolpoint}

Where the pointer is on a scene, for a tool of the 3D View.

| Name | Gives | What it is |
| --- | --- | --- |
| `scene` | [`Scene`](scenes.md#scene) |  |
| `model` | [`Model \| null`](scenes.md#model) | The model under the pointer; null where it is on the ground, at height 0. |
| `at` | [`ScenePoint`](#scenepoint) | The point of its surface, or of the ground. |
| `facing` | [`ScenePoint`](#scenepoint) | The way the surface faces there, 1 long; up, on the ground. |
| `shift` | `boolean` |  |
| `ctrl` | `boolean` |  |

## Panel {#panel}

A panel of a plugin's own.

It is a [`Sheet`](#sheet) and has all that one has.

| Name | Gives | What it is |
| --- | --- | --- |
| `show()` | `void` | Brings it before the user, opened where it is not. |

## Sheet {#sheet}

What a plugin shows and writes again as it changes: a panel, a section in Properties, a drawing over a view.

| Name | Gives | What it is |
| --- | --- | --- |
| `refresh()` | `void` | Writes it anew, where it shows something other than the project: the editor does so by itself as the project changes, and after all that the user has the plugin do. |

## DrawnPoint {#drawnpoint}

```text
type DrawnPoint = ScenePoint | ImagePoint;
```
