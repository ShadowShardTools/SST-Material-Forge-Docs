---
title: Troubleshooting the command line
description: What to do when sstmf is not found, is not licensed, finds no GPU, renders black, refuses a project, cannot read a command line or config file, or stops.
sidebar_position: 8
---

Each problem below starts from what you see. The exit code a run ended with says which kind of problem it was (see [Exit codes](../command-line.md#exit-codes)); `--verbose` says more of what a run did, and `--log run.log` keeps it in a file to send with a question.

## The terminal does not know sstmf {#not-found}

*"'sstmf' is not recognized as an internal or external command"*, *"The term 'sstmf' is not recognized"* or *"sstmf: command not found"*: the application's folder is not on the PATH.

- On Windows, the installer offers to add it. A terminal opened before installing does not see the change: open a new one.
- Otherwise run it by its full path, in quotes as it has spaces, or add the folder to the PATH yourself. In PowerShell, a path in quotes is run with `&` before it: `& "<application folder>\sstmf.cmd" help`, the folder being where the application is installed (from Steam, **Manage → Browse local files** shows it).
- With the AppImage on Linux, the command is the AppImage itself followed by `--cli --` (see [Getting the command](../command-line.md#getting-the-command)).

`sstmf help` needs no licence and no GPU, so it is the first check that the command itself works.

## Not licensed to run (exit code 6) {#not-licensed}

`error: Not licensed to run: Steam says this account does not own SST Material Forge, or Steam is not running.` A run with no studio licence is licensed by Steam, as the editor is: start Steam and sign in with the account that owns the application. The licence is checked before the command line is read, so a mistyped command on such a machine says this rather than what was mistyped; `help` is never refused.

A machine nobody signs in to needs a studio licence (see [Studio licences](../studio-pipeline.md#studio-licences)). One named by `--licence` or `SSTMF_LICENCE` that does not hold ends the run saying why:

| It says | Because |
| --- | --- |
| There is no studio licence at *path* | The path is wrong, or the file cannot be read from this machine. |
| *path* is not a studio licence: it is not JSON | It is another file, or it was damaged in copying. |
| *path* is not a studio licence this version reads | It is not a licence file, or it is from a later version. |
| *path* is not signed by the publisher, or was changed after it was signed | The file was edited. Use the file as it was issued. |
| The studio licence is for version *year*; this is version *year* | Each version year needs its own licence. |
| The studio licence for *studio* ran out on *date* | Ask for a renewed one. |

A `studio.sstmflicence` only found beside the application or in the user data folder, that does not hold, is passed over for Steam, so a stale file does not stop an artist's runs. `sstmf licence` says what a run goes by.

## No GPU, or the picture is black (exit codes 3 and 1) {#no-gpu}

The command line needs a graphics card with WebGPU, as the editor does: Direct3D 12 on Windows, Vulkan on Linux.

- **Exit code 3** — no GPU the application can use. Install or update the card's driver. On Linux, `vulkaninfo --summary` should list the card; see [A Linux node](../studio-pipeline.md#render-nodes).
- **No GPU at all** — `--software` runs on the software GPU that comes with the application, drawing on the CPU: the same shaders, and maps and pictures the same as a GPU makes them, to within a level or two of a pixel's value. It is many times slower, most of all the first time each shader is built: a small render takes most of a minute. It says so as it starts: *"Running on … (--software), on the CPU"*. Put `"software": true` in the `all` section of a node's config file to run every command on it. It cannot go with `--gpu`, and a command sent to a server started without `--software` is refused (exit code 2): start the server with it.
- **A warning that it is running on a software renderer** — *"Running on …, a software renderer on the CPU: slow, and short of what the 3D View's shaders need (renders can come out black)."* The system gave the run its CPU stand-in, which happens on a machine with no GPU driver, or in a virtual machine without the GPU passed through. Install the card's driver, or run with `--software` for the application's own; `sstmf gpus` says which adapter a run got.
- **Exit code 1 after a render or export that seemed to finish** — the GPU refused some of the work, and what was written may be black or wrong. Run again with `--verbose` to see the GPU's messages, and try a smaller `--gpu-memory` or `--resolution`.
- **The wrong GPU on a laptop** — a run takes the fast GPU unless told otherwise; `--gpu low` takes the other on Windows, and `sstmf gpus` lists them by number.

## The GPU was lost (exit code 7) {#gpu-lost}

`warning: The GPU device was lost; running the command once more on a fresh one.` A driver reset, or a card that stopped answering, loses the device; the run is tried once more on a fresh one, and ends with 7 if it is lost again. On a farm, send the job to another machine. If it happens on one project every time, try a smaller `--gpu-memory` so its work is cut into smaller pieces, and update the driver.

## The project could not be read (exit code 4) {#unreadable}

`error: There is no project file at <path>.` — check the path, and that it is read from the folder the terminal is in (or the job file's). A project that is there but cannot be opened is said with why; open it in the editor to see more. `sstmf info` reads a project without evaluating anything, and is the quickest check.

## Refused: the editor has the project open (exit code 5) {#refused}

A command that would write over a project the editor has open is refused, so neither overwrites the other's work. Save and close it in the editor, or write to another file with `--out`. Reading commands — `info`, `check`, `export`, `render` — run on a project the editor has open, as it was last saved.

## The command line could not be read (exit code 2) {#bad-arguments}

The error says what could not be read, and `sstmf help <command>` what the command takes. The usual causes:

- **A path or name with spaces, not in quotes**: *"takes 1 argument; it was given 2"*. Put it in quotes.
- **A name the project does not have**: *"No material is called …"*, with the names it has where there are a few. Names are matched as the project writes them; give a material's Explorer path (`Package/Folder/Name`) or its id where two share a name.
- **PowerShell read part of it.** Braces start a script block and `#` a comment at the start of a word: quote `{…}` templates and colors standing alone (see [Spaces and quoting](../command-line.md#quoting)).
- **Command Prompt read part of it.** On Windows `sstmf` is a batch script: `&`, `|`, `<`, `>`, `^` and `%` in a value can be read by it even from PowerShell. Put the value in a file (`--set Label=@label.txt`) or the command in a [job file](../command-line.md#job-files).
- **A config file with a mistake** — every option left out is read from `sstmf.json` files, so a mistake there fails every run beside it. The error names the file and what is wrong: not JSON, a section that is not a command, an option the command does not take, a value of the wrong kind. `SSTMF_CONFIG` naming a file that is not there says so too. Help ignores config files, so `sstmf help` still works.
- **A value out of range**: `--resolution` not in the list, `--gpu-memory` outside 256 to 131072, `--quality` outside 1 to 100.

## It stops, or seems to hang {#stops}

- **Exit code 8** — it reached its `--timeout`, from the command line or a config file. A run that no longer answers at all is ended a minute after its timeout, saying *"Stopped: no answer … s after it began"*.
- **Nothing is printed for a long time.** Progress is shown only with `--verbose`. The first run on a machine also compiles shaders, which can take far longer than the runs after it — the ray tracer's longest. A [job file](../command-line.md#job-files) or a [server](./runs.md#serve) compiles them once for many commands.
- **Exit code 130** — <kbd>Ctrl</kbd>+<kbd>C</kbd>, or the run was cancelled. Files it finished stay written.

## No server answers (exit code 9) {#no-server}

`--server` or `SSTMF_SERVER` named a server that is not running, or was started under another name, by another user (on Linux a server's socket is its user's alone), or on another machine (a server takes commands from its own computer only). Start one with `sstmf serve --listen <name>`, or clear `SSTMF_SERVER` to run commands by themselves.

## Lines in the output that are not the command's {#engine-lines}

Lines on the error stream that begin with `[` and a process number, such as `[1234:…]`, come from the browser engine the application is built on, not from the command. They do not change how the run ends, and scripts can pass over them; the [Python client](../studio-pipeline.md#python) does.

## On a Linux server {#linux}

A minimal server install may lack a library any desktop application needs: run `sstmf gpus` once, and a missing library is named in its error, to install from your distribution's packages. No display is needed: with `DISPLAY` and `WAYLAND_DISPLAY` unset, the command line renders off screen by itself. See [A Linux node](../studio-pipeline.md#render-nodes).
