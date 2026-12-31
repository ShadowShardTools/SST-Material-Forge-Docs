---
title: Looking inside projects
description: The info, inputs and nodes commands — what a project holds, its materials' inputs, and the node types — read without evaluating anything.
sidebar_position: 1
---

These commands read a project, or the application's node types, and evaluate nothing: they are quick, and safe to run on a project the editor has open. Each also takes the [options every command takes](../command-line.md#common-options); with `--json` their result is one `result` line whose `data` holds everything the text shows (see [JSON lines](../command-line.md#json-lines)).

## info {#info}

```text
sstmf info <project> [options]
sstmf info <model file> [options]
```

What a project holds — its packages, materials, subgraphs, scenes with their cameras, models, textures (environment maps among them), custom nodes, render effects, shader subgraphs, material shaders and linked files — and its file format. When the project was saved by an earlier version, it lists what opening it in this one would upgrade, and anything it would open without; when a newer version added nodes to it, the nodes it keeps but cannot evaluate. Nothing is evaluated.

| Argument | |
| --- | --- |
| `<project>` | The project file (`.sstmfproj`), or a model file (`.glb`, `.gltf`, `.obj`, `.fbx`, `.stl`) to describe alone. |

**Output.** The first line names the file and its format, with the format this version writes where they differ. Then, each under its heading: what opening it upgrades, packages with their counts of materials and subgraphs, each material by its path in the Explorer with its count of inputs and presets, subgraphs, each scene with its models, lights and environments and each camera's size and renderer, the counts of models, textures, environment maps, custom nodes, render effects, shader subgraphs and material shaders, and every linked file, marked `(missing)` where it is not on disk.

With `--json`, `data` also holds each material's id, inputs (as [`inputs`](#inputs) describes them) and resolution, each camera's id, and each model's file format and whether it is linked.

**A model file.** Given a model file in place of a project, `info` reads it as an import would, with the [Import settings](../settings/import.md)' defaults, and says what it holds: its format, vertices, triangles and size, each mesh with its triangles, each material slot with its triangles, each UV set with the UDIM tiles its triangles lie in, whether it has vertex colors, smoothing groups and tangents of its own, and the checks of its meshes as its Properties show them — triangles of no area, invalid numbers, triangles without UVs, flipped UVs and overlapping UV islands. Use it before a [bake](change-projects.md#bake) to see a model's slots and UV sets.

**Examples.**

```sh
sstmf info Rocks.sstmfproj
sstmf info Rocks.sstmfproj --json > rocks-info.jsonl
sstmf info Crate_low.fbx
```

**Exit codes.** 0; 2 when a model file cannot be read as a model; 4 when the project cannot be read (see [Exit codes](../command-line.md#exit-codes)).

## inputs {#inputs}

```text
sstmf inputs <project> [--material <name>]… [options]
```

Each material's inputs — the settings its Settings panel shows — with each one's type, range, choices, group, default and what it is set to now. Every value is written the way `--set` takes it, so a studio's own tool can draw controls for the inputs and hand the values back on a command line. Nothing is evaluated.

| Argument or option | | Left out |
| --- | --- | --- |
| `<project>` | The project file. | |
| `--material <name>` | A material, by its name, its path in the Explorer (`Package/Folder/Name`) or its id. Repeatable. | Every material |

**Output.** Each material's path, then a line an input: its name; its type (`whole` before a number type that takes whole numbers only), its choices, its range and its group; then its default and, where it differs, what it is set to. An input whose value can be set in the editor only says so. A material without inputs says `no inputs`.

**Examples.**

```sh
sstmf inputs Rocks.sstmfproj
sstmf inputs Rocks.sstmfproj --material Granite --json
```

```powershell
# PowerShell: every input of every material, as objects
$data = (sstmf inputs Rocks.sstmfproj --json | ForEach-Object { $_ | ConvertFrom-Json } | Where-Object type -eq 'result').data
$data.materials | ForEach-Object { $m = $_.material; $_.inputs | ForEach-Object { "$m/$($_.name)" } }
```

A material named here, or with `--material` anywhere, is looked up by its name first; where two materials share a name the command says so and lists their paths, and you give the path or id instead (exit code 2).

## nodes {#nodes}

```text
sstmf nodes [filter] [--details] [options]
```

The node types the Node menu offers — the project's own subgraphs and custom nodes among them — sorted by category and then by name.

| Argument or option | | Left out |
| --- | --- | --- |
| `[filter]` | Only node types whose name, type id or category holds this text, case ignored. | Every node type |
| `--details` | Every input, output and setting of each, with its type, and a setting's choices. | Name, category and type id only |

**Output.** Without `--details`, a line a node type, `Category / Name  (type-id)`, and their count last. With `--details`, each node type's line is followed by its description and a line for each input (`in`), output (`out`) and setting (`set`).

**Examples.**

```sh
sstmf nodes
sstmf nodes blur --details
sstmf nodes --json > nodes.jsonl
```

The type id is what a project file names a node type by.
