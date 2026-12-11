---
title: Command line
sidebar_position: 27
description: Running the application from a terminal to export, render, bake and check projects from scripts, with job files and exit codes.
---

The desktop application also runs from a terminal, without its window: export maps, render images, bake models and check projects from a script or on a build machine. It is the editor's own engine on your GPU, so what it writes is what the editor would write.

The command is `sstmf`, beside the application: `sstmf.cmd` on Windows, `sstmf` on Linux. The Windows installer asks whether to add its folder to your PATH, so that `sstmf` works in any terminal; otherwise give its full path, or add the folder yourself (from Steam, right-click the application in your library → **Manage → Browse local files** shows it). Bought on Steam, Steam must be running, as it must for the editor. The AppImage carries `sstmf` inside it: there, the command is the AppImage itself followed by `--cli --`, as in `"./SST Material Forge 2027.0.0.AppImage" --cli -- help` (its name in quotes, as it has spaces). Beside `sstmf` is `sstmf-2027`, named for the version's year: a production's scripts can name the year they were made for, and go on running it when a later year is installed too. With several years installed and on the PATH, a plain `sstmf` runs the newest year, whichever order they were installed in.

```sh
sstmf export Rocks.sstmfproj --out maps
sstmf render Rocks.sstmfproj --size 3840x2160 --out shot.png
sstmf help export
```

Paths are read from the folder the terminal is in, and a path with spaces goes in quotes. `sstmf help` lists the commands; `sstmf help <command>`, or `<command> --help`, says everything one takes, with examples. A mistyped command or option says what it could not read and, where it can, what you may have meant.

## Commands

| Command | What it does |
| --- | --- |
| `info <project>` | What a project holds — packages, materials, scenes, cameras, models — its file format, and what opening it would upgrade. Nothing is evaluated. |
| `inputs <project>` | Each material's inputs: type, range, choices, default and what each is set to, every value written as `--set` takes it. |
| `check <project>` | Opens a project and says everything the editor would warn of: missing linked files and textures, custom nodes that do not compile, models that could not be read. `--evaluate` evaluates every material too, to find those that fail; `--rules` holds it to a studio's rules (see [Studio pipeline](./studio-pipeline.md)). |
| `export <project>` | Writes materials' maps as the editor's export does. `--material` names one — by its name, its path in the Explorer or its id — and may be given again for more; every material without it. `--engine` writes the files an engine reads, packed maps included; `--preset <name>` exports one of a material's presets, `--preset all` every one; `--format`, `--normals opengl` or `directx`, `--quality`, `--resolution` and `--out <folder>` as the export dialog has them. `--list` lists the engines, formats and presets. `--name`, `--manifest`, `--preset-file` and `--layers`: see [Studio pipeline](./studio-pipeline.md). |
| `watch <project>` | Exports as `export` does, then again each time the project or a file it reads changes, until <kbd>Ctrl</kbd>+<kbd>C</kbd>. |
| `render <project> --out <file>` | Renders a scene's camera as **Render Image** does: `--scene` and `--camera` by name, `--renderer raster` or `raytraced`, `--profile`, `--size 1920x1080`, `--samples`. The format follows the file's extension, `--format` choosing where it has more than one (`exr16`, `exr32`); `--raw` writes a float file's light as rendered, before the render profile. `--turntable <frames>` renders the models turning once, a file a frame. |
| `thumbnails <project>` | A square picture of each material on a scene's models, seen by its camera, one PNG each: `--material`, `--scene`, `--camera`, `--size` (64 to 2048) and `--out <folder>`. The project is left as it is. |
| `bake <project>` | Runs Model Bake nodes — every one, or those `--node` names: a material, for every one in it, or a node's id — and with `--save` saves the project with their maps in it. Maps already baked for the same settings are kept, not baked again. |
| `upgrade <project>` | Saves a project in this version's file format: a copy beside it, named "(upgraded)", or `--out` somewhere else, or `--in-place` over it, keeping the original as a save does. |
| `pack <project>` | A copy of a project with every file it links taken inside it, ready to send: beside it, named "(packed)", or `--out`. Refused while a linked file is missing. |
| `edit <project>` | Changes a project as the editor would — input defaults, node settings, names, files added, materials put on slots — and saves it. |
| `new <template> --out <file>` | A new project from a template project, its materials set by `--set`. |
| `relink <project>` | Points its linked files from one folder to another, and saves it. |
| `library <action>` | Lists, adds to and takes out of an asset library: yours, or a shared one. |
| `compare <a> <b>` | Two images, or two folders of them, held to tolerances, with difference images. Needs no GPU. |
| `diff <a> <b>` | How one project differs from another: materials, nodes, settings, wires, resources, scenes. Needs no GPU. |
| `contact-sheet <project> --out <file>` | Every material, or those named, on a scene's models in one grid image, each named under it. |
| `serve` | Stays running and takes commands, its GPU and shaders kept warm (see [Studio pipeline](./studio-pipeline.md)). |
| `gpus` | The GPUs, numbered as `--gpu` takes them, and which one the run got. |
| `licence` | What the run is licensed by: a studio licence or Steam. |
| `nodes [filter]` | The node types, by name and category; `--details` adds each one's inputs, outputs and settings. |
| `jobs <file>` | Runs the commands a job file lists (below). |

