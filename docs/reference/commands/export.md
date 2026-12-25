---
title: Exporting maps
description: The export and watch commands — materials' maps written as the Export dialog writes them, for an engine or each a file, in any format including block-compressed DDS and KTX2, with name templates, manifests and presets; only the maps named, or one node's output.
sidebar_position: 3
---

`export` writes materials' maps to files exactly as the editor's Export dialog does (see [Saving, opening and exporting](../../how-to/saving-and-exporting.md) and [Exporting for an engine](../../how-to/export-for-an-engine.md)); `watch` does the same again whenever the project changes. Both also take the [options every command takes](../command-line.md#common-options).

## export {#export}

```text
sstmf export <project> [--material <name>]… [--map <name>]… [--engine <name>] [--preset <name>|all]… [--format <format>]
             [--normals opengl|directx] [--colorspace <space>] [--resolution <pixels>[,…]] [--quality <percent>]
             [--out <folder>] [--name <template>] [--layers] [--set <input=value>]… [--seed <n>] [--vary <input=values>]… [--table <file>]
             [--manifest <file>] [--skip-unchanged] [--preset-file <file>] [--list] [options]
sstmf export <project> --node <Material/Node>… [--format <format>] [--colorspace <space>] [--resolution <pixels>[,…]]
             [--out <folder>] [--name <template>] [--set <input=value>]… [--seed <n>] [options]
```

Each map the material fills becomes a file — or, with `--engine`, the files that engine reads, packed maps included — at the material's own resolution or the one given. Maps larger than the GPU can hold at once are rendered in tiles, as exports from the editor are, and come out the same.

| Option | | Left out |
| --- | --- | --- |
| `--material <name>` | A material, by its name, its path in the Explorer (`Package/Folder/Name`) or its id. Repeatable. | Every material |
| `--map <name>` | Write only the files holding this map (see [Choosing the maps](#choosing-the-maps)). Repeatable. | Every map |
| `--node <Material/Node>` | Write one node's output as an image, in place of the materials' maps (see [One node's output](#one-nodes-output)). Repeatable. | |
| `--engine <name>` | Write the files an engine reads, by the preset's id or name (below). | Each map a file of its own |
| `--preset <name>` | Export as one of the material's presets, its name in each file. `all` exports every preset in turn, Default first. Repeatable. | The material as it is set now |
| `--format <format>` | Every file in this format, by its id or its extension (below). | The engine's, or PNG 8-bit |
| `--normals <convention>` | The normal map's green: up (`opengl`) or down (`directx`). | The preset file's, or `opengl` |
| `--colorspace <space>` | The space color maps are written in: `srgb`, `linear`, `acescg`, `aces2065-1` or `display-p3` (see [Color spaces](#color-spaces)). Data maps stay as computed. | The preset file's, or sRGB — linear in a float format |
| `--resolution <pixels>` | The maps' size: 64, 128, 256, 512, 1024, 2048, 4096 or 8192. Several with commas between (`512,1024,2048`) write the maps at each size in turn, into the one folder: each file's name ends in its size. | The material's own |
| `--quality <percent>` | JPEG, WebP and lossy JPEG XL quality, 1 to 100. | 92 |
| `--out <folder>` | The folder to write into, made if need be. | The working folder |
| `--name <template>` | Name each file from a template (below). | `material_preset_map_size` |
| `--layers` | Write each material's maps as the layers of one OpenEXR file (below). | A file a map |
| `--set <input=value>` | A material input's value for this run only. Repeatable. | The material's own |
| `--seed <n>` | The material's Seed for this run only, 0 to 1000: every node's Seed that is not exposed follows it (see [One seed for the whole material](../../concepts/graphs-and-evaluation.md#material-seed)); a material input called Seed is set with `--set`. | The material's own |
| `--vary <input=values>` | Export once for each value (see [Runs driven from data](../studio-pipeline.md#runs-driven-from-data)). Repeatable. | |
| `--table <file>` | Export once for each row of a CSV or JSON table. | |
| `--manifest <file>` | Also write a JSON record of every file written (below). | |
| `--skip-unchanged` | With `--manifest`: export only the materials whose maps would differ from the last run's. | Every material is exported |
| `--preset-file <file>` | A studio's own export presets (see [Preset files](../studio-pipeline.md#preset-files)). | `SSTMF_PRESET_FILE` |
| `--list` | List the engines, the formats and each material's presets, and write nothing. | |

**Output.** Progress with `--verbose`; then how many files were written and into which folder, and each file. With `--skip-unchanged`, how many materials were unchanged. With `--json`, `data` holds `folder`, `materials` (each with its `material` path and its `files`), `unchanged` and `manifest`.

**Exit codes.** 0; 1 when a material or node could not be exported (the others still are) or has nothing connected to its output; 2 for a material, node, preset, engine, format or color space the project or the application does not have, a `--map` naming no map, a resolution not in the list, or a `--name` template that would give two files one name.

### Examples {#export-examples}

```sh
# Every material, each map a PNG, into ./maps
sstmf export Rocks.sstmfproj --out maps

# One material, for an engine, at 4k
sstmf export Rocks.sstmfproj --material Granite --engine unreal --resolution 4096 --out maps

# Every map at three sizes in one run, each name ending in its size
sstmf export Rocks.sstmfproj --engine unreal --resolution 1024,2048,4096 --out maps

# Every preset of every material, as half-float OpenEXR
sstmf export Rocks.sstmfproj --preset all --format exr16 --out maps

# One input changed for this run only
sstmf export Rocks.sstmfproj --set Granite/Seed=12 --out maps/seed12
sstmf export Rocks.sstmfproj --material Granite --seed 7 --out maps/another-granite

# Block compressed for the GPU, with mip maps
sstmf export Rocks.sstmfproj --engine godot --format ktx2 --out maps

# A studio's naming, folders made as needed
sstmf export Rocks.sstmfproj --engine unreal --out maps --name "{package}/{material}/T_{material}_{map}{variant}"

# Only what changed since the last run
sstmf export Rocks.sstmfproj --out maps --manifest maps/manifest.json --skip-unchanged

# Only the normal and base color maps
sstmf export Rocks.sstmfproj --map normal --map "base*" --out maps

# Color maps in ACEScg, as half-float OpenEXR
sstmf export Rocks.sstmfproj --format exr16 --colorspace acescg --out maps

# One node's output, its values kept, to check a step of the graph
sstmf export Rocks.sstmfproj --node Granite/Blur --format exr32 --out checks
```

In PowerShell, put a `--name` template in single quotes: `--name '{package}/{material}/T_{material}_{map}{variant}'` (see [Spaces and quoting](../command-line.md#quoting)).

### Choosing the maps {#choosing-the-maps}

`--map` writes only the files holding the maps it names, given again or with commas between for several: `--map normal --map roughness`, or `--map normal,roughness`. A map is named by its id, its name or its file's suffix, in any case, its spaces, `-` and `_` left out: `basecolor`, `"Base Color"` and `base_color` are one. `*` stands for any letters and `?` for one: `--map "base*"`.

With an engine, a file it packs several maps into is written whole where any of them is named, its other channels too: `--engine unreal --map roughness` writes the ORM file. The packed file may be named itself (`--map orm`). With `--layers`, only the maps named are layers of the file. A material with none of the maps named is not exported, and says so; a `--map` that names no map of any material is an error (exit code 2). The manifest records the maps a run was cut to, so `--skip-unchanged` exports again once they change.

`watch` takes `--map` too.

### One node's output {#one-nodes-output}

`--node` writes one node's output as an image, any node of a material, not only the Output's maps: to check a step of a graph, or to keep a mask it makes. Only the node and the nodes it reads are evaluated, at the material's resolution or `--resolution`, cut into tiles where it would not fit the GPU whole, with the material's Settings and the `--set` values read.

- `Material/Node` names the material, by its name, path or id, and the node: by its id, or its type's name where the material has one node of that type (`"Stylized Bricks/Bricks"`). In a project of one material, the node alone will do.
- `Material/Node.Output` writes one of its outputs; left out, its main one. A reroute writes what it carries.
- The file is PNG 8-bit, or `--format`'s: `exr32` keeps the values as they are. A grayscale output is written as gray, a color one as color, in `--colorspace`'s space where it is given.
- Each file is named `material_node_size`, or by `--name`, where `{map}` is the node as given.
- An output that is not an image (a curve, a number, a font) is refused, as are the options of a material's maps: `--material`, `--map`, `--engine`, `--preset`, `--preset-file`, `--layers`, `--normals`, `--manifest` and `--skip-unchanged` (exit code 2). `watch` does not take `--node`.

### Color spaces {#color-spaces}

A material holds its colors in sRGB. Left as they are, color maps are written in sRGB, and in linear light (Rec. 709) in a float format (see [Color in exported files](../../concepts/color.md#color-in-exported-files)). `--colorspace` writes them in another space:

| Space | What it is |
| --- | --- |
| `srgb` | Rec. 709 primaries with the sRGB curve: what screens and most programs expect. In a float file too |
| `linear` | Rec. 709 primaries in linear light. In an 8- or 16-bit file too |
| `acescg` | ACES AP1 primaries in linear light: the working space of ACES pipelines |
| `aces2065-1` | ACES AP0 primaries in linear light: the space ACES files are kept and exchanged in |
| `display-p3` | P3 primaries with D65 white and the sRGB curve: wide-gamut screens |

The spaces are built in; a name is taken in any case, its spaces, `-`, `_` and `.` left out (`ACEScg`, `"Display P3"`). Only color maps are converted — base color, emission, the coat and sheen colors and the like; normal, roughness, height and the other data maps are written exactly as computed, and so is a packed file. A preset file's own `colorSpace` is kept for the files `--colorspace` does not cover, and overridden for color maps where it is given. A linear space in an 8-bit file bands in the dark tones, and the run warns: give it `png16`, `exr16` or `exr32`. In a block format only `srgb` and `display-p3` are marked as sRGB; a linear space is compressed as data. The manifest records each file's space, and `--skip-unchanged` exports again once `--colorspace` changes.

### Engines {#engines}

`--engine` takes a preset's id or its name, case ignored. A studio's own presets, from a [preset file](../studio-pipeline.md#preset-files), are looked up first and listed first by `--list`.

| `--engine` | Preset |
| --- | --- |
| `unreal` | Unreal Engine |
| `unity-urp` | Unity — URP Lit |
| `unity-hdrp` | Unity — HDRP Lit |
| `godot` | Godot 4 |
| `gltf` | glTF — Metallic-Roughness |
| `materialx` | MaterialX — OpenPBR |

A material whose mode is not lit has no channels an engine packs: its maps are written each a file, with a warning.

`materialx` writes every channel as a file of its own and, beside each material's maps, a MaterialX document (`.mtlx`) naming them: an OpenPBR surface with the values of what nothing is wired to (see [MaterialX](../../how-to/export-for-an-engine.md#materialx)). It is named as its maps are, `materialx` for the map — `granite_materialx_2048.mtlx`, or by `--name` — and names each map by where it was written, from its own folder. One is written for each preset exported. `--layers` is refused with it (exit code 2).

### Formats {#formats}

`--format` takes a format's id, or a file extension, which picks the first format written with it: `png` is `png8`, `exr` is `exr16`, `tif` is `tiff8`, `jxl` is `jxl8`, `dds` and `ktx2` choose block compression for each map.

| `--format` | Format | Notes |
| --- | --- | --- |
| `png8` | PNG 8-bit | Lossless and universal. The default. |
| `png16` | PNG 16-bit | Height and normal maps without banding. |
| `tga` | TGA 8-bit | Uncompressed. |
| `tiff8`, `tiff16` | TIFF 8-bit, 16-bit | Uncompressed. Files end `.tif`. |
| `jpeg` | JPEG | Small, lossy; `--quality` sets how much. Avoid for normal maps. |
| `webp` | WebP | Smaller than JPEG at the same quality; `--quality` too. |
| `exr16`, `exr32` | OpenEXR half float, full float | HDR, ZIP-compressed; keeps values outside 0 to 1. |
| `hdr` | Radiance HDR | HDR in RGBE; lower precision than OpenEXR, no negatives. |
| `jxl8`, `jxl16`, `jxl32` | JPEG XL 8-bit, 16-bit, full float | Lossless, in smaller files than PNG or OpenEXR; `jxl32` keeps values outside 0 to 1. |
| `jxl8-lossy`, `jxl16-lossy`, `jxl32-lossy` | JPEG XL lossy 8-bit, 16-bit, float | The smallest files; `--quality` sets how much is lost. |
| `dds`, `ktx2` | DDS or KTX2, block compressed | Compressed as GPUs read it, with mip maps; each map in the compression that suits it (below). |
| `dds-bc1` … `dds-bc7`, `ktx2-bc1` … `ktx2-bc7` | DDS or KTX2 in one named compression | Every map in that one. |

**Block compression.** `dds` and `ktx2` choose for each map; the named formats use one for all. KTX2 is the container Vulkan and glTF tools read.

| Compression | `--format` | What it holds |
| --- | --- | --- |
| Auto | `dds`, `ktx2` | BC7 for color and packed maps, BC5 for normal maps, BC4 for gray maps |
| BC1 | `dds-bc1`, `ktx2-bc1` | Color without alpha at half the size of BC7, with less detail |
| BC3 | `dds-bc3`, `ktx2-bc3` | Color and alpha at the size of BC7, with less detail |
| BC4 | `dds-bc4`, `ktx2-bc4` | One gray channel (red) |
| BC5 | `dds-bc5`, `ktx2-bc5` | Two channels (red and green), as normal maps are read |
| BC6H | `dds-bc6h`, `ktx2-bc6h` | HDR color in linear light, values above 1 kept |
| BC7 | `dds-bc7`, `ktx2-bc7` | Color and alpha in the finest detail |

`sstmf export <project> --list` prints these lists as this version has them, with each material's presets.

### File names {#file-names}

Each file is named after the material, the preset, the map and the size, in lower case with hyphens for spaces — `brick-wall_basecolor_2048.png`, or with a preset `brick-wall_dirty_basecolor_2048.png` — as the Export dialog names them.

`--name` names them from a template instead, inside `--out`; folders in it are made, and the extension is added. A studio's preset can carry its own template.

| Token | Stands for |
| --- | --- |
| `{project}` | The project file's name |
| `{package}` | The material's package |
| `{material}` | The material's name, as written |
| `{slug}` | The material's name as file names have it by default: lower case, hyphens for spaces |
| `{map}` | The map: `basecolor`, `normal`, `orm`…; with a studio preset, the file's suffix |
| `{size}` | The size in pixels |
| `{preset}` | The preset exported, or nothing |
| `{variant}` | `_` and the preset, or nothing |
| `{format}` | The format: `png8`, `exr16`… |

A template that would give two files the same name stops the run before either is written over, saying which tokens it lacks — `{map}` always, `{preset}` when exporting presets, `{material}` for several materials.

Names are made safe to be files on any system, so nothing is ever written outside `--out`:

- In a name — a material's, a preset's, a package's — the characters `< > : " / \ | ? *` and control characters become `_`.
- A material called `../x` or `a/b` gives a file named `.._x` or `a_b` inside the folder, not a folder of its own. Only the slashes typed in the template itself make folders.
- Dots and spaces at a name's end are dropped.
- Windows's device names (`CON`, `NUL`, `COM1`…) get a `_` in front.
- A name is cut at 200 bytes.

### All maps in one file {#layers}

`--layers` writes each material's maps as the layers of one OpenEXR file — `basecolor.R`, `basecolor.G`, `basecolor.B`, `roughness.Y` — in half float, or full float with `--format exr32` (no other format is taken). With an engine or a studio preset, its packed files are the layers. It is one file a material, or one for each preset `--preset` exports.

### Manifests {#manifests}

`--manifest maps/manifest.json` also writes a JSON record of the run: for every file, its material, map, channels, preset, format, bits, color space (`srgb`, `linear`, `acescg`, `aces2065-1` or `display-p3`; `linear` for a data map, written as computed), size in bytes and SHA-256 hash; for every material its key and the settings used; the version, the build and the GPU.

With `--skip-unchanged`, the next run reads that manifest first and exports only the materials whose maps would differ — because the material, a setting or anything it reads changed — or whose files were changed or deleted since. The rest are carried into the new manifest as they were. A material exported at several sizes has an entry for each, found again by its size. A material's key changes whenever anything that makes its maps does, so a build server can export a large project every night and write only what changed.

## watch {#watch}

```text
sstmf watch <project> [export options] [--interval <seconds>] [options]
```

Exports as `export` does, then again each time the project file changes — saved from the editor — or a file it reads does: a linked texture or model written by another program, a file given to `--set`. It runs until <kbd>Ctrl</kbd>+<kbd>C</kbd>, which ends it with exit code 130.

| Option | | Left out |
| --- | --- | --- |
| *export's options* | All of them but `--node`, `--vary`, `--table` and `--list`. | |
| `--interval <seconds>` | How often it looks at the files, 0.2 to 60 seconds. | 1 |

- The project is read afresh for each export.
- A file is read once it has stopped changing, so one still being written is not read half done.
- A project that cannot be read is said, and watched on.
- With `--manifest` and `--skip-unchanged`, only the materials that changed are written again.
- `watch` always runs where it is typed, never on a `--server`, and a job file cannot hold one: it never ends.

**Examples.**

```sh
sstmf watch Rocks.sstmfproj --out maps
sstmf watch Rocks.sstmfproj --engine unreal --out maps --manifest maps/manifest.json --skip-unchanged
```

Pointing `--out` at the folder a game engine's project imports from keeps the engine's textures following the editor: save in the editor, and the maps are written again a moment later.
