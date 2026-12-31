---
title: Files
description: Every kind of file SST Material Forge reads and writes, what each holds, and which versions of the app open it.
sidebar_position: 8
---

## The app's own files {#own-files}

| File | Holds | Made with |
| --- | --- | --- |
| **Project** `.sstmfproj` | The whole workspace: every package with its materials, subgraphs, profiles, custom nodes and imported files; the scenes, render profiles and baked probes; and what the project keeps so it opens fast — models converted for drawing, every material's maps as last evaluated | **File → Save project** (<kbd>Ctrl</kbd>+<kbd>S</kbd>) |
| **Package** `.sstmfpkg` | One package on its own, with everything it uses, to hand to someone else or add to another project. No scenes or render profiles | Right-click a package → **Export package…**; **Save to Asset Library** |
| **Material** `.sstmfm` | One material, with its variants, that uses nothing else of the project | Right-click a material → **Export material…**; **Save to Asset Library** (see [One thing in a file of its own](#one-thing)) |
| **Subgraph** `.sstmfmsg` | One subgraph of materials that uses nothing else | Right-click a subgraph → **Export subgraph…**; **Save to Asset Library** |
| **Profile** `.sstmfp` | One material profile or subgraph profile that uses nothing else | Right-click a profile → **Export profile…**; **Save to Asset Library** |
| **Visual render effect** `.sstmfvre` | One render effect built from nodes that uses nothing else | Right-click it → **Export effect…**; **Save to Asset Library** (see [Building effects from nodes](./shader-language/visual-graphs.md)) |
| **Shader subgraph** `.sstmfssg` | One shader subgraph that uses nothing else | Right-click it → **Export shader subgraph…**; **Save to Asset Library** (see [Shader subgraphs](../how-to/subgraphs-and-structures.md#shader-subgraphs)) |
| **Theme pack** `.sstmftheme` | One theme: its colors, style, icons, fonts and stylesheet | **Export theme…** on the Appearance page (see [Theme the app](../how-to/theme-the-app.md#share-a-theme)) |
| **Custom node** `.sstmfmcn` | One custom node's code, as plain text | Right-click a custom node → **Export node…** (see [Writing your own nodes](./shader-language.md)) |
| **Render effect** `.sstmfre` | One render effect's code, as plain text | Right-click a render effect → **Export effect…** (see [Writing your own render effects](./shader-language/render-effects.md)) |
| **Material shader** `.sstmfsl` | One material shader's code, as plain text | Right-click a material shader → **Export shader…** (see [Writing your own material shaders](./shader-language/material-shaders.md)) |
| **Shared code** `.sstmfsc` | Code that custom nodes, effects and shaders include, as plain text | Right-click it → **Export code…** (see [Sharing code](./shader-language/sharing-code.md)) |
| **Plugin** `.zip` | A plugin: its code and what it says of itself, for the desktop app to install | **Save as file…** or **Save to asset library** on the Plugins page (see [Write a plugin](../how-to/write-a-plugin.md#sharing)) |
| **Settings file** `.json` | Every setting, the shortcuts and your themes — or the shortcuts alone. No project and no material | **Export all settings…** on the Backup page; **Export keys…** on the Shortcuts page (see [Backup](./settings/backup.md)) |

A project or package is one file that holds the document and the files it uses side by side. Imported images, environment maps, fonts and models go in byte for byte, as the files you chose, and a file used twice is stored once. A file **linked** to its place on disk is not inside the project; the project keeps only where it is (see [Linked files](../how-to/images-and-resources.md#linked-files)).

### One thing in a file of its own {#one-thing}

A material, a subgraph, a profile, a render effect built from nodes and a shader subgraph each have a file of their own kind. **Save to Asset Library** and the **Export…** entry of the Explorer's menu write that file while the thing uses nothing else of the project. Once it does, they write a package (`.sstmfpkg`) instead, with everything it uses, so that it works wherever it is added.

| Thing | A file of its own while it uses none of these |
| --- | --- |
| A material or a subgraph | An image, a drawing, a font or a model of the project; another material or subgraph, as a node or set in an input; a custom node; a profile of your own |
| A profile | A profile of your own above it; a material shader |
| A render effect built from nodes, or a shader subgraph | A shader subgraph; shared code, included in a Code node |

- **A material's variants** are part of it: they are in its file, and do not make it a package.
- **A prefab**, a folder of your own and a package are always saved as packages.
- **Export** says so when it writes a package where a file of its own was asked for: *“Bricks” was exported as a package*.
- **In the Asset Library**, **Update in Asset Library** writes whichever of the two the thing is now. A material that came to use a texture becomes a package, and a file of its own again once it uses none. The asset keeps its folder, name, tags and notes, and the file of the other kind is removed — on the desktop to the system's trash.
- **The file is text**, and holds no picture. The picture made of a material is kept beside its file in the library (see [What the folder holds](../how-to/asset-libraries-on-disk.md#folder)).
- **Import files…** in the Explorer, or dropping the file on it, adds the thing to the package, named after the file. What used it before in the project, such as a node left missing when it was deleted, finds it again. Imported a second time, it comes in as another thing.
- **Double-clicked on the desktop**, or dropped on the app's icon, it opens in the desktop app: in a new project, in a window of its own, beside the blank material every new project begins with. A project you have open is not touched; to add the thing there, drop the file on its Explorer. **Save project** saves the new project and leaves the file as it was; to change the file itself, export the thing over it.

## Which versions open a project {#versions}

Every project and package, and every [file of one thing](#one-thing), records the **file format** it was saved in. This release saves format **1**.

- **An older file** — saved by an earlier release — opens in this one and every later one, brought up to date as it opens, with a message saying what changed. The first time you save over it, the original is kept beside it, as `Wall (format 1).sstmfproj`, for an older version of the app to open. `sstmf upgrade` brings a file up to date without opening the editor.
- **A newer file** — saved by a later release — does not open; the message names the release that saved it and the format this one reads up to, so you know to update.
- **A file in this format from a later release** opens. A later release can add node types without a new format: a node of a type this version does not know is kept as it was saved and written back unchanged, but cannot be evaluated or wired here (see [Nodes made by a newer version](./troubleshooting.md#nodes-made-by-a-newer-version)). So is anything else in the project this version does not know, such as what a plugin you do not have keeps there.

`sstmf info <project>` says what format a project is in and what opening it would upgrade, without evaluating anything (see [Command line](./command-line.md#commands)).

Each year of the app is an application of its own, installed beside the one before (see [Requirements](../get-started/requirements.md)). A project moves between years like any other file: a later year opens an earlier year's projects. A theme pack opens in any year; one made by another year's version opens with a note that its stylesheet may name parts of the editor that have changed since. Settings files say what they hold, so importing the wrong kind tells you rather than doing nothing.

## Command line and studio files {#pipeline-files}

| File | Holds | See |
| --- | --- | --- |
| **Job file** (JSON) | Several commands to run in one start of the application | [Job files](./command-line.md#job-files) |
| **Config file** `sstmf.json` | Default options for every run, or for one command, beside a project or in the user data folder | [Defaults and environment](./studio-pipeline.md#defaults-and-environment) |
| **Studio preset file** (JSON) | A studio's own export presets: files, packing, formats, bit depths, color spaces, normal convention and file names | [Preset files](./studio-pipeline.md#preset-files) |
| **Studio licence** `.sstmflicence` | A signed licence for render nodes, for one version year | [Studio licences](./studio-pipeline.md#studio-licences) |
| **Export manifest** (JSON) | Every file an export wrote, with its map, format, color space, size and hash | [Runs driven from data](./studio-pipeline.md#runs-driven-from-data) |
| **Runs table** (CSV or JSON) | One run for each row, its columns a material's inputs | [Runs driven from data](./studio-pipeline.md#runs-driven-from-data) |

## Files the app reads {#files-read}

| Kind | Formats | Imported with |
| --- | --- | --- |
| Textures, environment maps and cookies | PNG, JPEG, WebP, AVIF, BMP, GIF and TGA at 8 bits; 16-bit PNG, 8 and 16-bit and 32-bit float TIFF, JPEG XL, OpenEXR and Radiance HDR at full precision. An environment map or a light cookie is a texture whose **Texture Type** is **Environment** or **Cookie** | **Import files…** |
| Models | `.glb`, `.gltf` (with its data inside it), `.obj`, `.fbx`, `.stl` | **Import files…** |
| Vector images | `.svg` | **Import files…** |
| Fonts | `.ttf`, `.otf`, `.woff`, `.woff2` | **Import files…** |
| Color LUTs | `.cube`, a 3D table | **Import files…** |
| Light profiles | `.ies` | **Import files…** |
| Custom nodes | `.sstmfmcn` | **Import files…** |
| Render effects | `.sstmfre`, `.sstmfvre` | **Import files…** |
| Material shaders | `.sstmfsl` | **Import files…** |
| Shared code | `.sstmfsc` | **Import files…** |
| Materials, subgraphs and profiles | `.sstmfm`, `.sstmfmsg`, `.sstmfp` | **Import files…** |
| Shader subgraphs | `.sstmfssg` | **Import files…** |

Each is imported with **Import files…** — on a package, its **Materials**, **Subgraphs**, **Shader Subgraphs** or **Profiles**, its **Custom Nodes**, **Render Effects**, **Material Shaders** or **Shared Code**, its **Resources** or a folder of Resources in the Explorer — or by dropping the file on the Explorer, and filed in its kind's folder by its name. See [Images and resources](../how-to/images-and-resources.md) for what each keeps and refuses.

## Files the app writes {#files-written}

| What | Formats | Made with |
| --- | --- | --- |
| A material's maps | PNG 8 and 16-bit, TGA, TIFF 8 and 16-bit, JPEG, WebP, OpenEXR half and full float, Radiance HDR, JPEG XL lossless and lossy, DDS and KTX2 block compressed | **Bake current preset…** and **Bake all presets…** in a material's Properties, `sstmf export` (see [Saving, opening and exporting](../how-to/saving-and-exporting.md) and [Exporting for an engine](../how-to/export-for-an-engine.md)) |
| One node's output | The same formats | **Save as** in the Node View |
| A camera's picture | The same formats; a float file as shown or raw, before the render profile | **Render Image**, `sstmf render` |
| Thumbnails and contact sheets | PNG, or the image format named | `sstmf thumbnails`, `sstmf contact-sheet` |
| What the Console says | Text | **Save…** or **Copy** in the Console (see [Copy and Save](./console.md#copy-and-save)) |

Exported maps are named after the material, the map and the size — `wall_basecolor_2048.png`, with the preset's name before the map when every preset is baked — and they are ordinary image files: any version of any tool that reads the format opens them.

## Where files are kept {#where-files-are-kept}

| What | Where |
| --- | --- |
| Projects, packages, exports | Wherever you save them |
| The asset library | On the desktop, Documents › SST Material Forge › Library, unless **Settings → Editor → Asset Library** moves it (see [The asset library](../how-to/asset-library.md)) |
| Settings, shortcuts, themes, recent projects | In a file of the year's own, in its user data folder: `%APPDATA%\SST Material Forge 2027` on Windows, `~/.config/SST Material Forge 2027` on Linux |
| Copies of unsaved work | Kept by the editor for recovery, apart from your project (see [Recovering work](../how-to/recover-work.md)) |

In a browser rather than the desktop app, every save downloads the file, and the asset library and settings are kept in the browser's own storage.
