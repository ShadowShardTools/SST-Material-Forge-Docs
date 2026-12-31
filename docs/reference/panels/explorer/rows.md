---
title: Rows and icons
description: Every kind of row the Explorer shows, in Scenes and in Packages — its icon, what it stands for, what is under it, and what can be done to it.
sidebar_position: 2
---

Every row is one thing of the project, or a heading over things of one kind. A row with something under it has an arrow before its icon: click the arrow, or press <kbd>Right</kbd> and <kbd>Left</kbd>, to open or fold it. The icon says what kind of thing the row is; in Packages its color matches the node menu's category for that kind, so a package's folders read as what they hold.

The columns below say whether a row can be **renamed** (double-click, <kbd>F2</kbd> or **Rename**), **deleted**, and **dragged** somewhere. What each kind of thing *is* is explained on the page linked from its name.

## Scenes {#scenes}

The Scenes section lists the scenes in the order they were made, and after them one **Render Profiles** heading. Under each scene are always the same six headings, in this order.

| Row | Icon | Stands for | Under it | Rename | Delete | Drag |
| --- | --- | --- | --- | --- | --- | --- |
| A scene | A cube and a sphere on a floor in the light | A [scene](../../../concepts/scenes/index.md): models, lighting and cameras kept under a name. Its name is bold, in the accent color, while a 3D View shows it | Its six headings | Yes | Yes, but not the project's last | Onto a 3D View, to show it there |
| **Cameras** | Two cameras | The scene's [cameras](../../../concepts/scenes/cameras.md) | Folders of your own, then groups, then the cameras | No | No | — |
| A camera | A camera | One way of looking at the scene. Bold, in the accent color, while a 3D View looks through it | Its **Orbit Point** while it orbits, then its **Focus Point** while its render profile focuses on a point | Yes | Yes, but not the scene's last | Into a folder of Cameras, or a group |
| **Orbit Point** | A point with a path round it | The point an orbiting camera turns about | — | No | No: it is the camera's | — |
| **Focus Point** | A frame with a cross | The point the camera focuses on | — | No | No: it is the camera's | — |
| **Environments** | Two environments | The scene's [environments](../../../concepts/scenes/environments-and-fog.md) | Folders, then groups, then the environments | No | No | — |
| An environment | An environment | An environment map with its intensity, rotation, backdrop and fog, which a camera is lit by | — | Yes | Yes, but not the scene's last | Into a folder of Environments, or a group; onto a camera's **Environment** field |
| A group | A cube and a ball in a bracket; placed from a prefab, the prefab's icon | A [group](../../../concepts/scenes/index.md#groups) of things that move, turn and scale as one, under any heading | What it holds, listed here and not under its own heading: its groups, models, cameras, environments, lights, probe volumes, then reflection probes | Yes | Yes, with all it holds, but not with the scene's last camera or environment | Into another group; into a folder of its heading, or onto the heading |
| **Objects** | A cube and a sphere | What stands in the scene: its [models](../../../concepts/scenes/models.md) and the [prefabs](../../../concepts/scenes/index.md#prefabs) placed in it | Folders, then groups and placed prefabs, then the models | No | No | — |
| A model | A cube | A primitive or an imported model, with its place, shape and materials | Its meshes — folded at first | Yes | Yes | Into a folder of Objects, or a group; onto an orbit point's or a light anchor's model field |
| **Reading meshes…** | A mesh | Shown under a model while its file is read for its meshes, the first time the model is opened | — | No | No | — |
| A mesh | A mesh | One [mesh](../../../concepts/scenes/models.md#meshes) of the model's file, by the name its file gives it | — | No: it is its file's | No | — |
| **Lights** | A bulb shining | The scene's [lights](../../../concepts/scenes/lights.md) | Its light groups, then groups | No | No | — |
| A light group | Two bulbs | Lights kept together, which a camera can be lit by alone | Its lights | Yes | Yes, with its lights | Onto a camera's **Light Group** field |
| A light | Its kind's: a sun (Directional), a bulb (Point), a lamp and its cone (Spot), a panel shining down (Area) | One light | — | Yes | Yes | Into another light group, or between two lights; into a group |
| **Light Probes** | A lattice of probes | The scene's [light probes](../../../concepts/scenes/probes.md#light-probes): click it for how they are placed and baked | Folders, then groups, then the probe volumes | No | No | — |
| A probe volume | A box with probes at its corners | A box where light probes are placed more densely | — | Yes | Yes | Into a folder of Light Probes, or a group |
| **Reflection Probes** | A mirror ball in its box | The scene's [reflection probes](../../../concepts/scenes/probes.md#reflection-probes): click it for their bake | Folders, then groups, then the probes | No | No | — |
| A reflection probe | A mirror ball | One probe, placed by hand | — | Yes | Yes | Into a folder of Reflection Probes, or a group |
| A scene folder | A folder | A [folder](../../../concepts/scenes/index.md#folders) of your own under one of the headings above that takes them | Its folders, then what is filed in it | Yes | Yes: what it holds moves up a level | Into another folder of its heading, or onto the heading |
| **Render Profiles** | Two irises | The project's [render profiles](../../../concepts/scenes/render-profiles.md), shared by every scene. A click shows every look in Properties, with the cameras shown through each (see [Render profiles](../../properties/render-profiles.md)); click a render profile under it to set it up | The render profiles | No | No | — |
| A render profile | A lens's iris | A look a camera is shown through | — | Yes | Yes | Onto a camera's **Render Profile** field |

Under a heading, folders come first, then groups, then the things filed directly under it. Things are listed in the order they were made — the order the heading keeps — and dragging one changes which folder it is in, never its place in that order; only lights can be put in an order of your own. **Lights** has no folders: its light groups do that work.

A model's row starts folded, whatever was open before: a scene's models may hold thousands of meshes, and a model's file is read for them only when its row is opened. Until then the model's row shows the arrow but nothing is read.

## Packages {#packages}

Every package has the same folders, made with it, which cannot be renamed, moved or deleted: they are where each kind of thing belongs. Folders of your own go inside them.

| Row | Icon and color | Holds | Rename | Delete | Drag |
| --- | --- | --- | --- | --- | --- |
| A package | A box | Everything below. Moved only among the packages | Yes | Yes, with all it holds | Above or below another package |
| **Materials** | A material ball, in the material color | Materials and folders of them | No | No | — |
| **Subgraphs** | Two linked nodes, in the subgraph color | Subgraphs and folders of them | No | No | — |
| **Shader Subgraphs** | Two linked nodes under a spark, in the subgraph color | [Shader subgraphs](../../../how-to/subgraphs-and-structures.md#shader-subgraphs), the pieces render effects built from nodes are made of, and folders of them | No | No | — |
| **Profiles** | A card of rows, in the channel color | **Material Profiles** and **Subgraph Profiles** only — nothing is filed in Profiles itself | No | No | — |
| **Material Profiles** | A card of rows, in the channel color | Profiles for materials, and folders of them | No | No | — |
| **Subgraph Profiles** | A card of rows, in the subgraph color | Profiles for subgraphs, and folders of them | No | No | — |
| **Custom Nodes** | A window with code brackets, in the custom-node color | Custom nodes, and folders of them | No | No | — |
| **Render Effects** | A picture with a spark, in the effects color | Render effects, written in code or built from nodes, and folders of them | No | No | — |
| **Material Shaders** | A ball shaded in bands, in the surface color | Material shaders, and folders of them | No | No | — |
| **Shared Code** | Two sheets with code brackets, in the math color | [Shared code](../../shader-language/sharing-code.md), and folders of it | No | No | — |
| **Prefabs** | A cube in a six-sided frame, in the transform color | [Prefabs](../../../concepts/scenes/index.md#prefabs), and folders of them | No | No | — |
| **Resources** | A picture and a cube, in the input color | One folder for each kind of imported file — nothing is filed in Resources itself | No | No | — |
| **Textures** | A picture | Images — textures, and those whose Texture Type makes them environment maps or cookies — for Constants of type Texture, image fields, scene environments and lights | No | No | — |
| **Models** | A cube | Imported models, for scene models, bakes and Model Constant nodes | No | No | — |
| **Fonts** | A letter | Fonts, for the Text node | No | No | — |
| **Vector Images** | A vector drawing | SVG drawings, for the SVG node | No | No | — |
| **Color LUTs** | A cube of colors | Color look-up tables (.cube), for render profiles | No | No | — |
| **IES Profiles** | A light's spread | IES profiles, for lights | No | No | — |

The rows filed in them:

| Row | Icon | Stands for | Rename | Delete | Drag |
| --- | --- | --- | --- | --- | --- |
| A material | A material ball | A material's graph. Bold, in the accent color, while it is open in the graph panel you are working in | Yes | Yes | Within Materials, of any package; onto the graph, the 3D View, a model's or mesh's row, or a material field |
| A subgraph | Two linked nodes | A graph used inside others. Marked as a material is while open | Yes | Yes | Within Subgraphs; onto the graph or a subgraph field |
| A shader subgraph | Two linked nodes under a spark | A piece of render effects built from nodes, used in them as a node. Marked as a material is while open | Yes | Yes | Within Shader Subgraphs; onto the graph of a render effect built from nodes, or of another shader subgraph |
| A profile | A card of rows | A [material or subgraph profile](../../properties/profile.md) of your own | Yes | Yes | Within its own profiles folder; onto an Output's custom profile field |
| A custom node | A window with code brackets | A [custom node](../../shader-language.md), written in code | Yes | Yes | Within Custom Nodes; onto the graph |
| A render effect | A picture with a spark | A [render effect](../../shader-language/render-effects.md), written in code, which render profiles draw with | Yes | Yes | Within Render Effects |
| A render effect built from nodes | Two nodes joined by a wire, under a spark | A [visual render effect](../../shader-language/visual-graphs.md), which render profiles draw with as one written in code. Marked as a material is while open | Yes | Yes | Within Render Effects |
| A material shader | A ball shaded in bands | A [material shader](../../shader-language/material-shaders.md), written in code, which draws the materials of a profile | Yes | Yes | Within Material Shaders |
| A prefab | A cube in a six-sided frame | A set of things [placed in scenes](../../../concepts/scenes/index.md#prefabs) any number of times | Yes | Yes; those placed stay as they are | Within Prefabs, of any package; onto the 3D View, or a scene's **Objects**, a folder of it or a group |
| An imported file | Its folder's icon — for an image whose Texture Type is **Environment**, the environment icon; **Cookie**, the spot light's | A texture, model, font, vector image, color LUT or IES profile. A link mark beside the icon while it is linked to its file on disk, in the warning color while that file is missing | Yes | Yes | Within its kind's folder; a texture or a model onto the graph, a model onto the 3D View, any of them onto a field taking its kind |
| A folder of your own | A plain folder | What you file in it, of the kind of the folder it was made in | Yes | Yes, with all it holds | Within the folder it was made in, of any package |

Unlike a scene folder, a folder of your own in a package is deleted **with** what it holds. Undo brings it all back.

## Marks {#marks}

| Mark | Means |
| --- | --- |
| Arrow before the icon, pointing right / down | The row has something under it, folded / open |
| Name bold, in the accent color | In use: the graph open in the graph panel you are working in, a scene an open 3D View shows, a camera one looks through |
| Row highlighted | Picked, alone or with others |
| A line above or below a row while dragging | The dragged row lands there, beside it |
| A frame around a row while dragging | The dragged row, or the dropped file or asset, goes into it |
| Link mark beside an imported file's icon | Linked to its file on disk; point at it for the path |
| Link mark in the warning color | Linked, and the file is missing; point at it for the path it is looked for at |

The link mark only ever appears in the desktop app, where files can be linked (see [Linked files](../../../how-to/images-and-resources.md#linked-files)).
