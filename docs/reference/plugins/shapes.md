---
title: Shapes
description: "Boxes, cylinders, tubes and outlines a plugin makes models from, and how they are put together, cut and bevelled."
sidebar_position: 5
---

What `shapes` makes, for `project.addModelFile` and `modelFile.setGeometry`. Lengths are in meters, Y is up, and nothing changes a shape: each call gives a new one. [Write a plugin](../../how-to/write-a-plugin.md) says how to use it.

## MadeWhere {#madewhere}

Where a model a maker makes is put.

| Name | Gives | What it is |
| --- | --- | --- |
| `name?` | `string` | What it is called: as its maker where left out. |
| `into?` | [`Folder \| null`](files.md#folder) | The folder it goes in; where the Explorer puts models where left out. |

## MakeModel {#makemodel}

```text
type MakeModel<Of extends Settings> = (settings: SettingValues<Of>) => Shape | PlainModel | Promise<Shape | PlainModel>;
```

Makes a model of what its settings are set to.

## MakerMore {#makermore}

What a maker of models is besides its name, its settings and what makes one.

| Name | Gives | What it is |
| --- | --- | --- |
| `about?` | `string` | What it makes, in a line: told in the menu. |

## ModelMaker {#modelmaker}

A kind of model with settings of its own, which the user changes in Properties.

| Name | Gives | What it is |
| --- | --- | --- |
| `name` | `string` |  |
| `add(settings?: Partial<SettingValues<Of>>, { name, into }?: MadeWhere)` | [`Promise<ModelFile>`](files.md#modelfile) | Adds a model of this kind to the project, its settings as given or as they start; a scene's `models` show it. |

## BevelLook {#bevellook}

How the edges of a shape are bevelled.

| Name | Gives | What it is |
| --- | --- | --- |
| `steps?` | `number` | The faces across a bevel: 1, a flat one, where left out; more round it off. |
| `sharpAbove?` | `number` | Edges that turn by more than this many degrees are bevelled: 30 where left out. |

## Shape {#shape}

A shape as code makes it: a surface of flat faces, in meters, Y up. Nothing changes it: each call gives a new one, so one can be used many times over. `model()` gives what a model file is made of.

| Name | Gives | What it is |
| --- | --- | --- |
| `bounds` | [`{ readonly low: ScenePoint; readonly high: ScenePoint; }`](sheets.md#scenepoint) | The lowest and the highest x, y and z of it. |
| `moved(x: number, y: number, z: number)` | [`Shape`](#shape) | The shape moved, in meters. |
| `turned(x: number, y: number, z: number)` | [`Shape`](#shape) | The shape turned about the origin, in degrees about each axis, as a model in a scene is by the same numbers. |
| `scaled(x: number, y?: number, z?: number)` | [`Shape`](#shape) | The shape larger or smaller, by one factor or by one along each axis; one below zero mirrors it. |
| `joined(...others: Shape[])` | [`Shape`](#shape) | This shape and others as one, each as it is: where they overlap, both surfaces stay. |
| `united(other: Shape)` | [`Shape`](#shape) | All that this shape or another takes up, as one closed surface. Both have to be closed. |
| `cutBy(other: Shape)` | [`Shape`](#shape) | This shape without what another takes up. Both have to be closed; the faces the cut makes keep the other's material slot. |
| `sharedWith(other: Shape)` | [`Shape`](#shape) | What this shape and another both take up. Both have to be closed. |
| `bevelled(width: number, { steps, sharpAbove }?: BevelLook)` | [`Shape`](#shape) | The shape with its sharp edges bevelled, `width` meters from the edge on each face, and less where there is no room for it. Edges with a face on one side only stay as they are. |
| `welded(distance: number)` | [`Shape`](#shape) | The shape with points no farther apart than `distance` made one. |
| `smoothed(degrees: number)` | [`Shape`](#shape) | The shape lit as round where its faces meet at `degrees` or less, and as sharp where at more: 0 has every face flat, 180 none. |
| `uvFromSides(size?: number)` | [`Shape`](#shape) | The shape with its first UV set made anew: each face takes the image from the side it faces most, `size` meters wide. |
| `inSlot(slot: string)` | [`Shape`](#shape) | The shape with all its faces in one material slot. Shapes put together keep their own. |
| `inMesh(mesh: string)` | [`Shape`](#shape) | The shape with all its faces in one mesh. Shapes put together keep their own. |
| `model()` | [`PlainModel`](files.md#plainmodel) | The shape as a model's arrays: what `project.addModelFile` and `modelFile.setGeometry` take. |

## FlatPoint {#flatpoint}

```text
type FlatPoint = readonly [x: number, y: number];
```

A point of a flat outline: x to the right, y up.

## PlaneLook {#planelook}

| Name | Gives | What it is |
| --- | --- | --- |
| `parts?` | `readonly [x: number, z: number]` | Its faces along X and along Z: 1 and 1 where left out. |

## CylinderLook {#cylinderlook}

| Name | Gives | What it is |
| --- | --- | --- |
| `sides?` | `number` | Its sides round: 32 where left out. |
| `topRadius?` | `number` | Its radius at the top; as below where left out, and 0 for a cone. |
| `open?` | `boolean` | Whether it has no ends: a wall alone, seen from outside. |

## SphereLook {#spherelook}

| Name | Gives | What it is |
| --- | --- | --- |
| `sides?` | `number` | Its faces round: 32 where left out. |
| `rings?` | `number` | Its faces from pole to pole: half as many as round where left out. |

## TubeShapeLook {#tubeshapelook}

| Name | Gives | What it is |
| --- | --- | --- |
| `sides?` | `number` | Its sides round: 16 where left out. |
| `pieces?` | `number` | The straight pieces between two points of the curve: 8 where left out; 1 for a tube that bends at the points alone. |
| `closed?` | `boolean` | Whether it goes on from its last point to its first. |

## ExtrudedLook {#extrudedlook}

| Name | Gives | What it is |
| --- | --- | --- |
| `holes?` | [`readonly (readonly FlatPoint[])[]`](#flatpoint) | Outlines within the first that are left out of it. |

## Shapes {#shapes}

Makes shapes, in meters, Y up, each about the origin: `shapes.box(1, 2, 1).bevelled(0.05).model()`.

| Name | Gives | What it is |
| --- | --- | --- |
| `box(width: number, height?: number, depth?: number)` | [`Shape`](#shape) | A box; the whole image is on each of its sides. |
| `plane(width: number, depth?: number, { parts }?: PlaneLook)` | [`Shape`](#shape) | A flat sheet that lies facing up, the whole image across it. |
| `cylinder(radius: number, height: number, { sides, topRadius, open }?: CylinderLook)` | [`Shape`](#shape) | A cylinder that stands up, or a cone; the image goes once round it. |
| `sphere(radius: number, { sides, rings }?: SphereLook)` | [`Shape`](#shape) | A sphere, its poles up and down. |
| `tube(points: readonly ScenePoint[], radius: number, { sides, pieces, closed }?: TubeShapeLook)` | [`Shape`](#shape) | A tube along a smooth curve through points, with flat ends; the image goes once round it, and as often along it as keeps it in shape. |
| `extruded(outline: readonly FlatPoint[], depth: number, { holes }?: ExtrudedLook)` | [`Shape`](#shape) | An outline in X and Y given a depth, half of it to either side; either way round, its first point not repeated. An image is a meter wide on it. |
| `from(model: PlainModel)` | [`Shape`](#shape) | The shape of a model: what `modelFile.geometry()` gives, or arrays of your own. |
| `joined(first: Shape, ...others: Shape[])` | [`Shape`](#shape) | Several shapes as one, each as it is. |
