---
title: Exporting in batches
description: Command lines for exporting many materials at once — for engines, at several sizes, with every preset, as variations, with a studio's file names, only what changed, block compressed, or following the editor.
sidebar_position: 1
---

Each recipe is one command line, or a short script, to copy and change. The options are described under [export](../../reference/commands/export.md#export).

## Every material, for an engine {#every-material-for-an-engine}

```sh
sstmf export Rocks.sstmfproj --engine unreal --out maps
```

Every material of the project, each map packed the way that engine reads it. `--engine` takes `unreal`, `unity-urp`, `unity-hdrp`, `godot`, `gltf` or `materialx` (each map a file, and a MaterialX document naming them), or a studio's own preset; `sstmf export Rocks.sstmfproj --list` lists them, with every format and each material's presets. Add `--material Granite` (as often as you like) for only some materials.

## Several engines or sizes at once {#several-engines-or-sizes}

Several sizes of one export are one run: `--resolution` takes them with commas between, and each file's name ends in its size. One number is the longer side of a material that is not square, in its own shape; a width and height, as `2048x1024`, write the maps in that shape whatever the material's.

```sh
sstmf export Rocks.sstmfproj --engine unreal --resolution 1024,2048,4096 --out maps
```

For several engines, or sizes each with an engine of its own, one start of the application, its shaders compiled once, for every export — a [job file](../../reference/command-line.md#job-files), `exports.json`:

```json
{
  "jobs": [
    ["export", "Rocks.sstmfproj", "--engine", "unreal", "--resolution", "4096", "--out", "maps/unreal"],
    ["export", "Rocks.sstmfproj", "--engine", "unity-urp", "--resolution", "2048", "--out", "maps/unity"],
    ["export", "Rocks.sstmfproj", "--engine", "gltf", "--resolution", "1024", "--format", "webp", "--out", "maps/web"]
  ]
}
```

```sh
sstmf jobs exports.json
```

The same in a loop, starting the application for each run — simpler to write, slower to run:

```powershell
# PowerShell
foreach ($engine in 'unreal', 'unity-urp', 'gltf') {
    sstmf export Rocks.sstmfproj --engine $engine --out "maps/$engine"
    if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
}
```

```bash
# bash
for engine in unreal unity-urp gltf; do
    sstmf export Rocks.sstmfproj --engine "$engine" --out "maps/$engine" || exit $?
done
```

## Every preset, and one-off values {#presets-and-values}

```sh
# Each material once for every preset it has, the preset's name in its files
sstmf export Rocks.sstmfproj --preset all --out maps

# Two presets of one material
sstmf export Rocks.sstmfproj --material Granite --preset Wet --preset Dry --out maps

# An input changed for this run only; the project is not changed
sstmf export Rocks.sstmfproj --set Granite/Seed=12 --set "Granite/Moss Color=#4a6b2f" --out maps/seed12
```

`Seed=12` alone sets Seed on every material that has one; `Granite/Seed=12` on Granite only. `sstmf inputs Rocks.sstmfproj` lists each material's inputs with their values written as `--set` takes them. A texture input takes an image file: `--set Granite/Albedo=scans/granite.png`.

## Variations from a range or a table {#variations}

```sh
# Fifty seeds, each in its own folder: maps/Seed-1, maps/Seed-2 …
sstmf export Rocks.sstmfproj --material Granite --vary Seed=1..50 --out maps

# Every combination of two inputs: 5 × 3 = 15 runs
sstmf export Rocks.sstmfproj --material Granite --vary Wetness=0..1:0.25 --vary Tint=#ffffff --vary Tint=#d9c8a8 --vary Tint=#8a8a8a --out maps
```

A table runs once a row — `rocks.csv`:

```text
Granite/Seed,Granite/Wetness,out
3,0,maps/dry-3
3,0.8,maps/wet-3
17,0.4,maps/damp-17
```

```sh
sstmf export Rocks.sstmfproj --material Granite --table rocks.csv
```

Its columns are inputs, and its `out` column says where that row's files go, read from the table's folder; without one, each row's files go in a folder named for its values inside `--out`. A table can be JSON too: a list of objects, or `{ "rows": [ … ] }`. One command runs at most 10,000 variations.

## A studio's file names {#file-names}

```powershell
# PowerShell: the template in single quotes
sstmf export Rocks.sstmfproj --engine unreal --out maps --name '{package}/{material}/T_{material}_{map}{variant}'
```

```bash
# bash
sstmf export Rocks.sstmfproj --engine unreal --out maps --name '{package}/{material}/T_{material}_{map}{variant}'
```

Writes `maps/Rocks/Granite/T_Granite_<map>.png` and so on, the folders made as needed; with `--preset all`, `{variant}` adds `_` and the preset's name. The tokens are listed under [File names](../../reference/commands/export.md#file-names). To give every export of a project the same template, put it in a config file beside the project, `sstmf.json`:

```json
{
  "export": { "engine": "unreal", "name": "{package}/{material}/T_{material}_{map}{variant}", "out": "maps" }
}
```

Then `sstmf export Rocks.sstmfproj` alone exports that way (see [Defaults and environment](../../reference/studio-pipeline.md#defaults-and-environment)).

## Only what changed {#only-what-changed}

```sh
sstmf export Rocks.sstmfproj --engine unreal --out maps --manifest maps/manifest.json --skip-unchanged
```

The first run exports every material and writes the manifest. Each run after it reads the manifest and exports only the materials whose maps would differ, or whose files were changed or deleted since; the result says how many were unchanged. The manifest also records each file's hash, format, color space and the GPU it was made on, for a build system to read.

## Block-compressed textures for the GPU {#block-compressed}

```sh
# Each map in the compression that suits it: BC7 color, BC5 normals, BC4 gray maps
sstmf export Rocks.sstmfproj --engine unreal --format dds --out maps/dds

# The KTX2 container, for Vulkan and glTF tools
sstmf export Rocks.sstmfproj --engine gltf --format ktx2 --out maps/ktx2

# Every map in one compression
sstmf export Rocks.sstmfproj --material Granite --format dds-bc7 --out maps/bc7
```

Every file holds its mip maps. The compressions, from BC1 to BC7, are listed under [Formats](../../reference/commands/export.md#formats).

## Maps that follow the editor as you work {#follow-the-editor}

```sh
sstmf watch Rocks.sstmfproj --engine unreal --out "../Game/Content/Textures/Rocks" --manifest maps-manifest.json --skip-unchanged
```

Leave it running in a terminal. Each time you save in the editor, or a texture the project links is written by another program, the materials that changed are exported again into the folder a game project imports from. <kbd>Ctrl</kbd>+<kbd>C</kbd> stops it.
