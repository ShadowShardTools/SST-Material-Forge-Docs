---
title: Runs and machines
description: The help, jobs, serve, gpus and licence commands — help on any command, many commands in one start, a server kept warm, which GPU a run gets, and what it is licensed by.
sidebar_position: 7
---

These commands are about running the others: on which GPU, under which licence, and how many in one start of the application. Each also takes the [options every command takes](../command-line.md#common-options).

## help {#help}

```text
sstmf help [command]
sstmf <command> --help
```

With no command, the list of commands, where config files are read from, and the exit codes (shown in full under [Quick start](../command-line.md#quick-start)). With one, its usage line, what it does, its arguments and options with their defaults, and examples. `-h` and `-?` after a command do the same as `--help`.

Help starts nothing: it needs no GPU, no licence and no config file, so a config file with a mistake in it cannot hide it. This is the start of `sstmf help render`, as this version prints it (the options every command takes follow, then the examples):

```text
Usage: sstmf render <project> [options]

Render a scene's camera to an image, as Render Image does.

Raster or Ray Traced as the camera says. The file's format follows its extension: a PNG is 8 bits as
the screen shows it; a 16-bit or float format keeps the picture at full precision, and --raw keeps
the light before the render profile.

Arguments:
  <project>  The project file (.sstmfproj).

Options:
  --scene <name>         The scene, by name. Left out: the scene the project shows.
  --camera <name>        The camera, by name. Left out: the scene's camera.
  --renderer <renderer>  Raster or Ray Traced, in place of the camera's own. One of: raster,
                         raytraced. Left out: the camera's.
  --profile <name>       A render profile to use instead of the camera's own.
  --size <WxH>           The image's size, up to 8192 a side. Left out: the camera's own.
  --samples <count>      Samples a pixel, for a Ray Traced camera. Left out: the camera's render
                         samples.
  --out <file>           The image file to write: .png, .exr, .tif, .jpg…
  --format <format>      The format, where the extension has more than one: png16, exr32, tiff16…
                         Left out: the extension's first.
  --raw                  In a float format, the light as rendered, before the render profile.
  --turntable <frames>   Render the scene's models turning once about their middle in this many
                         frames, the lights and camera still: --out names each, its #### the frame's
                         number (turn_####.png), or _0000 added.
  --quality <percent>    JPEG, WebP and lossy JPEG XL quality, 1 to 100. Left out: 92.
...
```

## jobs {#jobs}

```text
sstmf jobs <file> [--stop-on-error] [options]
```

Runs the commands a job file lists, in order, in one start of the application: the GPU and the shaders compiled for one job serve the next. The file, and how jobs on the same project carry on from one another, are described under [Job files](../command-line.md#job-files).

| Option | | Left out |
| --- | --- | --- |
| `--stop-on-error` | Stop at the first job that fails. | Every job runs |

The exit code is the worst of the jobs'. With `--json` each job's lines are written as it runs, each job ending with its own `end` line, and the run's `end` line last.

```sh
sstmf jobs nightly.json
sstmf jobs nightly.json --json --log nightly.log
```

## serve {#serve}

```text
sstmf serve [--listen <name>] [--library <folder>] [options]
sstmf serve --mcp [--read-root <folder>]… [--write-root <folder>]… [options]
```

Stays running and takes commands, one at a time in the order they came, its GPU, compiled shaders and cache kept warm between them. Every other start of the application pays for the GPU and its shaders — a second or two, and longer for the ray tracer — so a script sending many commands pays once.

| Option | | Left out |
| --- | --- | --- |
| `--listen <name>` | Take requests on a local socket of this name — a named pipe on Windows — that any number of programs on this computer connect to. Never a network port. The name is letters, digits, `.`, `_` and `-`. | Requests on standard input, answers on standard output, for the one program that started it |
| `--library <folder>` | The asset library the server's `library` commands use. | `SSTMF_LIBRARY`, else the editor's library |
| `--mcp` | Be a Model Context Protocol server, for AI agents, on standard input and output: each command a tool (see [For AI agents](../studio-pipeline.md#mcp)). | The server's own protocol |
| `--read-root <folder>` | With `--mcp`: a folder its commands may read files in. Repeatable. | |
| `--write-root <folder>` | With `--mcp`: a folder its commands may read and write files in. Repeatable. | With no root given, the working folder |

Any command given `--server <name>`, or run with `SSTMF_SERVER` set, is sent to that server instead of starting the application: its output and exit code are as if it had run where it was typed. `serve`, `watch` and `help` always run where they are typed. With no server answering, the command ends with exit code 9.

```sh
# In one terminal, or as a service: a server named "farm"
sstmf serve --listen farm

# In another: commands sent to it, each starting at once
sstmf export Rocks.sstmfproj --out maps --server farm
sstmf render Rocks.sstmfproj --out shot.png --server farm
```

```powershell
# PowerShell: every sstmf command in this session goes to the server
$env:SSTMF_SERVER = 'farm'
sstmf export Rocks.sstmfproj --out maps
```

```bash
# bash: the same
export SSTMF_SERVER=farm
sstmf export Rocks.sstmfproj --out maps
```

The GPU and the licence are the server's, chosen when it starts; `--gpu-memory` and `--timeout` hold for one command. Each command reads its project afresh. When standard input ends, the server finishes its queue and exits; <kbd>Ctrl</kbd>+<kbd>C</kbd> drops the queue, stops the running command and exits.

The messages a program sends and receives are described under [The server](../studio-pipeline.md#the-server); the [Python client](../studio-pipeline.md#python) speaks them for you.

## gpus {#gpus}

```text
sstmf gpus [--gpu <gpu>] [options]
```

Lists the GPUs the system has, numbered as `--gpu` takes them, and says which one this run got. The system's software renderers are left out. The numbers hold until the machine restarts.

**Output.** A line a GPU — its number and name, with `(chosen)` beside the one `--gpu` chose — then `In use:` and the adapter the run actually got, with the `--gpu` asked for. With `--json`, each GPU's vendor and device ids too.

```sh
sstmf gpus
sstmf gpus --gpu 1
sstmf gpus --json
```

`--gpu` on any command takes a number from this list, or a word of a GPU's name (`--gpu radeon`); on Windows also `high` or `low`, for the fast or the power-saving GPU of a laptop with two. Left out, a run takes the fast one. A GPU that is not there ends the run with exit code 2 before anything starts. These are this version's messages:

```text
error: There is no GPU 3: none is listed. `sstmf gpus` lists them.
error: No GPU's name holds "radeon". `sstmf gpus` lists them.
error: --gpu high chooses on Windows only; name the GPU by its number from `sstmf gpus`.
```

A machine with several GPUs can run one command on each at once: `--gpu 0` in one terminal, `--gpu 1` in another. Set `SSTMF_GPU` to give every run on the machine, or in one terminal, the same GPU.

## licence {#licence}

```text
sstmf licence [--licence <file>] [options]
```

Says what this run is licensed by: a studio licence — its id, the studio, how many render nodes it covers, the version year, until when, and the file it was read from — or Steam, as the editor is. Run it once when setting up a render node.

```sh
sstmf licence
sstmf licence --licence //server/licences/studio.sstmflicence
sstmf licence --json
```

How a run finds its licence, and what a studio licence is, are under [Studio licences](../studio-pipeline.md#studio-licences).
