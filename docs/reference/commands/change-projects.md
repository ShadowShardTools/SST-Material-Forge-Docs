---
title: Baking and changing projects
description: The bake, edit, new, relink, upgrade and pack commands — Model Bake nodes run from a script, projects changed and saved as the editor would, made from templates, pointed at moved files, upgraded and packed.
sidebar_position: 5
---

These commands change a project, or write a new one. Each change is made by the editor's own actions, as one made by hand, and saved as a save in the editor saves. Each also takes the [options every command takes](../command-line.md#common-options).

**Where the result goes.** `edit` and `relink` need `--save`, to save the project in place, or `--out <file>`, to save it as another file and leave this one as it was — never both; a change nobody keeps is refused (exit code 2). `bake` keeps its maps only with `--save`. `upgrade` and `pack` write a copy beside the project unless told otherwise. A command that would write over a project the editor has open is refused with exit code 5 (see [A project open in the editor](../command-line.md#open-in-the-editor)).

## bake {#bake}

```text
sstmf bake <project> [--node <which>]… [--save] [options]
```

Runs the project's Model Bake nodes one after another, as the editor queues them, each followed to its end. Maps already baked for the same settings are kept, not baked again.

| Option | | Left out |
| --- | --- | --- |
| `--node <which>` | Which Model Bake nodes: a material's name, for every one in it, or a node's id (`Material/id` for one in a given material). Repeatable. | Every Model Bake node |
| `--save` | Save the project with the baked maps in it, as saving in the editor does. | The maps are made and let go: a check that the bake runs |

**Output.** Each bake's warnings, then `<n> of <m> Model Bake nodes baked`, and where the project was saved.

**Exit codes.** 0; 1 when the project has no Model Bake node or a bake did not finish (the error says why); 5 with `--save` while the editor has the project open.

**Examples.**

```sh
sstmf bake Crate.sstmfproj --save
sstmf bake Crate.sstmfproj --node "Crate Paint" --save
```

In a [job file](../command-line.md#job-files), a bake without `--save` followed by an export of the same project exports the maps just baked, without saving them into the project.

## edit {#edit}

```text
sstmf edit <project> [--default <Material/Input=value>]… [--setting <Material/Node.Setting=value>]…
           [--rename <Path=Name>]… [--add <file>]… [--into <Package/Folder>]
           [--assign <Scene/Model/Slot=Material>]… (--save | --out <file>) [options]
```

Changes a project as the editor would, and saves it. The changes are made in this order, whatever order they are typed in: files added, then defaults and settings set, then slots given materials, then names changed. So every change names things as the project had them before the run.

| Option | | |
| --- | --- | --- |
| `--default <Material/Input=value>` | An input's default, read as `--set` reads a value. | Repeatable |
| `--setting <Material/Node.Setting=value>` | A node's setting: the node by its id, or by its type's name where it is the material's only one; the setting by its name. A number, `true` or `false`, a choice, a color (`#rrggbb`) or text. A number past the setting's range is held to it, as typing it is, and the command says so. | Repeatable |
| `--rename <Path=Name>` | Renames a material, folder, package or any resource. A path is its place in the Explorer: `Package/Folder/Name`. | Repeatable |
| `--add <file>` | Adds a file as a resource: a texture, model, vector image, LUT, IES profile or custom node. | Repeatable |
| `--into <Package/Folder>` | The folder `--add` puts files in. | Left out: each kind's folder of the first package |
| `--assign <Scene/Model/Slot=Material>` | Puts a material on a slot of a model in a scene, as the model's Materials panel does. | Repeatable |
| `--save` | Save the project in place. | |
| `--out <file>` | Save it as another project file. | |

**Output.** How many changes were made and where the project was saved, then each change.

**Examples.**

```sh
sstmf edit Rocks.sstmfproj --default Granite/Seed=12 --save
sstmf edit Rocks.sstmfproj --setting "Granite/Levels.Gamma=1.4" --rename "Rocks/Materials/Granite=Granite Wet" --out "Rocks wet.sstmfproj"
sstmf edit Rocks.sstmfproj --add scans/moss.png --into Rocks/Resources --assign "Studio/Boulder/Rock=Granite" --save
```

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
```

Saves a project in this version's file format.

| Option | | Left out |
| --- | --- | --- |
| `--in-place` | Replace the project file itself; a backup of it is kept, as a save keeps one. | A copy beside it, named `<name> (upgraded).sstmfproj` |
| `--out <file>` | Where to write the upgraded project. | |

**Output.** The file written and its format, with the format it was in, then each change the upgrade made. `sstmf info` says the same without writing anything.

**Examples.**

```sh
sstmf upgrade Rocks.sstmfproj
sstmf upgrade Rocks.sstmfproj --in-place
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
