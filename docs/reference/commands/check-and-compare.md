---
title: Checking and comparing
description: The check, compare and diff commands — a project's problems and a studio's rules, images held to tolerances, and how one project differs from another — with JUnit reports for build servers.
sidebar_position: 2
---

These commands find what is wrong, or what changed, and say it in their exit code, so a build server can stop on it. `check` and `compare` write JUnit XML reports, which continuous integration servers read as test results. Each also takes the [options every command takes](../command-line.md#common-options).

## check {#check}

```text
sstmf check <project> [--evaluate] [--rules <file>] [--report <file>] [--preset-file <file>] [options]
```

Opens a project and says everything the editor would warn of: linked files and textures that are missing, custom nodes, render effects, material shaders and shared code that do not compile, what is wrong with the render effects built from nodes and the shader subgraphs, models that cannot be read, what the project would open without, and the nodes a newer version made that it keeps but cannot evaluate (`Not evaluated: …`). `--evaluate` evaluates every material too; `--rules` holds the project to a studio's rules.

| Option | | Left out |
| --- | --- | --- |
| `--evaluate` | Evaluate every material at 256 pixels, to find those that fail. | Nothing is evaluated: quick, no GPU work |
| `--rules <file>` | A studio's rules, as JSON (see [Quality checks](../studio-pipeline.md#quality-checks)). | No rules |
| `--report <file>` | Also write a JUnit XML report: a test case named *Opens and evaluates* for the editor's own checks, and one for each rule. | No report |
| `--preset-file <file>` | A studio's export presets, for rules that name a preset's maps. | `SSTMF_PRESET_FILE` |

**Output.** Each problem on the error stream, as `error:` or `warning:` — `Missing file: <name> (<path>)`, a custom node's, render effect's, material shader's or shared code's line and message, a material that failed to evaluate, a rule broken — then one line: `No problems found.`, or how many errors and warnings.

**Exit codes.** 0 when it found no errors (warnings do not fail it); 1 when it found any; 2 for a rules file it cannot read, said with where the mistake is.

**Examples.**

```sh
sstmf check Rocks.sstmfproj
sstmf check Rocks.sstmfproj --evaluate --json
sstmf check Rocks.sstmfproj --rules studio-rules.json --report check.xml
```

```powershell
# PowerShell: stop a build when a project has errors
sstmf check Rocks.sstmfproj --evaluate --quiet
if ($LASTEXITCODE -ne 0) { throw "Rocks.sstmfproj has problems ($LASTEXITCODE)" }
```

```bash
# bash
sstmf check Rocks.sstmfproj --evaluate --quiet || exit $?
```

## compare {#compare}

```text
sstmf compare <a> <b> [--mean <difference>] [--max <difference>] [--percentile <P:difference>]
              [--diff <file|folder>] [--scale <factor>] [--report <file>] [options]
```

Holds two images, or two folders of them, against tolerances: the maps a project makes now against approved ones, say. Needs no GPU.

| Argument or option | | Left out |
| --- | --- | --- |
| `<a>` | An image, or a folder of images: the approved ones. | |
| `<b>` | The image, or folder, to hold against it. Both are images, or both folders. | |
| `--mean <difference>` | The most the mean difference may be. | No limit |
| `--max <difference>` | The most any one pixel may differ. | No limit |
| `--percentile <P:difference>` | The most the difference P percent of the pixels are within may be: `99.9:0.02`. P is 0 to 100. | No limit |
| `--diff <file\|folder>` | A difference image — a PNG of the absolute difference — for each pair past its tolerances: a file for two images, a folder for two folders. | None written |
| `--scale <factor>` | Brightens the difference images, to see small differences. | 1 |
| `--report <file>` | Also write a JUnit XML report, a test case for each pair. | No report |

**How the difference is measured.** A pixel's difference is the largest of its channels', from 0 to 1 for 8- and 16-bit files: one step of an 8-bit file is 0.0039. With no tolerance given at all, the images must be the same. Two images of different sizes fail.

**Folders** are compared file by file, by their paths inside them; only image files are looked at (PNG, JPEG, WebP, AVIF, BMP, GIF, TGA, TIFF, JPEG XL, OpenEXR and Radiance HDR). A file in one folder only fails.

**Output.** A line a pair — `ok` or `FAIL`, its name, its mean, largest and percentile difference, and the difference image written — then how many of them were within tolerance. Each pair past its tolerances is also said on the error stream.

**Exit codes.** 0 when every pair is within tolerance, 1 when any is not; 2 when the two are not both images or both folders.

**Examples.**

```sh
sstmf compare approved/rock_basecolor.png out/rock_basecolor.png
sstmf compare approved out --mean 0.002 --percentile 99.9:0.02 --diff diffs --scale 10 --report compare.xml
```

Like every command but `help`, `compare` runs under the application's licence, even though it starts no GPU.

## diff {#diff}

```text
sstmf diff <a> <b> [--layout] [--fail] [options]
```

Says how one project differs from another: materials, folders and resources added, removed, renamed or moved; nodes added and removed, their parameters and settings, wires; scenes, their models, cameras, environments and lights, and render profiles. It reads the two files without opening them in an editor, evaluates nothing, and needs no GPU.

| Argument or option | | Left out |
| --- | --- | --- |
| `<a>` | The project before (`.sstmfproj`). | |
| `<b>` | The project after. | |
| `--layout` | Also tell nodes and comments moved in the graph. | Where nodes sit is not a difference |
| `--fail` | Exit 1 where the projects differ, for scripts that stop on a change. | Exit 0 either way |

Resources, scenes, what is in a scene, and render profiles are matched by their ids, so a rename or a move is told as one; two projects saved apart, which share no ids, are matched by names. A node is named by its type, with its id where the material holds that type more than once.

**Output.** An item a line — `+` added, `-` removed, `~` changed — with its kind and path, and `(was …)` where it moved; under it, indented, what differs inside it: `~ <what>: <before> → <after>`. Last, `The projects are the same.`, or how many differences in how many items. With `--json`, `data` holds every change, a node's or wire's whole record among them.

**Exit codes.** 0; 1 with `--fail` when they differ; 4 when either file cannot be read.

**Examples.**

```sh
sstmf diff approved/Rock.sstmfproj Rock.sstmfproj
sstmf diff before.sstmfproj after.sstmfproj --json
```

**In version control.** Version control systems that call an external diff tool with two files' paths can call `sstmf diff`, so a project's history reads as changes rather than as a changed archive. Give it the two paths the system passes, in the order it passes them.
