---
title: Model import
description: An imported model's import settings in Properties, tab by tab and row by row.
sidebar_position: 6
---

Click an imported model in the Explorer's Resources and Properties shows how its file is read into the shape the scenes show: its import settings. What the settings mean, and when to change them, is explained in [Model import settings](../../concepts/scenes/model-import-settings.md); this page lists every row.

The head has the model's name, **Imported model**, the **?** and, in the desktop app for a model linked to its file, **Open**, which opens the file in the app your system opens it with. Under it are three tabs, **Model**, **Materials** and **About**, with **Revert** and **Apply** beside them. A changed setting waits for **Apply**, as reading a large file again takes seconds; **Revert** puts back the settings applied, and a setting's reset arrow puts it back to its default, also waiting for Apply — but for **Screen Sizes** and **Cull When Small**, which apply at once (see [Levels of detail](#lods)). Applying is one step of undo, and with **Material Import** set, making or remapping the materials is a second; every scene showing the model shows it read again, and the file itself is never changed. A model imported starts with the **Units**, **Up Axis**, **Import Cameras** and **Import Lights** the **Import** page of Settings gives (see [Import](../settings/import.md)). Changes not yet applied are dropped if the applied settings change meanwhile — an undo, say. Each Properties panel keeps the tab last chosen. At the foot, a preview shows the model in clay as the applied settings read it — *Reading the file…* while it is read, *Nothing to show* where there is nothing: drag it to turn the model, double-click it or press the frame button on the bar along its top to frame it.

The **Model** tab holds the sections from [Scale](#scale) to [Scene](#scene); the **Materials** tab holds [Material slots](#materials); the **About** tab holds [Model](#model), what the file comes to, [Used by](./file.md#users), what in the project uses the model, and, for a model linked to its file, [Source file](#file).

## Model {#model}

On the **About** tab. What the file comes to, read with the settings applied. Every row only shows a value.

| Row | What it shows |
| --- | --- |
| File | The file's format and size. |
| Shape | Shown in place of the rows below while the file is read (*Reading the file…*) or when it could not be read. |
| Vertices | How many vertices the shape has. |
| Triangles | How many triangles it has. |
| Material Slots | How many material slots it has. |
| Quads | Shown when **Quad Faces** is on in the settings applied. How many four-cornered faces of the file are kept; each is two of the triangles above. |
| Real Size | Width, height and depth as the model stands at its real size, with the units and scale applied. |
| Smoothing Groups | Whether the file sorts its faces into smoothing groups, which calculated normals can follow: *In the file*, *None*, or *Not known (the file was not read)* where it was not read this session. |
| Tangents | Where the tangents normal maps are read along come from: calculated, from the file, or from the file for some meshes. |
| Mesh Checks | What is wrong with the meshes, one line each — damaged faces left out (faces the file names at a vertex it has not got, or part of a triangle where its corners do not come in threes: the rest of the model is read, and the import says how many), triangles of no area, vertices with invalid numbers, triangles without UVs (projected), flipped UV triangles, overlapping UV islands — or *No problems found*; *Checking…* while the checks are made. Rest the pointer on a line for what it means. |
| From the File | Shown when the checks were made from the shape the project keeps, as the file was not read this session. **Check again** reads the file for what only it knows: its smoothing groups and the tangents it brings. |

## Made by a plugin {#making}

A model that a plugin makes by settings of its own, such as a staircase by its number of steps, has those settings first on the **Model** tab, under the name of what makes it. They are the file's: change one, and every scene that shows the model shows it made again. A model placed in a scene has them in its Properties too, and changes the same file. For a second one with other settings, right-click the model in the Explorer and choose **Duplicate**.

A change is made at once, with no **Apply**, and all of one drag is one step of undo. **Make again** makes the model with the same settings, which only matters after its plugin was updated: nothing is made again by itself.

The project keeps the shape that was made, so it opens and shows the model without the plugin. The settings are then listed, but cannot be changed until the plugin runs. A new model of this kind is added from **New** on a package, on its Models folder, or from **New model** on a scene.

## Scale {#scale}

How large the model stands and which way is up. Units and scale only change its size, so applying them shows at once.

| Row | What it does | Default and choices |
| --- | --- | --- |
| Units | The length one unit of the file is: what the file says, or a length chosen for a file that says it wrongly or not at all. Once the file's own unit is known, the first choice names it — *From the file (centimetres)*. | From the file · From the file, Millimetres, Centimetres, Metres, Inches, Feet |
| Scale Factor | The real size multiplied by this, after the units. A number of 0 or less is not taken; one past a million is taken as a million, and one under a millionth as a millionth, as a project opened keeps it. | 1 · 0.000001 to 1,000,000 |
| Up Axis | Which way is up in the file: as it is read, or its Z turned to Y. | As in the file · As in the file, Z up |

## Meshes {#meshes}

| Row | What it does | Default and choices |
| --- | --- | --- |
| Mesh Order | The order of the model's meshes, as the Explorer lists them under the model: as the file has them, or by name. A scene's settings of each mesh stay with its place in the order. | As in the file · As in the file, By name |

Under it, the meshes in the order applied with the triangles each has: the first 40, then how many more. A new order shows there once applied.

## Geometry {#geometry}

How the surface is shaded.

| Row | What it does | Default and range |
| --- | --- | --- |
| Weld Vertices | Corners at one place joined into one vertex, so a displaced surface opens no seam. Off keeps the file's vertices as they are. | On |
| Normals | What the surface is shaded by: the file's own normals (made where it has none), or normals made again from its faces. | From the file · From the file, Calculate |
| Smooth Across | Shown when Normals is Calculate, set in under it. What the normals are smooth across: faces meeting at less than the smoothing angle, faces sharing a smoothing group of the file (a mesh with no groups is flat), or groups where the file has them and the angle for the rest. | From angle · From angle, From smoothing groups, Smoothing groups where the file has them, else angle |
| Smoothing Angle | Shown when Normals is Calculate and Smooth across uses the angle (From angle, or the groups where the file has them, else angle), set in under Normals. Smooth across folds shallower than this, in degrees; a sharp edge across deeper ones. | 60 · 0 to 180 |
| Hard Edges at UV Seams | Normals made hard wherever the first UV set has a seam, so shading breaks exactly at the UV islands' edges, as a normal map baked onto it expects. Elsewhere the normals stay as read. | Off |
| Normals Weighting | Shown when Normals is Calculate or Hard edges at UV seams is on, set in a step. How much each face counts in a normal made from the faces about a vertex: Standard, or by the face's area, by its corner's angle, or by both. | Standard · Standard, Area, Angle, Area and angle |
| Tangents | The tangents a normal map is read along, in both views and in bakes: calculated from the main UV set, or the file's own. A mesh the file gives none is calculated. | Calculate · Calculate, Import from file |
| Quad Faces | Remember the file's four-cornered faces (OBJ and FBX; glTF and STL hold triangles only), so Smooth subdivision rounds them out as quads. The triangles drawn and baked stay the same. | Off |

## UVs and colors {#uvs}

The model's texture coordinates and vertex colors.

| Row | What it does | Default and range |
| --- | --- | --- |
| Flip Texture V | Texture coordinates turned upside down, for a file written with V running down. | Off |
| Main UV Set | The set of texture coordinates materials, tangents, hard seams and bakes read first: another set swaps places with the file's first. | UV 1 (the file's first) · *UV 1 (the file's first)*, *UV 2*… the sets the file has |
| Keep UV Sets | Every set of texture coordinates the file has, or only the main one: fewer sets make a smaller shape. | All · All, Main only |
| Generate UVs | Texture coordinates laid out by the editor: for meshes the file gives none (else they are projected along their faces), or for every mesh, as a new UV set or in place of the main one. Each mesh is laid out on its own, into the whole 0–1 square. A file imported with meshes that have no UVs, under 200,000 triangles, starts at When missing; its reset is Off. | Off · Off, When missing, Always, as a new UV set, Always, replacing the main set |
| Atlas Size | Shown when Generate UVs is on. The texture size the layout is made for, in pixels a side: padding is measured in its pixels. | 1024 × 1024 · 256 × 256 to 8192 × 8192 |
| Padding | Shown when Generate UVs is on. Pixels left between charts at the atlas size, so filtering and smaller mip levels do not bleed one chart into the next. | 4 · 0 to 64 |
| Max Chart Stretch | Shown when Generate UVs is on. How far a chart may bend away from flat before another is begun: lower makes more, flatter charts; higher makes fewer, larger ones. | 2 · 0.1 to 10 |
| Rotate Charts | Shown when Generate UVs is on. Charts turned to lie along their longest side, so they pack tighter. | On |
| Cut at Hard Edges | Shown when Generate UVs is on. Charts always cut where the normals break, so a map baked onto them has no hard edge inside a chart. Off, charts only lean towards cutting there. | Off |
| Generated UVs | Shown once UVs were laid out: how many charts, how much of the square they fill and into which set. | |
| No UVs | Shown when Generate UVs is off and the file gives triangles no texture coordinates: how many are projected, and about how long When missing would take to lay them out. | |
| Vertex Colors | The colors the file gives its vertices, kept for materials that read them. Its hover says when the file has none. | On |

## Levels of detail {#lods}

Coarser shapes of the model the Raster view draws in its place as it grows small on screen, for faster frames. Ray traced pictures and bakes always use the full shape. See [Levels of detail](../../concepts/scenes/model-import-settings.md#levels-of-detail).

| Row | What it does | Default and range |
| --- | --- | --- |
| LODs | Where the levels come from: none, the file's own (meshes named `_LOD1`, `_LOD2`…, a glTF's level extension, an FBX's LOD groups), levels the editor makes, or the file's where it has them and made ones for the rest. | None · None, From file, Generate, From file, else generate |
| Levels | Shown when levels are made. How many coarser levels are made past the full shape. A part that cannot lose more detail within the error limit gets fewer. | 3 · 1 to 6 |
| Reduction per Level | Shown when levels are made. How much of the triangles of the level before each level takes away, in percent. | 50 · 10 to 90 |
| Error Limit | Shown when levels are made. How far a level may stray from the one before, in percent of the part's size: where taking triangles away would change the shape more, the level keeps them. | 1 · 0.01 to 20 |
| Lock Borders | Shown when levels are made. Each part's open edges — where one material meets another, or the surface ends — kept as they are, so levels never open cracks there. | On |
| Screen Sizes | Shown when the LODs applied are not None. Reads *Set on the bar*, *The file's own* or *From the reduction*. Below what size on screen each level is drawn, in percent of the view's height the mesh covers, set on the bar below. Its reset makes them from the reduction again, or takes the file's own where it gives them. | From the reduction |
| Cull When Small | Shown when the LODs applied are not None. The model left out altogether, its shadow too, once smaller on screen than the bar's last boundary (*Culled*). Off, its last level is drawn however small it grows. | Off |

Under them, the levels of detail bar: a segment for each level with its triangles, a handle on each boundary to drag (or move with the arrow keys; double-click or <kbd>Enter</kbd> to type it), and a marker for the model's size in the 3D View last worked in. Click a segment to show that level in the 3D View, and click it again to stop; press the lane above and drag to show the level under the pointer while held. While a level is shown, the bar says *Showing LOD n in the 3D View* with **Clear**, and <kbd>Esc</kbd> stops it too. The marker reads *Not drawn in the 3D View* where the model is not in that view, and a line says so when the view's render profile has an LOD bias other than 1. Where the file turns out to have no levels, the bar is replaced by *This model has no levels of detail.*, or *Show the model in a 3D View to read the file's levels.* until it is read. Screen sizes and Cull when small apply at once, without Apply, a step of undo each — a drag one step — and so do their resets.

## Scene {#scene}

The file's cameras and lights, and whether they come into a scene with the model.

| Row | What it does | Default |
| --- | --- | --- |
| Cameras | How many cameras the file holds — *Reading the file…* while it is read. An orthographic camera comes in as a perspective camera framing the same height. | |
| Lights | How many lights the file holds, by kind. | |
| Not Read | Shown when part of the file's cameras or lights could not be read, saying what. | |
| Import Cameras | Copy the file's cameras into a scene the model is placed in, where the file puts them, as the model stands. | Off |
| Import Lights | Copy the file's lights into a scene the model is placed in, in a light group named after the model, in physical units. | Off |
| Add to Scene | **Add cameras and lights to scene** copies them into the scene in use now, for each place of the model there, replacing copies brought before. It reads *Adding…* while it works, and takes Import cameras and Import lights as they are set, applied or not. It waits until the file holds some, Import cameras or Import lights is on, and the scene in use shows the model; its tooltip says which is missing. | |

## Material slots {#materials}

The **Materials** tab. The model's slots, and the material each gets from the model in every scene that sets none of its own on it. See [The Materials tab](../../concepts/scenes/model-import-settings.md#the-materials-tab).

| Row | What it does | Default and choices |
| --- | --- | --- |
| Slots | A slot for each of the file's materials, each given a material of its own in a scene; or one slot for the whole model. | One for each material · One for each material, One for the whole model |
| Material Import | What **Apply** does with the file's materials, for the slots the model gives nothing yet: nothing; make a material of the project's own from each; or give each the project's material of its name. | None · None, Create from file, Remap by name |

Under them, a card for each slot: a swatch of the file's material, the slot's name and the file material's name under it (rest the pointer on them for which images it has and how it uses its alpha), **Create from file**, which makes a material of the project's own from the file's and gives it to the slot, and the slot's material field — drop a material from the Explorer on it, or press its round button to pick one; **None** gives the slot nothing. The subline under the slot reads *In the file: …*, *No material in the file* or *Reading the file…*; Create from file is greyed for a slot with no material in the file. Each material given on a card is a step of undo. The file's materials are read when the tab is first shown — *Reading the file's materials…* meanwhile, or why they could not be read. Slot cards follow the slots applied.

| Button | What it does |
| --- | --- |
| **Create all from file** | Makes a material of the project's own from the file's for every slot that has one, and gives it to the slot: one step of undo. Greyed while no slot has one. |
| **Remap by name** | Gives each slot the project's material of its name, where there is one: one step of undo. Greyed while the model has no slots. |
| **Find files…** | Picks the images, and an OBJ's material library, the model names beside it — needed in a browser, which cannot reach them unasked. |

Under the buttons, the images the file uses and notes on what of its materials could not be read. A scene may give a slot another material, on the model's meshes (see [Mesh](./mesh.md#material)).

## Source file {#file}

On the **About** tab, for a model linked to its file on disk alone: a model imported into the project is the project's own, and nothing of its file on disk is shown or looked at. See [Linked models](../../concepts/scenes/model-import-settings.md#source-file).

| Row | What it does |
| --- | --- |
| Linked To | The path of the file on disk it is read from. |
| File | **Reload from file** reads the file again now, with these import settings — *Reading…* meanwhile; its place in scenes and its materials stay, and undo takes it back. Where the file has moved, a line says *The file is no longer where it was: pick it again.* and a picker opens. **Relink…** picks another file to take this one's place — the same file moved, or a new one — as a step of undo, and **Show in folder** shows the file in your system's file browser. |

A linked model is read again by itself whenever its file changes, and a notice says when its file is missing (see [Linked files](../../how-to/images-and-resources.md#linked-files)).
