---
title: Asset library from the command line
description: The library command — list, add to and take out of your asset library or a studio's shared one, from a terminal or a script.
sidebar_position: 6
---

`sstmf library` works on the same asset library the editor's Asset Library panel shows (see [Asset library](../../how-to/asset-library.md)): names, numbering and the recycle bin are as they are there. It takes the [options every command takes](../command-line.md#common-options) as well.

```text
sstmf library list [folder] [--materials] [--built-in] [--library <folder>] [options]
sstmf library add <file> [--into <folder>] [--replace] [--library <folder>] [options]
sstmf library add <project> [--material <name>]… [--package <name>]… [--into <folder>] [--replace] [options]
sstmf library remove <file|folder> [--library <folder>] [options]
```

| Argument or option | | Left out |
| --- | --- | --- |
| `<action>` | `list`, `add` or `remove`. | |
| `[item]` | `list`: a folder of the library. `add`: a file, or a project (`.sstmfproj`). `remove`: a file or folder of the library, as `list` shows it. | `list`: the whole library |
| `--library <folder>` | The library to use, for this run only: a studio's shared one on a network folder, say. It must be an existing folder. | `SSTMF_LIBRARY`, else the editor's library |
| `--into <folder>` | `add`: the library folder to keep it in, made if need be. | The top of the library |
| `--material <name>` | `add`, from a project: a material to keep, as a package file with all it uses. Repeatable. | |
| `--package <name>` | `add`, from a project: a package to keep whole. Repeatable. | Every package, when no `--material` is given |
| `--replace` | `add`: write over a file of the same name in that folder. | A numbered one is kept beside it |
| `--materials` | `list`: also the materials each package file holds. | |
| `--built-in` | `list`: also what the application ships with. | |

- **list** prints the library's folder, then a line a file: its path in the library, its kind and its size, and with `--materials` the materials of each package file under it. With `--json`, each file also has the tags written about it. Only the library in use is listed, not the [others](../settings/editor.md#other-libraries) shown beside it in the editor: name one of those with `--library`. When the folder cannot be reached, or holds more than can be listed, a warning says so.
- **add** keeps a file of a kind the library holds — a texture (an EXR or HDR environment map among them), model, vector image and so on — or, from a project, its materials and packages as package files, as **Save to Asset Library** in the Explorer keeps them. The files with its import settings and its tags and notes beside it (`Bricks.png.sstmfimport` and `Bricks.png.sstmfnotes`, see [What the folder holds](../../how-to/asset-libraries-on-disk.md#folder)) are kept beside it in the library too. What the application ships with cannot be added to.
- **remove** takes a file or folder out, to the system's recycle bin where it has one.

`--library` and `SSTMF_LIBRARY` point one run at another library; neither ever changes the library the editor uses.

**Examples.**

```sh
sstmf library list
sstmf library list Stone --materials --library //server/assets/library
sstmf library add Rust.png --into Textures/Metal
sstmf library add Props.sstmfproj --material "Painted Wood" --into Wood --replace
sstmf library remove "Textures/Metal/Rust.png"
```

```powershell
# PowerShell: keep every PNG of a folder in the library
Get-ChildItem scans\*.png | ForEach-Object { sstmf library add $_.FullName --into Textures/Scans --quiet }
```

```bash
# bash: the same
for f in scans/*.png; do sstmf library add "$f" --into Textures/Scans --quiet; done
```

Each `library add` starts the application once. For many files, a [server](./runs.md#serve) started with `sstmf serve --library <folder>` takes them all in one start.
