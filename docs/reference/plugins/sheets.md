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

## Choice {#choice}

```text
type Choice = readonly [value: string, name: string];
```

One to choose, by what it is and what it is called.

## NumberRange {#numberrange}

What a number can be: slid along where it has both ends, typed in where not.

| Name | Gives | What it is |
| --- | --- | --- |
| `min?` | `number` |  |
| `max?` | `number` |  |
| `step?` | `number` |  |
| `whole?` | `boolean` | Whether it counts in whole numbers. |

## PanelWriter {#panelwriter}

Writes a panel: a call for each row, from the top down. What a control is given last is called with its new value as the user changes it. The rows are the editor's own, so a plugin's panel looks and works as the others do.

| Name | Gives | What it is |
| --- | --- | --- |
| `text(said: string)` | `void` |  |
| `section(title: string, write: (panel: PanelWriter) => void)` | `void` | Rows under a heading that folds them. |
| `button(name: string, press: () => unknown)` | `void` |  |
| `number(name: string, value: number, range: NumberRange, change: (value: number) => unknown)` | `void` |  |
| `checkbox(name: string, value: boolean, change: (value: boolean) => unknown)` | `void` |  |
| `choice(name: string, value: Value, choices: readonly (Value \| readonly [Value, string])[], change: (value: Value) => unknown)` | `void` | One of several: a list of names, or of pairs of a value and its name. |
| `field(name: string, value: string, change: (value: string) => unknown)` | `void` | A line of text to type in. |
| `color(name: string, value: Color, change: (value: Color) => unknown)` | `void` |  |
| `picture(name: string, picture: Picture)` | `void` | Pixels, as wide as the panel has room for. `name` says what they show to who cannot see them. |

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
| `refresh()` | `void` | Writes it anew, where it shows something other than the project: the editor does so by itself as the project changes, and after each of its controls. |

## DrawnPoint {#drawnpoint}

```text
type DrawnPoint = ScenePoint | ImagePoint;
```