`--set name=value`, on `export`, `watch`, `render`, `thumbnails` and `contact-sheet`, sets a material's input for that run only, as its Settings would: a number, a color (`#rrggbb`), `true` or `false`, a choice by its name, another material by its name, or a file (see [Studio pipeline](./studio-pipeline.md)). `Material/Input=value` sets it on one material only. The project file is not changed.

Every command also takes `--quiet` (errors and the result only), `--verbose` (progress and everything else), `--json` (one JSON object a line — progress, messages, the result, and the exit code last — for scripts to read) and `--log <file>` (every line written to a file as well), and those a render node uses: `--gpu`, `--gpu-memory`, `--timeout`, `--licence`, `--remap` and `--server`, under [Studio pipeline](./studio-pipeline.md).

A project the editor has open can still be read: `info`, `check`, `export`, `render` and `thumbnails` run on it as it was last saved. What would write over it — `bake --save`, `upgrade --in-place`, `edit --save`, `relink --save`, a copy written onto it — is refused while the editor has it open, so neither overwrites the other's work.

<kbd>Ctrl</kbd>+<kbd>C</kbd> stops a command at the next point it can; files it had finished stay written.

## Job files

Several commands in one start of the application: the GPU is started once, and shaders compiled for one job serve the next.

```json
{
  "jobs": [
    ["bake", "Crate.sstmfproj"],
    ["export", "Crate.sstmfproj", "--engine", "unreal", "--out", "maps"],
    ["render", "Crate.sstmfproj", "--out", "crate.png"]
  ]
}
```

`sstmf jobs nightly.json` runs them in order. Each job is a command line as a list of its words, and paths in it are read from the job file's folder. A job on the same project as the job before carries on with it as that one left it: the maps the bake above made, not saved, are the maps the export writes. Every job runs, and the exit code is the worst of theirs, unless `--stop-on-error` stops at the first that fails. `--json`, `--quiet` and `--verbose` given to `jobs` are handed on to every job that sets none of its own. A job file cannot hold a `watch`, which would never end.

## Exit codes

| Code | Means |
| --- | --- |
| 0 | Done |
| 1 | Finished, with errors |
| 2 | The command line could not be read |
| 3 | No GPU the application can use |
| 4 | The project could not be read |
| 5 | Refused: the editor has the project open |
| 6 | Not licensed to run |
| 7 | The GPU was lost, and again when tried once more |
| 8 | Stopped at its `--timeout` |
| 9 | No server answers at `--server` |
| 130 | Stopped before it finished (<kbd>Ctrl</kbd>+<kbd>C</kbd>) |
