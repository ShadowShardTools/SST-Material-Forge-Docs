---
title: Studio pipeline
description: The command line on render nodes and in a studio pipeline — licences, config files, runs from data, preset files, checks, reviews, the server and Python.
sidebar_position: 2
---

The command line is also made for machines nobody sits at: render nodes, build servers and a studio's own tools. This page covers setting a render node up, the settings a whole farm shares, runs driven from data, quality checks, reviews, a server that stays warm, and the Python client. Every command and option is in the [command reference](./commands/inspect.md); ready-made scripts are in [Scripts and build machines](../how-to/command-line/scripts-and-build-machines.md).

## Render nodes {#render-nodes}

A render node is any machine that runs `sstmf` for others: a farm's, or a build server. It needs a graphics card with WebGPU, as the editor does (Direct3D 12 on Windows, Vulkan on Linux), and a licence (below). It needs no display, nobody signed in to Steam, and no window ever opens.

- **Which GPU.** `sstmf gpus` lists the machine's graphics cards, numbered, and says which one the run got. `--gpu 1` runs on the second, `--gpu` with a word of a card's name on the card whose name has it, and on Windows `--gpu high` or `--gpu low` on the fast or the power-saving one. SSTMF_GPU sets it for every run on the machine. A machine with four cards runs four commands at once, one on each. The numbers hold until the machine restarts.
- **Sharing a card.** `--gpu-memory <MB>` caps the memory a run holds its node outputs in, so several runs share one card; an export larger than that is rendered in tiles, as the editor's are, and comes out the same.
- **Hung or lost.** `--timeout <seconds>` stops a run that has not finished: exit code 8. When the GPU stops responding (a driver reset), the command runs once more on a fresh device; lost again, it ends with exit code 7, so the farm's manager can send it to another machine rather than count it as failed.
- **The same bytes.** The same project, settings, version and GPU give the same files. Two different cards may differ in the last bits of a map; the export manifest records the GPU each file was made on.

**A Linux node.** A Linux render node needs no desktop and no display server. Started with no display (DISPLAY and WAYLAND_DISPLAY unset, as on a server), the command line renders off screen by itself. What it needs:

- A Vulkan driver for the card: `vulkaninfo --summary` should list it. A run that finds only the system's software renderer (the CPU drawing what the GPU should) warns, as it would be slow and can come out black. A node with no GPU at all can run with `--software`, on the software GPU that comes with the application: correct, but many times slower.
- The AppImage unpacked once, so the node needs no FUSE: `"./SST Material Forge 2027.0.0.AppImage" --appimage-extract` writes a `squashfs-root` folder; the command is `squashfs-root/sstmf` and the Python client is in `squashfs-root/python`.
- The libraries any desktop application needs, which a minimal server install may lack: run `sstmf gpus` once, and a missing one is named in its error, to install from your distribution's packages.
- On a machine with several cards, `--gpu` chooses among those the open-source drivers run; with other drivers, limit the cards a process sees by the driver's own means.

A container image is not provided: build one from the list above, with the host's GPU and its Vulkan driver passed through to it.

## Studio licences {#studio-licences}

A render node runs on a **studio licence**: a small file the publisher issues with a studio's agreement, which says the studio's name, how many render nodes it covers, the version year and when it ends, if it does. It is checked on the machine itself, against a key inside the application, with nothing sent anywhere: no internet, no Steam on the node. The file is readable, and it is signed, so a changed one is refused.

A run finds the licence in this order: `--licence <file>`, then the file SSTMF_LICENCE names, then `studio.sstmflicence` beside the application or in the user data folder, which is the year's own (`%APPDATA%\SST Material Forge 2027` on Windows, `~/.config/SST Material Forge 2027` on Linux). A licence that was named but does not hold — expired, for another version year, changed — ends the run with exit code 6 and says why; one only found beside the application, that does not hold, is passed over for Steam. `sstmf licence` says what a run goes by. The editor's own window still runs through Steam.

