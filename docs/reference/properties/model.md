---
title: Model
description: A scene model's Properties, what it shows and its transform.
sidebar_position: 10
---

A model is what a scene shows its materials on: a primitive, or a model imported into the project. Pick one in the Explorer, under its scene's **Objects**, or click it in the 3D View, and Properties shows where it stands and what it is. Its meshes — each with its own place, light layers and material slots — are picked under it in the Explorer, or by a double-click in the 3D View (see [Mesh](./mesh.md)). Models are explained in [Models and meshes](../../concepts/scenes/models.md#models); how an imported model's file is read is its [import settings](./model-import.md). Each change is a step of undo — changes to the same setting in quick succession, a handle dragged or a number typed, are one step — and each reset puts back what a new model starts with.

![Properties showing a model: its name and Model at the head, then Transform with Position, Rotation and Scale, and the Model section](/img/guide/properties/model.png)

The editor shows **Transform** first, then its **Model** section, whose rows are these:

| Row | What it does | Default and choices |
| --- | --- | --- |
| Name | The model's name in the Explorer, kept unique among the scene's models (*Sphere 2*). Renaming is one step of undo. No reset arrow. | The primitive's or the imported model's name; *Custom Model* while it has no file |
| Model | What the model is: **Custom**, a model imported into the project, or one of the **Primitives**. Picking a primitive lets go of the imported model, so going back to Custom shows an empty File. Its reset puts back the Sphere. | Sphere · Custom; Sphere, Cube, Plane, Cylinder, Torus Knot |
| File | Shown when Model is Custom, set in under it. The imported model shown: drop one from the Explorer's Resources on the field, or press its round button to pick one of the project's or the asset library's. Empty, it reads *None (model)*. Its reset empties it, leaving the model Custom. | None |

## Transform {#transform}

Where the model stands, in the scene. With the model picked, the 3D View's handles move, turn and scale it too.

| Row | What it does | Default and range |
| --- | --- | --- |
| Position | Where the model stands, X, Y and Z, in the scene's units. | 0, 0, 0 · −1000 to 1000 |
| Rotation | How the model is turned, in degrees: about X, then Y, then Z. Each wraps round within a half turn either way: 270 becomes −90. | 0, 0, 0 · −180 to 180 each |
| Scale | Its size along its own X, Y and Z: 1 as made. | 1, 1, 1 · 0.001 to 1000 |
