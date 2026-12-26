---
title: Command line
description: The sstmf command — where it is, how a command line is read on Windows and Linux, what it writes and where, the options every command takes, exit codes and job files.
sidebar_position: 1
---

The desktop application also runs from a terminal, without its window: it exports maps, renders images, bakes models and checks projects for a script or a build machine. It is the editor's own engine on your GPU, so what it writes is what the editor would write.

This page explains how the command line works — finding the command, how it reads what you type, what it prints and how it ends. Each command, with every option and examples, is in the [command reference](./commands/inspect.md); tasks such as exporting in batches or running on a build server are in the [command line recipes](../how-to/command-line/index.md).

## Quick start {#quick-start}

Open a terminal in the folder that holds a project, and try these three commands. The first starts nothing and needs no GPU; the other two use the GPU, as the editor does.

```sh
sstmf help
sstmf info Rocks.sstmfproj
sstmf export Rocks.sstmfproj --out maps
```

`sstmf help` lists the commands. This is what it prints (copied from this version):

```text
Usage: sstmf <command> [arguments] [options]

Commands:
  help           List the commands, or say more of one.
  info           What a project holds: its packages, materials, scenes, cameras and models, and its file's format.
  inputs         A project's materials' inputs: type, range, choices, default and what each is set to.
  check          Open a project and say everything the editor would warn of.
  upgrade        Save a project, or every project in a folder, in this version's file format.
  export         Write materials' maps to files, as the Export dialog writes them.
  watch          Export a project's maps, and again each time the project or a file it reads changes.
  render         Render a scene's camera to an image, as Render Image does.
  bake           Run Model Bake nodes, and with --save keep their maps in the project.
  thumbnails     Write materials' previews as square images: each material on a scene's models, seen by its camera.
  docs           Write a page for each material — its picture, inputs and maps — as Markdown, and with --html as HTML too.
  pack           Write a copy of a project with every file it links kept inside it, ready to send.
  edit           Change a project as the editor would, and save it: defaults, settings, names, resources, slots.
  new            Make a project from a studio's template: its materials set by --set, saved as a new file.
  relink         Point a project's linked files from one folder to another, and save it.
  library        List, add to and take out of an asset library: your own, or a studio's shared folder.
  plugin         List, install and remove plugins.
  run            Run a plugin's command on a project.
  serve          Stay running and take commands as JSON lines, the GPU and its shaders kept warm between them.
  compare        Compare two images, or two folders of them, against tolerances: exit 1 past them.
  diff           Say how one project differs from another: materials, nodes, parameters, wires, resources, scenes.
  contact-sheet  Picture materials on a scene's models in one grid image, each named under it, for reviews.
  nodes          List the node types: inputs, outputs and settings of each.
  gpus           List the GPUs, numbered as --gpu takes them, and say which one this run got.
  licence        Say what this run is licensed by: a studio licence (whose, for how many render nodes, until when) or Steam.
  jobs           Run the commands a job file lists, in one start: the GPU and the shaders it compiled are shared.

sstmf help <command>, or <command> --help, says more of one.

Defaults:
  Options left out are read from sstmf.json beside the project, then from sstmf.json in the user
  data folder (or the file SSTMF_CONFIG names): { "all": { "gpu-memory": 4096 }, "export": {
  "resolution": 2048 } }. A command's own section wins over "all"; the command line wins over both.

Exit codes:
  0  done
  1  finished, with errors
  2  the command line could not be read
  3  no GPU the app can use
  4  the project could not be read
  5  refused: the editor has the project open
  6  not licensed to run
  7  the GPU was lost, and again when tried once more
  8  stopped at its --timeout
  9  no server answers at --server
  130  stopped before it finished (Ctrl+C)

More in the user guide, under Command line: Help > User guide in the editor, or the online documentation.
```

`sstmf help export`, or `sstmf export --help`, prints everything one command takes, with examples. The help always matches the version installed, and needs neither a GPU nor a licence, so it is the first thing to try on a new machine.

## Getting the command {#getting-the-command}

The command is `sstmf`, in the application's folder: `sstmf.cmd` on Windows, `sstmf` on Linux. It starts the application without a window, runs one command and ends, so a terminal or a script waits for it and reads its exit code.