## Defaults and environment {#defaults-and-environment}

Options a farm gives every run go in a config file rather than every command line. `sstmf.json` beside the project, then `sstmf.json` in the user data folder (or the file SSTMF_CONFIG names), give any option's default: an `"all"` section for every command that takes the option, and a section for each command over it. Paths in it are read from the file's own folder, and a mistake in it — not JSON, a section that is not a command, an option the command does not take, a value of the wrong kind — is said with the file's name (exit code 2). Keys beginning with `$` are passed over, for notes. Help never reads config files.

```json
{
  "all": { "gpu-memory": 4096, "timeout": 1800 },
  "export": { "resolution": 2048, "preset-file": "studio-presets.json", "out": "maps" }
}
```

A value is what the command line would take: a number or text, `true` for a flag, a list for an option given more than once or taking several values (`"resolution": [1024, 2048]`). `set` and the other `name=value` options take an object, `{ "Seed": 4, "Tint": "#ff0000" }`, or a list of `"name=value"` texts; the command line's own `--set` for an input wins over the file's, and the file's other inputs are still set.

Where one option is given in several places, the first of these wins:

1. The command line.
2. Its environment variable, for `--gpu` (SSTMF_GPU), `--licence` (SSTMF_LICENCE) and `--library` (SSTMF_LIBRARY).
3. `sstmf.json` beside the project: the command's own section, then `"all"`.
4. The user's `sstmf.json`, or SSTMF_CONFIG's file: the same.
5. The option's default.

`--preset-file` from the command line or a config file wins over SSTMF_PRESET_FILE. `--verbose` names the config files a run read.

