---
title: Batch from the command line
description: Export a material's maps from a terminal, with its presets, an engine's packing and one-off settings, then run several exports and a render from one job file.
sidebar_position: 6
---

Exporting maps by hand is fine once. When a material changes every day, or a project holds fifty of them, a script does it better. The desktop application runs from a terminal too, without its window, using the same engine on your GPU: what it writes is exactly what the editor's export would write.

This tutorial exports the **Brick Wall** material from the project made in [A tiling brick material](./tiling-material.md) and [Wear and layering](./wear-and-layering.md) — with its **Dirt** input and its **Dirty** and **Clean** presets — then puts several exports and a render into one job file. Any project of yours works the same way: put your own names in place of these. It takes about fifteen minutes.

[Command line](../reference/command-line.md) lists every command and option.

## Find the command {#find-the-command}

The command is `sstmf`: `sstmf.cmd` on Windows, `sstmf` on Linux, in the application's folder.

1. Open a terminal and type:

   ```sh
   sstmf help
   ```

   *You see:* the list of commands. If the terminal says it does not know `sstmf`, its folder is not on your PATH: give the command's full path instead, or add the folder to the PATH (the Windows installer offers to). On Linux, the AppImage holds the command: type the AppImage's name in quotes, then `--cli --`, then the command, as in `"./SST Material Forge 2027.0.0.AppImage" --cli -- help`.
2. Go to the folder that holds your project:

   ```sh
   cd Projects/Bricks
   ```

   Paths on the command line are read from the folder the terminal is in.

## Look inside the project {#look-inside-the-project}

1. List what the project holds. Nothing is evaluated, so this is instant:

   ```sh
   sstmf info Bricks.sstmfproj
   ```

   *You see:* its packages, its materials (**Brick Wall**, **Plaster**, …), its scenes and cameras, its models, and its file format.
2. List the materials' inputs:

   ```sh
   sstmf inputs Bricks.sstmfproj
   ```

   *You see:* under Brick Wall, **Dirt**: a Float from 0 to 1, its default, and what it is set to — each value written the way `--set` takes it, below.

## Export a material's maps {#export-a-materials-maps}

1. Export Brick Wall into a folder named `maps`:

   ```sh
   sstmf export Bricks.sstmfproj --material "Brick Wall" --out maps
   ```

   *You see:* progress as each map is drawn, then the files written. Each map the material fills is a PNG 8-bit file at the material's own resolution, named after the material, the map and the size: `brick-wall_basecolor_2048.png`, `brick-wall_normal_2048.png`, `brick-wall_roughness_2048.png` and so on. A name with spaces goes in quotes.
2. Change the size and the file type:

   ```sh
   sstmf export Bricks.sstmfproj --material "Brick Wall" --resolution 4096 --format png16 --out maps/4k
   ```

   `--resolution` takes 64, 128, 256 and so on up to 8192; `--format` takes `png8`, `png16`, `tga`, `tiff8`, `tiff16`, `jpeg`, `webp`, `exr16`, `exr32`, `hdr`, `jxl8`, `jxl16`, `jxl32`, `dds` and `ktx2`. A map larger than the GPU holds at once is drawn in tiles, as in the editor.
3. Write the files a game engine reads, packed the way it reads them:

   ```sh
   sstmf export Bricks.sstmfproj --material "Brick Wall" --engine unreal --out maps/unreal
   ```

   *You see:* the files that engine reads, among them one packed image holding occlusion, roughness and metallic in its three channels. `sstmf export Bricks.sstmfproj --list` lists the engine presets (`unreal`, `unity-urp`, `unity-hdrp`, `godot`, `gltf`), the formats, and each material's presets.

## Presets and one-off settings {#presets-and-settings}

1. Export one preset, or every one:

   ```sh
   sstmf export Bricks.sstmfproj --material "Brick Wall" --preset Dirty --out maps
   sstmf export Bricks.sstmfproj --material "Brick Wall" --preset all --out maps
   ```

   *You see:* the preset's name in each file — `brick-wall_dirty_basecolor_2048.png` — so a set of looks comes out side by side. `--preset all` exports every preset of the material in turn.
2. Set an input for one run, without changing the project:

   ```sh
   sstmf export Bricks.sstmfproj --material "Brick Wall" --set "Brick Wall/Dirt=0.4" --out maps/dirt40
   ```

   `Brick Wall/Dirt=0.4` sets Dirt on that material alone; `Dirt=0.4` would set it on every material that has a Dirt input. A color is written `#rrggbb`, a switch `true` or `false`, a choice by its name.

## Check that it worked {#check-that-it-worked}

Every command ends with an exit code, for a script to read: 0 when all went well, 1 when it finished with errors, and others for a command line it could not read, no usable GPU, a project it could not open, and so on ([Exit codes](../reference/command-line.md#exit-codes)).

1. Read the code of the last command. In PowerShell:

    ```powershell
    $LASTEXITCODE
    ```

    In the Windows Command Prompt, `echo %ERRORLEVEL%`; on Linux, `echo $?`.

A project the editor has open can still be exported: the command reads it as it was last saved. Commands that would write over the project file are refused while the editor has it open.

## Several jobs in one go {#several-jobs-in-one-go}

Each `sstmf` command starts the GPU and prepares its shaders before it works. A **job file** lists several commands for one start, so each job after the first starts at once.

1. In the project's folder, create a text file named `nightly.json` holding:

    ```json
    {
      "jobs": [
        ["check", "Bricks.sstmfproj"],
        ["export", "Bricks.sstmfproj", "--material", "Brick Wall", "--preset", "all", "--out", "maps/presets"],
        ["export", "Bricks.sstmfproj", "--material", "Brick Wall", "--engine", "unreal", "--resolution", "4096", "--out", "maps/unreal"],
        ["render", "Bricks.sstmfproj", "--scene", "Courtyard", "--camera", "Hero", "--out", "courtyard.png"]
      ]
    }
    ```

    Each job is one command line, written as a list of its words. Paths in it are read from the job file's folder, wherever the terminal is. The last job renders the **Hero** camera of the scene made in [Lighting a scene](./lighting-a-scene.md), as **Render image…** does; leave it out if your project has no such camera.
2. Run it:

    ```sh
    sstmf jobs nightly.json
    ```

    *You see:* the check, then each export and the render in order, each saying what it wrote. Every job runs even if one fails, and the exit code is the worst of theirs. Add `--stop-on-error` to stop at the first that fails.

To run the job file every night, hand the same line to your system's task scheduler.

## The same commands inside the editor {#inside-the-editor}

The **Console** runs these commands on the project that is open, so the project is left out of the line. Choose **Window → Console** and type in its input line:

```sh
export --material "Brick Wall" --preset all --out maps
```

<kbd>Tab</kbd> completes commands, options and material names. Try a command there first, then copy it into a script or job file. See [Console commands](../reference/console-commands.md).

## What next {#what-next}

- [Command line](../reference/command-line.md#commands) — every command: `render`, `thumbnails`, `bake`, `check`, `contact-sheet` and more.
- [Command line recipes](../how-to/command-line/index.md) — ready-made command lines and scripts for exports, renders and build machines.
- [Job files](../reference/command-line.md#job-files) — how jobs on the same project carry on from one another.
- [Studio pipeline](../reference/studio-pipeline.md) — file naming templates, manifests, export presets of your own and render nodes.
- [Saving, opening and exporting](../how-to/saving-and-exporting.md) — the export dialog these commands follow.
