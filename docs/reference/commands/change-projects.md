---
title: Baking and changing projects
description: The bake, edit, new, relink, upgrade and pack commands — Model Bake nodes run from a script, projects changed and saved as the editor would, made from templates, pointed at moved files, upgraded and packed.
sidebar_position: 5
---

These commands change a project, or write a new one. Each change is made by the editor's own actions, as one made by hand, and saved as a save in the editor saves. Each also takes the [options every command takes](../command-line.md#common-options).

**Where the result goes.** `edit` and `relink` need `--save`, to save the project in place, or `--out <file>`, to save it as another file and leave this one as it was — never both; a change nobody keeps is refused (exit code 2). `bake` keeps its maps in the project only with `--save`, or writes them as files with `--out <folder>`. `upgrade` and `pack` write a copy beside the project unless told otherwise. A command that would write over a project the editor has open is refused with exit code 5 (see [A project open in the editor](../command-line.md#open-in-the-editor)).

## bake {#bake}

```text
sstmf bake <project> [--node <which>]… [--save] [--out <folder>] [options]
sstmf bake <project> --low <file> [--high <file>] [--cage <file>] [--maps <names>] [--size <size>[,…]]
           [--uv-set <set>] [--setting <Name=value>]… [--out <folder>] [options]
sstmf bake --low <file> [--high <file>] [--cage <file>] [--maps <names>] [--size <size>[,…]]
           [--uv-set <set>] [--setting <Name=value>]… --out <folder> [options]
```

Runs the project's Model Bake nodes one after another, as the editor queues them, each followed to its end. Maps already baked for the same settings are kept, not baked again.

**Baking other models.** Given model files (`--low`, `--high`, `--cage`) or settings (`--maps`, `--size`, `--uv-set`, `--setting`), each node chosen bakes with them for this run alone: the files are imported as an import in the editor would import them, with the [Import settings](../settings/import.md)' defaults, and taken out again afterwards. So a project set up once — its bake settings, and its materials wired to the node's maps — is a bake setup that other models are baked with. As these change the nodes for the run only, the project is not saved with them: `--save` with any of them is refused, and the maps are kept with `--out`. To change a project's bake for good, change its settings with [`edit`](#edit).

**With no project.** Given no project, `bake` bakes the model files given with one Model Bake node of the default settings, in a project made for the run and let go after it, and writes the maps into the `--out` folder, which it then needs. `--high` is needed too, unless the bake is from the low poly itself: `--setting "Bake From=Low poly itself"`.

| Option | | Left out |
| --- | --- | --- |
| `--node <which>` | Which Model Bake nodes: a material's name, for every one in it, or a node's id (`Material/id` for one in a given material). Repeatable. | Every Model Bake node |
| `--save` | Save the project with the baked maps in it, as saving in the editor does. | The maps are made and let go: a check that the bake runs |
| `--out <folder>` | Write the baked maps as files into this folder, named by each node's File Names: PNG, or OpenEXR for maps baked as floats. Two maps of one name are numbered. | Not written |
| `--low <file>` | The low poly model file baked onto (`.glb`, `.gltf`, `.obj`, `.fbx`, `.stl`), in place of the nodes' own. | The nodes' own |
| `--high <file>` | The high poly model file baked from. | The nodes' own |
| `--cage <file>` | A cage model file the rays start from. | The nodes' own |
| `--maps <names>` | The maps baked, by name with commas between — `normal,ao,curvature` (`ao` for Ambient Occlusion); spaces in a name may be left out. Every other map is not baked. | The nodes' own |
| `--size <size>` | The size of the maps: 256, 512, 1024, 2048, 4096 or 8192, square; or a width and height of those, as `2048x1024`, for maps that are not square. Several with commas between (`1024,2048x1024`) bake each node at each size in turn, the size added to each map's file name (`Crate Normal_2048.png`, `Crate Normal_2048x1024.png`); they need `--out`. | The nodes' own |
| `--uv-set <set>` | The low poly's UV set baked into: `1` to `8`. | The nodes' own |
| `--setting <Name=value>` | Any other setting of the Model Bake node, by its name as Properties shows it: `"Occlusion Samples=64"`, `"Front Distance=0.1"`. Read as `edit --setting` reads a value. Repeatable. | The nodes' own |

**Output.** Each bake's warnings, then `<n> of <m> Model Bake nodes baked` (at several sizes, `<n> of <m> bakes done`), where the project was saved, and each map file written.

**Exit codes.** 0; 1 when the project has no Model Bake node or a bake did not finish (the error says why); 2 for a model file that is not there or not a model, a map, size or setting the node has not got, `--save` with models or settings given for the run, or no `--out` with no project; 5 with `--save` while the editor has the project open.

**Examples.**

```sh
sstmf bake Crate.sstmfproj --save
sstmf bake Crate.sstmfproj --node "Crate Paint" --save
sstmf bake --low Crate_low.fbx --high Crate_high.fbx --maps normal,ao,curvature --size 2048 --out maps
sstmf bake CrateSetup.sstmfproj --low Barrel_low.fbx --high Barrel_high.fbx --out barrel-maps
```

The [Console](../console.md) bakes the open project, and reads no model files: there, set the models on the node.

In a [job file](../command-line.md#job-files), a bake without `--save` followed by an export of the same project exports the maps just baked, without saving them into the project.

## edit {#edit}

```text
sstmf edit <project> [--script <file>]… [--add-node <Material/Name=Type>]…
           [--connect <Material/Node.Output=Node.Input>]… [--disconnect <Material/Node.Port>]…
           [--remove-node <Material/Node>]… [--default <Material/Input=value>]…
           [--setting <Material/Node.Setting=value>]… [--rename <Path=Name>]… [--add <file>]…
           [--into <Package/Folder>] [--assign <Scene/Model/Slot=Material>]… (--save | --out <file>) [options]
```

Changes a project as the editor would, and saves it. The changes are made in this order, whatever order they are typed in: files added, then [graph scripts](#graph-scripts) run, then nodes added, wired, unwired and removed, then defaults and settings set, then slots given materials, then names changed. So every change names things as the project had them before the run. Nodes added without a place are placed by their wires before the project is saved (see [Where new nodes go](#where-new-nodes-go)).

A node is named by the name its `--add-node` or script step gave it, by its id, as `Output` for the material's Output, or by its type's name where the material has one node of that type. A port is named by its name or id — `Output.Base Color`, `Output.Normal` (the part in brackets may be left out), `Blur.In` — or left out where the node has one: `Levels` is the Levels node's output, and an Input node's main output. A setting's own input is named by the setting: `Blend.Opacity`.

| Option | | |
| --- | --- | --- |
| `--script <file>` | Runs a [graph script](#graph-scripts): JSON steps that make and choose materials, add, wire, move and remove nodes, set settings, and add inputs. Several run in turn. | Repeatable |
| `--add-node <Material/Name=Type>` | Adds a node of a type, by its id or its name in the node menu (`sstmf nodes` lists them), called Name for the options after it: `"Granite/blur=Blur"`. | Repeatable |
| `--connect <Material/Node.Output=Node.Input>` | Wires an output to an input, as dragging a wire does: a wire already into that input is replaced. A wire the editor would refuse is refused, with the reason. | Repeatable |
| `--disconnect <Material/Node.Port>` | Takes away the wire into an input, or every wire from an output. | Repeatable |
| `--remove-node <Material/Node>` | Removes a node and its wires. The Output is never removed. | Repeatable |
| `--default <Material/Input=value>` | An input's default, read as `--set` reads a value. For a [variant](../../how-to/material-settings-and-presets.md#variants), what the variant sets the input to. | Repeatable |
| `--setting <Material/Node.Setting=value>` | A node's setting: the node by the name `--add-node` gave it, its id, or its type's name where it is the material's only one; the setting by its name. A number, `true` or `false`, a choice, a color (`#rrggbb`) or text. A number past the setting's range is held to it, as typing it is, and the command says so. | Repeatable |
| `--rename <Path=Name>` | Renames a material, folder, package or any resource. A path is its place in the Explorer: `Package/Folder/Name`. | Repeatable |
| `--add <file>` | Adds a file as a resource: a texture, model, vector image, LUT, IES profile, custom node, render effect, material shader or shared code. | Repeatable |
| `--into <Package/Folder>` | The folder `--add` puts files in. | Left out: each kind's folder of the first package |
| `--assign <Scene/Model/Slot=Material>` | Puts a material on a slot of a model in a scene, as the model's Materials panel does. | Repeatable |
| `--save` | Save the project in place. | |
| `--out <file>` | Save it as another project file. | |

**Output.** How many changes were made and where the project was saved, then each change. With `--json`, the result's `changes` lists them, and `nodes` the ids of the nodes given names, by material: `{ "Rocks/Granite": { "blur": "node_8f2c…" } }`, for a later run to name them by.

**Examples.**

```sh
sstmf edit Rocks.sstmfproj --default Granite/Seed=12 --save
sstmf edit Rocks.sstmfproj --setting "Granite/Levels.Gamma=1.4" --rename "Rocks/Materials/Granite=Granite Wet" --out "Rocks wet.sstmfproj"
sstmf edit Rocks.sstmfproj --add scans/moss.png --into Rocks/Resources --assign "Studio/Boulder/Rock=Granite" --save
sstmf edit Rocks.sstmfproj --add-node "Granite/blur=Blur" --connect "Granite/Levels=blur.In" --connect "Granite/blur=Output.Roughness" --setting "Granite/blur.Radius=0.05" --save
sstmf edit Rocks.sstmfproj --script granite-steps.json --save
```

### Graph scripts {#graph-scripts}

A graph script is a JSON file of steps, run in order by `--script`: it builds a material's graph, or changes one, as the editor would by hand. Its `material` is the material the steps start on; a step may name another with its own `"material"`, and a `new` step makes one and goes on in it.

```json
{
  "material": "Granite",
  "steps": [
    { "add": "Blur", "as": "blur", "set": { "Radius": 0.05 } },
    { "connect": "Levels", "to": "blur.In" },
    { "connect": "blur", "to": ["Output.Roughness", "Output.Height"] },
    { "input": "Wetness", "type": "Float", "default": 0.3, "min": 0, "max": 1 },
    { "add": "Input", "input": "Wetness", "as": "wet" },
    { "connect": "wet", "to": "Output.Coat Weight" }
  ]
}
```

A file may also be a list of steps alone, its first step choosing the material. Each step does one thing, named by its first key:

| Step | Does | Also takes |
| --- | --- | --- |
| `{ "new": "Moss" }` | Makes a material, and the steps after it work on it. A name taken gets a number, as in the Explorer. | `"into"`: the folder, `Package/Folder` |
| `{ "material": "Granite" }` | Chooses the material the steps after it work on. | |
| `{ "add": "Blur" }` | Adds a node of a type, by its id or its name in the node menu. | `"as"`: the name later steps call it by; `"set"`: its settings, `{ "Radius": 0.05 }`; `"at"`: `[x, y]`, its place; `"input"`: for an Input node, the material's input it reads; `"texture"`: for a Constant, the texture it holds, `Package/Folder/Name` |
| `{ "remove": "blur" }` | Removes a node, or a list of them, with their wires. | |
| `{ "connect": "blur", "to": "Output.Roughness" }` | Wires an output to an input, or to a list of them. | `"channel"`: `r`, `g`, `b`, `a`, `rgb` or `rgba`, the part of the output read |
| `{ "disconnect": "Output.Roughness" }` | Takes away the wire into an input, or every wire from an output. | `"to"`: of an output's wires, only those to these inputs |
| `{ "set": { "Gamma": 1.4 }, "on": "Levels" }` | Sets a node's settings, held to their ranges as typing them is. | |
| `{ "expose": "Opacity", "on": "Blend" }` | Shows a setting, or a list of them, as an input on the node, for an image to drive it. | `"exposed": false` hides it again |
| `{ "input": "Wetness", "type": "Float" }` | Adds an input to the material: its type is one the Inputs panel offers (Float, Vector 3, Color, Enum, Texture…). | `"default"`; `"min"` and `"max"`, a slider's range; `"options"`, an Enum's choices |
| `{ "default": "Wetness", "value": 0.5 }` | Sets an input's default; in a variant, what the variant sets it to. A variant takes no other step: its graph is changed in the material it is made from. | |
| `{ "move": "blur", "at": [120, 40] }` | Moves a node. | |

Values are read as `--set` reads them: a number, `true` or `false`, a choice by its name, a color as `"#rrggbb"`, text, or a list of numbers (`[1, 0.5, 0]`) for a vector. A key a step does not take, or a step that says two things, stops the script before anything is changed by it; a step that cannot be done — a node or port no step named, a wire the editor would refuse — stops it there, saying which step and why, and the project is not saved. Either ends with exit code 2, as a name the project lacks does in any command.

### Where new nodes go {#where-new-nodes-go}

A node added with no `"at"` (and every node `--add-node` adds) is placed once every change is made, by its wires: to the left of what it feeds, level with it, a column further left for each node along the way toward the Output; to the right of what feeds it, if it feeds nothing placed; and in a column left of the graph if it is wired to nothing. A place already taken moves it down until it is clear. So a script can give no places at all and the graph still reads left to right. In the Console, the placing is one step of undo.

## new {#new}

```text
sstmf new <template> --out <file> [--set <input=value>]… [--force] [options]
```

Makes a project from a template project — a studio's starting point — its materials' inputs set by `--set`. The values are kept in each material's Settings, as setting them in Properties keeps them; files given to `--set` (`--set Albedo=scans/boulder.png`) are taken into the new project. The template is left as it was.

| Argument or option | | Left out |
| --- | --- | --- |
| `<template>` | The project the new one starts from. | |
| `--out <file>` | The new project file. *Required.* | |
| `--set <input=value>` | An input's value, kept in the new project. Repeatable. | The template's values |
| `--force` | Write over a file already at `--out`. | A file already there ends the run with exit code 2 |

**Example.**

```sh
sstmf new "Studio Rock.sstmfproj" --out Boulder.sstmfproj --set Seed=12 --set Albedo=scans/boulder.png
```

## relink {#relink}

```text
sstmf relink <project> --map <From=To>… (--save | --out <file>) [options]
```

Points a project's linked files from one folder to another, for a project made where its files are under one path and used where they are under another: artists on Windows and a farm on Linux, say. Each file is read at its new place. Folders are matched whole, with either slash, the longest first.

| Option | | |
| --- | --- | --- |
| `--map <From=To>` | A folder the linked files are under, and the folder they are under now: `"D:/Assets=/mnt/assets"`. | Repeatable |
| `--save` | Save the project in place. | |
| `--out <file>` | Save it as another project file. | |

**Exit codes.** 0; 1 when some linked files are not at their new place (they are kept as last read).

**Example.**

```sh
sstmf relink Rocks.sstmfproj --map "D:/Assets=/mnt/assets" --save
```

To read the files from another folder for one run only, without saving, give `--remap "D:/Assets=/mnt/assets"` to any command instead.

## upgrade {#upgrade}

```text
sstmf upgrade <project> [--in-place | --out <file>] [options]
sstmf upgrade <folder> [-r] [--in-place] [options]
```

Saves a project in this version's file format. Given a folder, it upgrades every project in it in turn — in the folders inside it too with `-r` — each as if named alone: a copy beside each, or each replaced with `--in-place`. The copies an earlier run wrote, named `(upgraded)`, are left alone. A project it cannot read, or one the editor has open, is said and skipped, and the rest go on; the run ends with the worst of their exit codes (see [Exit codes](../command-line.md#exit-codes)).

| Option | | Left out |
| --- | --- | --- |
| `--in-place` | Replace the project file itself; a backup of it is kept, as a save keeps one. | A copy beside it, named `<name> (upgraded).sstmfproj` |
| `--out <file>` | Where to write the upgraded project; one project only. | |
| `-r`, `--recursive` | With a folder: the projects in the folders inside it too. | Only those in the folder itself |

**Output.** The file written and its format, with the format it was in, then each change the upgrade made — for each project, given a folder, ending with how many were upgraded. `sstmf info` says the same without writing anything.

**Examples.**

```sh
sstmf upgrade Rocks.sstmfproj
sstmf upgrade Rocks.sstmfproj --in-place
sstmf upgrade Projects -r
sstmf upgrade Projects --recursive --in-place
```

## pack {#pack}

```text
sstmf pack <project> [--out <file>] [options]
```

Writes a copy of a project with every file it links — textures, models, environment maps — taken inside it, ready to archive or send. The project itself is left as it is.

| Option | | Left out |
| --- | --- | --- |
| `--out <file>` | Where to write the packed copy. It cannot be the project itself. | `<name> (packed).sstmfproj` beside it |

**Output.** The file written and how many linked files it holds, then each one.

**Exit codes.** 0; 1 while a linked file is missing (each is named, and nothing is written); 2 when `--out` names the project itself; 5 when `--out` names a project the editor has open.

**Examples.**

```sh
sstmf pack Rocks.sstmfproj
sstmf pack Rocks.sstmfproj --out send/Rocks.sstmfproj
```