| Variable | Sets |
| --- | --- |
| `SSTMF_GPU` | `--gpu` for every run |
| `SSTMF_LICENCE` | The studio licence file |
| `SSTMF_CONFIG` | The user's config file, in place of the one in the user data folder; a file named here that is not there ends every run with exit code 2 |
| `SSTMF_LIBRARY` | The asset library `library` and `serve` use: a shared one on a network folder, say |
| `SSTMF_PRESET_FILE` | The studio preset file, for the command line and the editor's Export dialog |
| `SSTMF_SERVER` | The server every command is sent to (see [The server](#the-server)) |
| `SSTMF_APP` | The application the Python client starts |

**Linked files on other machines.** A project made where its linked files are under `D:/Assets` and rendered where they are under `/mnt/assets` reads them there with `--remap "D:/Assets=/mnt/assets"` for one run, on any command (given again for more folders), or keeps the new place with `sstmf relink <project> --map "D:/Assets=/mnt/assets" --save`. Folders are matched whole, with either slash, the longest first.

## Runs driven from data {#runs-driven-from-data}

- **Files as inputs.** `--set Albedo=scans/boulder.png` gives a texture input an image on disk, a model input a model file, a vector image input an SVG — each imported for the run and taken out after it, so the project is left as it was. `--set Label=@notes.txt` reads a value from a file (`@@` for a value that starts with @).
- **Variations.** `--vary Seed=1..50` runs a command once for each value, in one start of the application: a range (`Scale=0..1:0.25` in steps), or the option repeated for a list (`--vary Tint=#ff0000 --vary Tint=#00ff00`); several inputs run each combination. Each run's files go in a folder named for its values inside `--out`. `--table runs.csv` (or JSON) runs once for each row, its columns being inputs (`Material/Input` for one material) and an `out` column saying where that row's files go. `export`, `render` and `thumbnails` take both. A run's folder is named for its values, each input's name (after its material) and value joined by `-`, several by `_`: `Seed-12`, `Wetness-0.5_Tint-ff0000`; `render` adds the same to its file's name. A table's `out` paths are read from the table's folder, and a JSON table is a list of objects or `{ "rows": [ … ] }`. One command runs at most 10,000 variations. Recipes are in [Exporting in batches](../how-to/command-line/export-in-batches.md#variations).
- **Only some maps.** `export --map normal --map "base*"` writes only the files holding those maps, an engine's packed file whole; `export --node Granite/Blur` writes one node's output alone, to check a step of a graph (see [Choosing the maps](./commands/export.md#choosing-the-maps)).
- **File names.** `export --name "{package}/{material}/T_{material}_{map}{variant}"` names each file from a template, inside `--out`, its folders made; the extension is added. The tokens are `{project}`, `{package}`, `{material}`, `{slug}`, `{map}`, `{size}`, `{preset}`, `{variant}` and `{format}`. Two files given one name stop the material, saying which tokens it lacks.
- **Manifests.** `export --manifest maps/manifest.json` also writes a JSON file of every file written: its material, map, channels, preset, format, bits, color space (`linear` for a data map), size in bytes and SHA-256 hash; each material's key and the settings used; the version and the GPU. With `--skip-unchanged`, the next run reads it and exports only the materials whose maps would differ — or whose files were changed or deleted since — and carries the rest into the new manifest. A material's key changes whenever anything that makes its maps does.

## Preset files {#preset-files}

A studio's own export presets live in one JSON file, shared by every artist's editor and every render node: the files its engine reads, each packed as it wants, in its format, bit depth and color space, with the normal map's convention and a name template.

```json
{
  "presets": [
    {
      "id": "studio",
      "label": "Studio PBR",
      "normals": "directx",
      "name": "{material}/T_{material}_{map}",
      "maps": [
        { "suffix": "BC", "channel": "baseColor" },
        { "suffix": "ORM", "pack": "ao, roughness, metallic" },
        { "suffix": "MS", "pack": ["metallic", "ao", 0, "1-roughness"] },
        { "suffix": "N", "channel": "normal", "format": "png", "bits": 16 },
        { "suffix": "H", "channel": "height", "format": "exr32" }
      ]
    }
  ]
}
```

Each file is one channel, or a pack of 1, 3 or 4 slots, red first. A slot is a material channel by its id, name or file suffix (`ao`, `basecolor`, `roughness`…), one component of a color (`baseColor.g`), a channel inverted (`1-roughness`), or a number. A file's format is a format's id (`png16`, `exr32`, `dds-bc1`) or a type and `bits`; `"colorSpace"` is `srgb`, `linear`, `acescg`, `aces2065-1` or `display-p3`, where the channel's own is not wanted: a color channel is converted into it, while `linear` on a data channel or a pack keeps it as computed. `export --colorspace` overrides it for color maps. `{map}` in the name template is the file's suffix.

On the command line, `--preset-file studio-presets.json` (or a config file's, or SSTMF_PRESET_FILE) adds the file's presets to the engine presets: `--engine studio` picks one by its id or label. A file of one preset, named by `--preset-file` or a config file, needs no `--engine`; one named only by SSTMF_PRESET_FILE is offered, not chosen for you. In the editor, **Settings → Editor → Export** chooses the file, and the Export dialog lists its presets first, marked "(studio)"; SSTMF_PRESET_FILE, where it is set, wins over the setting. A mistake in the file is said with where it is.

**All maps in one file.** `export --layers` writes each material's maps as the layers of one OpenEXR file — `basecolor.R`, `basecolor.G`, `basecolor.B`, `roughness.Y` — half float, or full float with `--format exr32`; with an engine or studio preset, its packed files are the layers. It is one file a material, or one for each preset `--preset` exports.

## Scripts that edit projects {#scripts-that-edit-projects}

Every option of these commands is under [Baking and changing projects](./commands/change-projects.md), [inputs](./commands/inspect.md#inputs) and [Asset library from the command line](./commands/library.md).

- `sstmf inputs <project>` lists each material's inputs — type, group, range, choices, default and what each is set to — for a studio's own tool to draw controls for them; `--json` for the tool to read.
- `sstmf edit <project>` changes it as the editor would, each change through the editor's own actions: a [graph script](./commands/change-projects.md#graph-scripts) of steps with `--script steps.json` that adds, wires and removes nodes and adds inputs, or the same one at a time with `--add-node`, `--connect`, `--disconnect` and `--remove-node`; `--default Material/Input=value`, `--setting "Material/Node.Setting=value"` (the node by its id, or its type's name where the material has one), `--rename Path=Name`, `--add <file>` with `--into Package/Folder`, `--assign "Scene/Model/Slot=Material"`; then `--save`, or `--out` for a new file.
- `sstmf bake --low Crate_low.fbx --high Crate_high.fbx --maps normal,ao --out maps` bakes model files with no project, and `sstmf bake BakeSetup.sstmfproj --low … --high … --out maps` bakes them with a project's Model Bake settings, the project left as it was; `--size`, `--uv-set` and `--setting "Name=value"` change any setting for the run (see [bake](./commands/change-projects.md#bake)). `sstmf info Crate_low.fbx` says first what a model holds: its slots, UV sets and UDIM tiles, and its checks.
- `sstmf new <template> --out <file> --set …` makes a project from a template, the values kept as its materials' Settings and the files given to `--set` taken in. An existing file is written over only with `--force`.
- `sstmf library list | add | remove` works on the asset library — `--library <folder>` or SSTMF_LIBRARY points one run at a studio's shared one: `library add Props.sstmfproj --material "Painted Wood" --into Wood` keeps a material as a file of its own, or as a package file where it uses anything else, `library add Rust.png --into Textures/Metal` a texture, `library remove` sends one to the recycle bin.

## Quality checks {#quality-checks}

The commands are described in full under [Checking and comparing](./commands/check-and-compare.md); a build step using them is in [Scripts and build machines](../how-to/command-line/scripts-and-build-machines.md#regression-gate).

**Rules.** `sstmf check <project> --rules studio-rules.json` holds a project to a studio's rules, read from what it holds, with nothing evaluated:

```json
{
  "rules": [
    { "rule": "material-name", "pattern": "^M_[A-Za-z]+$", "name": "Material names" },
    { "rule": "file-name", "pattern": "^T_", "kinds": ["texture"], "severity": "warning" },
    { "rule": "max-resolution", "value": 4096 },
    { "rule": "max-texture-size", "value": 8192 },
    { "rule": "max-file-size", "value": 200 },
    { "rule": "required-maps", "preset": "studio", "maps": ["BC", "ORM", "N"] },
    { "rule": "linked-under", "folders": ["//server/assets"] },
    { "rule": "no-missing" }
  ]
}
```

`material-name` and `file-name` take a pattern (a regular expression; `kinds` narrows the files: texture, model, environment-map…); `max-resolution` caps a material's size, `max-texture-size` an image's larger side, `max-file-size` a file's megabytes; `required-maps` names the maps each material must fill — channels (`baseColor`, `normal`), or with a `preset` the files it writes (`orm`, or a preset file's suffixes), case aside; `linked-under` the folders linked files must be under; `no-missing` fails on any missing file. Each rule is an `error` (the default) or a `warning`, and may have a `name` for the report. `--report check.xml` writes a JUnit XML report, which continuous integration servers read: a test case for each rule, failed by its errors.

**Images.** `sstmf compare approved out --mean 0.002 --percentile 99.9:0.02 --diff diffs` holds the maps a project makes now against approved ones, file by file (a file in one folder only fails). A pixel's difference is its largest channel's, in 0 to 1 (one 8-bit step is 0.0039): `--mean` caps the average, `--max` any one pixel, `--percentile P:difference` what P percent of pixels must be within. With none given the images must be the same. `--diff` writes a difference image for each pair past its tolerances (`--scale 10` to see small ones), `--report` a JUnit report. It exits 1 past them, and needs no GPU.

**Projects.** `sstmf diff before.sstmfproj after.sstmfproj` says what changed between two versions of a project: materials, folders and resources added, removed, renamed or moved; nodes added and removed, their parameters and settings, wires; scenes and render profiles. Where nodes sit is left out unless `--layout`; `--json` for scripts; `--fail` exits 1 on a difference. It reads the two files without opening them in an editor and needs no GPU. Version control systems that call an external diff tool with the two files' paths can call `sstmf diff`, so a project's history reads as changes rather than as a changed archive.

## Reviews {#reviews}

See also [Rendering and reviews](./commands/render.md) and [Renders and reviews](../how-to/command-line/render-and-review.md).

- `sstmf contact-sheet <project> --out review.png` pictures every material, or those `--material` names, on a scene's models, seen by its camera, in one grid image — as near a square as they make, or `--columns` across — each named underneath (`--plain` for none). `--size` is each picture's, 64 to 1024. The project is left as it is.
- `sstmf render <project> --turntable 36 --out turn_####.png` renders the scene's models turning once about their middle, 36 frames here, the lights, the environment and the camera still; `####` in the name is the frame's number, or `_0000` is added.

## Watching a project {#watching-a-project}

Every option is under [watch](./commands/export.md#watch).

`sstmf watch <project> --out maps` exports as `export` does, then again each time the project file changes — saved from the editor — or a file it reads: a linked texture or model written by another program, a file given to `--set`. A file is read once it has stopped changing, so one still being written is not read half done. A project that cannot be read is said and watched on. With `--manifest` and `--skip-unchanged`, only the materials that changed are written again. `--interval` sets how often it looks, 0.2 to 60 seconds (1 by default). It runs until <kbd>Ctrl</kbd>+<kbd>C</kbd>, which ends it with exit code 130.

## The server {#the-server}

Every start of the application pays for the GPU and the shaders it compiles — a second or two, and longer for the ray tracer's. `sstmf serve` pays it once: it stays running and takes commands, one at a time in the order they came, its GPU, shaders and cache kept warm between them. Each command reads its project afresh.

- `sstmf serve` takes requests on standard input and answers on standard output, for a program that starts it.
- `sstmf serve --listen farm` takes them on a local socket — a named pipe on Windows — that any number of programs on the same machine connect to. It never opens a network port; on Linux the socket can be used by the user who started it only. The name stands for `\\.\pipe\farm` on Windows, and on Linux for `farm.sock` in the folder XDG_RUNTIME_DIR names, or else `farm-<user id>.sock` in the temporary folder.
- Any command given `--server farm`, or run with SSTMF_SERVER set, is sent to that server: its output and exit code are as if it had run where it was typed, and it starts no GPU there. With no server answering it ends with exit code 9. `serve`, `watch` and `help` always run where they are typed.

The GPU and the licence are the server's, chosen when it starts; `--gpu-memory` and `--timeout` hold for one command. A command whose GPU is lost runs once more on a fresh device. When standard input ends, the queue is finished and the server exits; <kbd>Ctrl</kbd>+<kbd>C</kbd> drops the queue, stops the running command and exits.

**Writing a client.** Every message is one JSON object on a line. The server greets each client with `{"type":"hello","protocol":1,"app":…,"version":…}`; a client that speaks another protocol should stop there. A client sends:

| Request | Does |
| --- | --- |
| `{"op":"run","id":"1","args":["export","Rock.sstmfproj","--out","maps"],"cwd":"/projects/rock"}` | Queues a command, its words as the command line takes them; `cwd` is the folder its paths are read from. `"output":"text"` sends its lines as printed rather than as JSON. |
| `{"op":"cancel","id":"1"}` | Cancels one of the client's own requests, queued or running: it ends with code 130. |
| `{"op":"status","id":"s"}` | Answered with whether the GPU is up, what runs and what waits. |
| `{"op":"shutdown"}` | Drops the queue, stops the running command and exits. |

Each request's events carry its `id`: `queued` (with how many are `ahead`), `started`, then the lines `--json` writes — `progress`, `message`, `result`, `end` — and last `done` with its exit `code` (and `"cancelled": true` for one cancelled). Lines a command writes that are not JSON — a warning the server adds — come as `line` events with their `stream` and `text`. A `status` request is answered with a `status` event: `ready` (whether the GPU is up), `running` (the client's own request's id, `"another client"`, or `null`), `queued` (the client's own ids waiting) and `waiting` (how many wait in all). A `cwd` must be a full path; left out, it is the folder the server was started in. A request the server cannot take is answered with an `error` event, with its `message`. Fields and event types a client does not know should be ignored: later versions of protocol 1 may add them.

## For AI agents {#mcp}

`sstmf serve --mcp` is a server for AI agents and the programs that run them: it speaks the Model Context Protocol (MCP) on standard input and output, so an agent's client starts it as one of its tools' servers. Its tools are the commands — `info`, `inputs`, `check`, `export`, `render`, `bake`, `thumbnails`, `docs`, `edit`, `upgrade` and the rest — each taking the command's arguments and options by name, typed as the command takes them: a flag is `true` or `false`, a repeatable option a list, `--set` an object of inputs and values. `help`, `serve`, `watch`, `library`, `plugin`, `licence` and `jobs` are not tools, and `run` runs only the plugins you installed yourself. Each call runs as a command of the server's queue, one at a time, its GPU and shaders kept warm; it answers with what the command said, its exit code and, as structured content, the `result` its `--json` gives. Progress is told where the client asks for it, and a call the client cancels stops.

An agent's commands are kept to the folders the server was given:

- `--read-root <folder>` names a folder they may read files in; `--write-root <folder>` one they may read and write in. Either can be given more than once. With neither, it is the folder the server was started in.
- Every file a command opens, reads, lists or writes is checked, whatever named it: an option, the project, a linked file or a model. Links on disk are followed first, so a link inside a root cannot lead out of it.
- A path outside every root is refused, and the call ends with an error that says so. A linked file outside them is read as missing, so the copy the project keeps is used.

The [refusal for a project open in the editor](./command-line.md#open-in-the-editor) still holds.

An agent client's settings name the command and its arguments, as in this example:

```json
{
  "mcpServers": {
    "sstmf": {
      "command": "sstmf",
      "args": ["serve", "--mcp", "--read-root", "D:/Assets", "--write-root", "D:/Exports"]
    }
  }
}
```

## Python {#python}

A Python client ships with the application, in the `python` folder beside it: `sstmf.py`, one file, no dependencies, Python 3.8 or later. Copy it beside your script or put its folder on PYTHONPATH. It finds the application it was installed with, or the one SSTMF_APP names.

```python
import sstmf

app = sstmf.App()
result = app.run("export", "Rock.sstmfproj", "--out", "maps")
result.check()                      # raises sstmf.CommandFailed unless it ended with code 0
print(result.data["materials"])

with app.serve() as server:         # a server of the script's own: start-up paid once
    for seed in range(50):
        server.run("export", "Rock.sstmfproj", "--set", f"Seed={seed}", "--out", f"rocks/{seed}").check()

with sstmf.connect("farm") as server:  # one started with `sstmf serve --listen farm`
    request = server.submit("render", "Shot.sstmfproj", "--out", "shot.png", on_event=print)
    result = request.wait()
```

A `Result` holds the exit `code`, the `data` the command gave, its `messages` and its `lines`; `ok` says whether it ended with code 0. A `Request` from `submit` can be waited on or `cancel`led, and `on_event` sees each event as it comes. `status()` and `shutdown()` ask the server as the requests above do; a server gone before a request ended raises `sstmf.ServerGone`.
