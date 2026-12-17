---
title: Mesh
description: A mesh's Properties, its own transform, light layers, light probes and material slots.
sidebar_position: 11
---

A model is made of meshes: the objects of its file, or a primitive's one. Open a model's row in the Explorer and click a mesh under it, or double-click the mesh in the 3D View (a single click picks the whole model), and Properties shows the mesh: where it is moved to from where its file put it, the light layers it is on, and the materials on its slots. Meshes are explained in [Models and meshes](../../concepts/scenes/models.md#meshes). Each change is a step of undo — changes to the same setting in quick succession are one step; each reset puts back what the mesh starts with — where its file put it, dressed as its model starts every mesh.

The head shows the mesh's name: a primitive's name, the name its file gives it, or *Mesh 1*, *Mesh 2*… for one without, or while the model's file is still being read.

![Properties showing a mesh: its name and Mesh at the head, then Transform, the Mesh section and Material slots](/img/guide/properties/mesh.png)

The editor shows **Transform** first, then its **Mesh** section, whose rows are these:

| Row | What it does | Default |
| --- | --- | --- |
| Model | A button naming the model it is a mesh of. Press it to pick the model, to set where the model stands and what it shows (see [Model](./model.md)). | |
| Light Layers | The scene's light layers the mesh is on — click the field for **Nothing**, **Everything** and each layer: it is lit by the lights of any of them, and casts the shadows of the lights whose shadow layers hold one of them. The layers are named in a light group's Properties (see [Light group](./light-group.md)). | The first layer, Default |
| No Light Probes | No light probes are placed about the mesh, or refined near it: for a small or moving mesh the probes should keep clear of. It still lights and shadows what is near it. | Off |

## Transform {#transform}

The mesh's own move, in its model's space: from where its file put it, turned and scaled about its own middle. With the mesh picked, the 3D View's handles move, turn and scale it.

| Row | What it does | Default and range |
| --- | --- | --- |
| Position | How far the mesh is moved from where its file put it, X, Y and Z, in the model's units. | 0, 0, 0 · −1000 to 1000 |
| Rotation | How it is turned about its own middle, in degrees: about X, then Y, then Z. | 0, 0, 0 · −180 to 180 each |
| Scale | Its size along its own X, Y and Z, about its middle. | 1, 1, 1 · 0.001 to 1000 |

## Material slots {#material}

The materials on the mesh, and how each lies on it. A material is put on a mesh by dragging it from the Explorer onto the mesh in the 3D View, onto its row in the Explorer, or onto its field here; the field's round button picks one of the project's or the asset library's materials. Only a material can be put on a mesh: a subgraph dropped on it is refused, with the reason.

A mesh without slots — a primitive's, an imported one read as one slot for the whole model, or one whose file is still being read — has one material, and its rows stand by themselves; their resets put back what its model gives every mesh. A mesh of several material slots lists each slot on one row, its name and its material, folded: click a slot's name to unfold how its material lies, set in a step under it. A slot whose tiling, offset, displacement or subdivision is set starts unfolded, and shows a dot by its name while folded. A slot's rows reset to the editor's own: 1, 1 tiling, no offset, 0.08 displacement, subdivision 2, Flat. An empty slot shows the material the imported model gives it, *(from the model)*, where its [Materials tab](./model-import.md#materials) gives one, else *None (Material)*; a material no longer in the project shows as *Missing material*. The round button's window offers *None: the plain look* too.

| Row | What it does | Default and range |
| --- | --- | --- |
| Material (or the slot's name) | The material the mesh, or the slot, wears. A slot's reset takes the material off; a mesh without slots goes back to the material its model gives every mesh. | None |
| Tiling | How many times the material repeats across the mesh, along U and along V. | 1, 1 · 0.01 to 100 |
| Offset | How far the material is slid across the mesh, along U and along V, in repeats of it. | 0, 0 · −100 to 100 |
| Displacement | How far the material's height pushes the surface out, in the mesh's own units. | 0.08 · 0 to 0.4 |
| Subdivision | Shown when the material's Output has Tessellation on. How many times the triangles are split in four before the height pushes them out: each level four times as many. | 2 · 0 to 6 |
| Subdivision Type | Shown with Subdivision, set in under it. **Flat** splits the triangles where they are; **Smooth** rounds them out along their normals as it does. | Flat · Flat, Smooth |

Under a slot — or the one Material row — whose material asks for a UV set the model has not got (its Output's UV Set), a line says *This model has no UV 2: the material is laid by UV 1*, and a map made for the other set will not fit. A primitive has UV 1 only.