- **Windows.** The installer asks whether to add the application's folder to your PATH, so that `sstmf` works in any terminal (open a new terminal after installing). Otherwise give the command's full path, or add the folder yourself. From Steam, right-click the application in your library → **Manage → Browse local files** shows the folder. Bought on Steam, Steam must be running, as it must for the editor.
- **Linux, installed.** `sstmf` is beside the application's own launcher.
- **Linux, AppImage.** The AppImage holds the command: type the AppImage itself, then `--cli --`, then the command. Its name has spaces, so it goes in quotes: `"./SST Material Forge 2027.0.0.AppImage" --cli -- help`. On a render node, unpack it once instead (see [A Linux node](./studio-pipeline.md#render-nodes)).
- **Several version years.** Beside `sstmf` is `sstmf-2027`, named for the version's year. A production's scripts can name the year they were made for and go on running it when a later year is installed too. With several years installed and on the PATH, a plain `sstmf` runs the newest, whichever order they were installed in.

A machine with no one signed in to Steam — a render farm's node, a build server — runs on a studio licence instead (see [Studio licences](./studio-pipeline.md#studio-licences)).

## Reading a command line {#reading-a-command-line}

Every command line has the same shape: the command, then its arguments, then options, in any order after the command.

```text
sstmf <command> <arguments> [options]
```

The reference writes `<project>` for a value you put in, `[filter]` for an argument you may leave out, and `a|b` for a choice of one. The help printed by `sstmf help <command>` uses the same notation.

- **Options** begin with two dashes: `--out maps`, or with an equals sign, `--out=maps`. A flag takes no value: `--save`. Option names are read whatever their case, and so are choices (`--normals DirectX`); names of materials, scenes and files are matched as the project has them.
- **Options given more than once** — `--material`, `--set`, `--preset`, `--remap` and others the reference marks *repeatable* — keep every value, in order. Any other option given twice is a mistake the command line says.
- **Help.** `--help`, `-h` or `-?` after any command prints its help and does nothing else.
- **`--` ends the options.** Every word after it is an argument, even one that begins with dashes: `sstmf info -- --odd-name.sstmfproj`.
- **Paths** are read from the folder the terminal is in; in a [job file](#job-files) or a [config file](./studio-pipeline.md#defaults-and-environment), from that file's folder. Either slash works on Windows.
- **Sizes** are `1920x1080`, or one number for a square.
- **Mistakes** are said with the help to read, and end with exit code 2. A mistyped command or option says what you may have meant:

```text
$ sstmf exprot Rocks.sstmfproj
error: Unknown command "exprot". Did you mean "export"? Type `help` for the list.

$ sstmf export Rocks.sstmfproj --resolutoin 2048
error: "export" has no option --resolutoin. Did you mean --resolution?
See `sstmf help export`.

$ sstmf render Rocks.sstmfproj
error: "render" needs --out: The image file to write: .png, .exr, .tif, .jpg…
See `sstmf help render`.
```

The output above is this version's own. (Where an example shows output, the line typed begins with a `$` prompt: type what comes after it.)

### Spaces and quoting on Windows and Linux {#quoting}

A value with spaces goes in quotes, or the shell splits it into two words:

```text
$ sstmf export My Rocks.sstmfproj
error: "export" takes 1 argument; it was given 2: "My" "Rocks.sstmfproj". A path with spaces goes in quotes.
See `sstmf help export`.
```

The shells quote differently. Each line below does the same thing:

```powershell
# PowerShell (Windows)
sstmf export "My Rocks.sstmfproj" --material "Brick Wall" --out "D:\Maps\Brick Wall"
sstmf export "My Rocks.sstmfproj" --name '{material}/T_{material}_{map}' --out maps
```

```bat
:: Command Prompt (Windows)
sstmf export "My Rocks.sstmfproj" --material "Brick Wall" --out "D:\Maps\Brick Wall"
sstmf export "My Rocks.sstmfproj" --name "{material}/T_{material}_{map}" --out maps
```

```bash
# bash and other Linux shells
sstmf export "My Rocks.sstmfproj" --material "Brick Wall" --out "$HOME/maps/Brick Wall"
sstmf export "My Rocks.sstmfproj" --name '{material}/T_{material}_{map}' --out maps
```

- In PowerShell, braces in a bare word start a script block: put `{…}` templates in quotes, single quotes being the safest. A `#` at the start of a bare word starts a comment, so `--set Tint=#ff8800` is fine but `--set "#ff8800"` needs its quotes.
- In bash, `$` and `!` inside double quotes are read by the shell: put such values in single quotes.
- On Windows `sstmf` is a batch script, so Command Prompt reads its words once more: a value holding `&`, `|`, `<`, `>`, `^` or `%` can be cut there even when PowerShell passed it whole. Put such a value in a file and give `--set Label=@label.txt`, or put the command in a [job file](#job-files), which no shell reads.
- To continue a long command on the next line, end the line with `` ` `` in PowerShell, `^` in Command Prompt and `\` in bash.

## What it writes {#output}

A command writes its result — the files it wrote, what it found — to standard output, and its errors and warnings to the error stream, each beginning `error:` or `warning:`. So `sstmf info Rocks.sstmfproj > info.txt` keeps the result, while problems still show in the terminal.

| Option | What is written |
| --- | --- |
| *(none)* | Errors, warnings, notices and the result. |
| `--quiet` | Errors and the result only. |
| `--verbose` | Everything, with progress in steps of a tenth (`Exporting Granite at 2048… 40%`) and the config files a run read. |
| `--json` | One JSON object a line, everything on standard output: for scripts (below). |
| `--log <file>` | Every line written to the file as well, when the command ends. |

When the reader of the output goes away, as in `sstmf export … | head -1`, the command still runs to its end.

### JSON lines {#json-lines}

With `--json` every line is one JSON object with a `type`, so a script reads the run as it goes rather than parsing text:

| `type` | Fields | Written |
| --- | --- | --- |
| `progress` | `fraction` (0 to 1, or `null` when it cannot tell), `text` | As the work goes on. |
| `message` | `level` (`error`, `warning`, `info` or `verbose`), `text`, and `links` to what it names | Whenever the command or the editor says something. |
| `result` | `command`, `data` — what the command found or made | Once, at the end of the work (a job file: once a job). |
| `end` | `command`, `code` (the exit code), `errors`, `warnings` | Last. |

Each command's `data` holds what its text result says, in fields: `export` gives `folder`, `materials` (each with its `files`), `unchanged` and `manifest`; `render` gives `file` (or `files` for a turntable or several sizes); `info` the whole project's contents. The [command reference](./commands/inspect.md) lists them.

`sstmf help --json` describes the commands themselves as data, for a wrapper or shell completion: its `result` holds `commands` — each with its `arguments` and `options` (each option's `kind`, `choices`, `default`, and whether it is `repeat`ed or takes a comma `list`), whether it `takesProject`, what it `writes` and its `examples` — then `commonOptions` and `exitCodes` (each `code`, `name` and `meaning`). `sstmf help export --json` describes one command.

A few lines come from before the command starts and are never JSON: a run refused its licence, a GPU named that is not there, or the GPU lost and tried once more. They are on the error stream, beginning `error:` or `warning:`. The browser engine the application is built on may also write lines of its own to the error stream, beginning with `[` and a process number; scripts can pass over them.

Reading a run's result in a script:

```powershell
# PowerShell: the files an export wrote
$lines = sstmf export Rocks.sstmfproj --out maps --json | ForEach-Object { $_ | ConvertFrom-Json }
$result = $lines | Where-Object type -eq 'result'
$result.data.materials | ForEach-Object { $_.files }
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
```

```bash
# bash, reading the lines with Python 3
sstmf export Rocks.sstmfproj --out maps --json > run.jsonl
code=$?
python3 -c 'import json,sys
for line in open(sys.argv[1]):
    e = json.loads(line)
    if e["type"] == "result":
        for m in e["data"]["materials"]: print("\n".join(m["files"]))' run.jsonl
exit $code
```

For more than a line or two, the [Python client](./studio-pipeline.md#python) does this for you.

## Options every command takes {#common-options}

Besides `--help`, `--quiet`, `--verbose`, `--json` and `--log` (above), every command takes these. They matter most on render nodes; each is explained under [Studio pipeline](./studio-pipeline.md).

| Option | What it does | Left out |
| --- | --- | --- |
| `--gpu <gpu>` | The GPU to run on: its number from `sstmf gpus`, or a word of its name; `high` or `low` on Windows. In a job file, the whole run's. | `SSTMF_GPU`, else the fast GPU |
| `--software` | Runs on the software GPU that comes with the application, on the CPU, for a machine with no GPU driver: the same shaders and the same results, many times slower. Not with `--gpu`. A config file's `"software": true` sets it for every run (see [No GPU](./commands/troubleshooting.md#no-gpu)). | The GPU |
| `--gpu-memory <MB>` | GPU memory the run may hold node outputs in, 256 to 131072 megabytes, so several runs share a GPU; exports past it are cut into tiles. | The editor's Auto: a share of the GPU's memory |
| `--timeout <seconds>` | Stops a run that has not finished: exit code 8. From 1 to 2,000,000 seconds (about 23 days); a value outside that is refused with exit code 2. | No limit |
| `--remap <From=To>` | Reads linked files under one folder from another, for this run: `"D:/Assets=/mnt/assets"`. Repeatable. | — |
| `--licence <file>` | A studio licence file. | `SSTMF_LICENCE`, else `studio.sstmflicence` beside the application or in the user data folder, else Steam |
| `--server <name>` | Sends the command to a running server (`sstmf serve --listen <name>`). | `SSTMF_SERVER`, else runs here |

Options a farm gives every run can be set once in a config file, `sstmf.json`, instead (see [Defaults and environment](./studio-pipeline.md#defaults-and-environment)).

## Commands {#commands}

| Command | What it does | Reference |
| --- | --- | --- |
| `info <project>` | What a project holds and its file format. Nothing is evaluated. | [Looking inside projects](./commands/inspect.md#info) |
| `inputs <project>` | Each material's inputs, every value written as `--set` takes it. | [Looking inside projects](./commands/inspect.md#inputs) |
| `nodes [filter]` | The node types, by name and category; `--details` for their ports and settings. | [Looking inside projects](./commands/inspect.md#nodes) |
| `check <project>` | Everything the editor would warn of; `--evaluate` evaluates every material; `--rules` holds it to a studio's rules. | [Checking and comparing](./commands/check-and-compare.md#check) |
| `compare <a> <b>` | Two images, or two folders of them, held to tolerances. Needs no GPU. | [Checking and comparing](./commands/check-and-compare.md#compare) |
| `diff <a> <b>` | How one project differs from another. Needs no GPU. | [Checking and comparing](./commands/check-and-compare.md#diff) |
| `export <project>` | Materials' maps, as the Export dialog writes them: engines, presets, formats, block compression, names. | [Exporting maps](./commands/export.md#export) |
| `watch <project>` | Exports, then again each time the project or a file it reads changes. | [Exporting maps](./commands/export.md#watch) |
| `render <project> --out <file>` | A scene's camera, as **Render Image** renders it; `--turntable` for the models turning. | [Rendering and reviews](./commands/render.md#render) |
| `thumbnails <project>` | A square picture of each material on a scene's models. | [Rendering and reviews](./commands/render.md#thumbnails) |
| `docs <project>` | A page for each material — its picture, inputs and maps — as Markdown, and with `--html` as HTML. | [Rendering and reviews](./commands/render.md#docs) |
| `contact-sheet <project> --out <file>` | Every material in one named grid image, for reviews. | [Rendering and reviews](./commands/render.md#contact-sheet) |
| `bake <project>` | Runs Model Bake nodes; `--save` keeps their maps in the project. | [Baking and changing projects](./commands/change-projects.md#bake) |
| `edit <project>` | Changes defaults, node settings, names, files and slots, and saves. | [Baking and changing projects](./commands/change-projects.md#edit) |
| `new <template> --out <file>` | A new project from a template, its inputs set. | [Baking and changing projects](./commands/change-projects.md#new) |
| `relink <project>` | Points linked files from one folder to another. | [Baking and changing projects](./commands/change-projects.md#relink) |
| `upgrade <project>` | Saves a project, or every project in a folder, in this version's file format. | [Baking and changing projects](./commands/change-projects.md#upgrade) |
| `pack <project>` | A copy with every linked file inside it, ready to send. | [Baking and changing projects](./commands/change-projects.md#pack) |
| `library <action>` | Lists, adds to and takes out of an asset library. | [Asset library](./commands/library.md) |
| `run <project> [command] --plugin <plugin>` | Runs a plugin's command on a project. | [Plugins](./commands/plugins.md#run) |
| `plugin <action>` | Lists, installs and removes plugins. | [Plugins](./commands/plugins.md#plugin) |
| `jobs <file>` | Runs the commands a job file lists, in one start. | [Job files](#job-files) |
| `serve` | Stays running and takes commands, its GPU and shaders warm. | [Runs and machines](./commands/runs.md#serve) |
| `gpus` | The GPUs, numbered as `--gpu` takes them. | [Runs and machines](./commands/runs.md#gpus) |
| `licence` | What the run is licensed by. | [Runs and machines](./commands/runs.md#licence) |
| `help [command]` | The commands, or everything one takes. | [Runs and machines](./commands/runs.md#help) |

`--set name=value` — on `export`, `watch`, `render`, `thumbnails`, `contact-sheet` and `new` — sets a material's input for that run only, as its Settings would: a number, a color (`#rrggbb`), `true` or `false`, a choice by its name, another material by its name, or a file (see [Runs driven from data](./studio-pipeline.md#runs-driven-from-data)). `Material/Input=value` sets it on one material only. The project file is not changed, except by `new`, which keeps the values.

### A project open in the editor {#open-in-the-editor}

A project the editor has open can still be read: `info`, `check`, `export`, `render`, `thumbnails` and the other commands that only read run on it as it was last saved. A command that would write over it — `bake --save`, `upgrade --in-place`, `edit --save`, `relink --save`, or any copy written onto it — is refused while the editor has it open (exit code 5), so neither overwrites the other's work. Close it in the editor, or write to another file with `--out`.

### Stopping a command {#stopping}

<kbd>Ctrl</kbd>+<kbd>C</kbd> asks a command to stop at its next step; files it had finished stay written, and it ends with exit code 130. A second <kbd>Ctrl</kbd>+<kbd>C</kbd> ends it at once. `--timeout` stops a run the same way when its time is up (exit code 8); a run that no longer answers at all is ended a minute after that.

## Exit codes {#exit-codes}

Every run ends with a code a script can test: 0 when all went well, and above 0 when it did not.

| Code | Means | What to do |
| --- | --- | --- |
| 0 | Done. | — |
| 1 | Finished, with errors: a material that would not evaluate, a missing file, a check or comparison that failed, a GPU that refused some of the work. | Read the `error:` lines. Files that were written are complete. |
| 2 | The command line could not be read: an unknown command or option, a value of the wrong kind, a material, scene or preset the project does not have, a broken config file or job file. | The error says what; `sstmf help <command>` says the rest. |
| 3 | No GPU the application can use. | See [Troubleshooting](./commands/troubleshooting.md#no-gpu); `--software` runs without one. |
| 4 | The project could not be read: missing, damaged, or not a project. | Check the path; open it in the editor to see why. |
| 5 | Refused: the editor has the project open, and the command would write over it. | Close it in the editor, or use `--out`. |
| 6 | Not licensed to run. | See [Troubleshooting](./commands/troubleshooting.md#not-licensed). |
| 7 | The GPU was lost, and lost again when tried once more on a fresh device. | Run it again, or on another machine: a farm's manager can reschedule it rather than count it failed. |
| 8 | Stopped at its `--timeout`. | Raise the timeout, or find what makes it slow with `--verbose`. |
| 9 | No server answers at `--server` or `SSTMF_SERVER`. | Start it with `sstmf serve --listen <name>`, or leave `--server` out. |
| 130 | Stopped before it finished: <kbd>Ctrl</kbd>+<kbd>C</kbd>, or cancelled. | — |

A job file, `--vary` or `--table` runs several commands and ends with the worst of their codes, whatever order they came in. From mildest to worst: 1, 2, 5, 4, 8, 9, 6, 3, 7, 130. Any failure wins over 0 and every other one over 1; a lost or missing GPU, a missing licence or server weighs more than a file that could not be read, and a run stopped by hand more than anything.

Reading the code of the last command:

```powershell
sstmf check Rocks.sstmfproj
$LASTEXITCODE          # PowerShell
```

```bat
sstmf check Rocks.sstmfproj
echo %ERRORLEVEL%
```

```bash
sstmf check Rocks.sstmfproj
echo $?
```

## Job files {#job-files}

Several commands in one start of the application: the GPU is started once, and shaders compiled for one job serve the next, so each job after the first starts at once.

```json
{
  "jobs": [
    ["bake", "Crate.sstmfproj"],
    ["export", "Crate.sstmfproj", "--engine", "unreal", "--out", "maps"],
    ["render", "Crate.sstmfproj", "--out", "crate.png"]
  ]
}
```

```sh
sstmf jobs nightly.json
sstmf jobs nightly.json --stop-on-error --json --log nightly.log
```

- Each job is a command line written as a list of its words, so nothing needs quoting for a shell. The file may also be the list alone, without `"jobs"`.
- Paths in it are read from the job file's folder, wherever the terminal is.
- A job on the same project as the job before carries on with it as that one left it: the maps the bake above made, not saved, are the maps the export writes.
- Every job runs, and the exit code is the worst of theirs, unless `--stop-on-error` stops at the first that fails.
- `--json`, `--quiet` and `--verbose` given to `jobs` are handed on to every job that sets none of its own. `--gpu` is the whole run's; `--timeout` given to `jobs` is for the whole file, and a job may carry its own as well.
- A job file cannot run another job file, nor hold a `watch`, which would never end.

A job file is also the safest way to pass values a shell would read — braces, `&`, `%`, quotes — as each word is given exactly as written.

## See also {#see-also}

- [Command line recipes](../how-to/command-line/index.md) — exporting in batches, renders and reviews, scripts and build machines.
- [Batch from the command line](../tutorials/batch-from-the-command-line.md) — a first tutorial, step by step.
- [Studio pipeline](./studio-pipeline.md) — render nodes, licences, config files, preset files, the server and Python.
- [Console](./console.md) — the same commands inside the editor, on the open project.
- [Troubleshooting the command line](./commands/troubleshooting.md).
