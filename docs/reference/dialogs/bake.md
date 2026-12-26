---
title: Bake
description: The Bake current preset and Bake all presets dialogs, every field, the map table, file types, names and progress.
sidebar_position: 1
---

The bake dialog writes the open material's maps as image files. It comes in two forms:

- **Bake current preset** — **Bake current preset…** under the presets in a material's Properties: the material as it is set now, with any changes made since its preset was chosen.
- **Bake all presets** — **Bake all presets (*N*)…** in its Properties: the same maps once for every preset, Default included, each set exactly as it was saved and with its name in its files. The material in the editor is left as it is.

It bakes the material being edited — the graph in the graph panel you worked in last. While materials are held after a recovery, baking is refused until **Show materials** is pressed. For how bakes work and which formats suit what, see [Saving, opening and exporting](../../how-to/saving-and-exporting.md).

## Settings {#settings}

The line at the top says what is baked: the preset and whether it has changed, or every preset by name.

| Setting | What it does | Default |
| --- | --- | --- |
| **Resolution** | The size of every map: 64, 128, 256, 512, 1024, 2048, 4096 or 8192 pixels square | 2048 × 2048 |
| **Engine** | Which files are written. **Every map on its own** writes each of the material's maps in a file of its own. A studio's presets, marked *(studio)*, those of your [plugins](../settings/plugins.md), marked with the plugin's name, and the engine presets — **Unreal Engine**, **Unity — URP Lit**, **Unity — HDRP Lit**, **Godot 4**, **glTF — Metallic-Roughness** — write the files that engine reads, with several maps packed into one image where it expects that, and **MaterialX — OpenPBR** each map a file with a MaterialX document naming them ([MaterialX](../../how-to/export-for-an-engine.md#materialx)); a note under the list says what each writes. Shown for materials whose Mode is a PBR one | Every map on its own |
| **All maps** | File type and depth for every row at once. A row changed afterwards keeps its own choice | The last one used; PNG 8-bit at first |
| **Normal map** | Which way the green channel of a written normal map points: +Y, as the graph has it, or −Y, flipped as it is written. Only the normal map is flipped, never a packed image. Shown when there is a normal map; a studio preset may set it | The last one used; +Y at first |
| **Color space** | The space color maps are written in: sRGB, Linear Rec. 709, ACEScg, ACES2065-1 or Display P3, over a preset's own. Data maps — normal, roughness, height and the rest, and packed files — stay as computed. A linear space in an 8-bit file bands, and says so (see [Color in exported files](../../concepts/color.md#color-in-exported-files)) | **sRGB (linear in float files)** |
| **Quality** | How finely JPEG, WebP and JPEG XL lossy keep the picture, 50% to 100%. Shown while a row is one of them | 92% |

Choosing another **Engine** puts every row back to that preset's own types and ticks. A studio preset file that cannot be read says why under the list (see [Preset files](../studio-pipeline.md#preset-files)).

## The map table {#the-map-table}

Every file the bake can write is a row.

| Column | What it shows |
| --- | --- |
| Tick | Whether the file is written. The tick in the header turns every row on — or, with all on, every row off. A map with nothing connected cannot be ticked |
| **Map** | The map, and under it, for a packed image, what each channel carries |
| **Format** | The file type: PNG, TGA, TIFF, JPEG, WebP, OpenEXR, Radiance HDR, JPEG XL, JPEG XL lossy, DDS or KTX2 |
| **Encoding** | The bits a channel the type allows (8, 16 or 32), or for DDS and KTX2 the block format: **Auto**, **BC1**, **BC3**, **BC4**, **BC5**, **BC6H** or **BC7** |
| **File** | The name the file will have, or *nothing connected* |

Under a preset, each row starts at the type the preset gives it — 16-bit PNG for height, say; under **Every map on its own**, at the **All maps** choice. What each file type and block format is for is in the tables of [Saving, opening and exporting](../../how-to/saving-and-exporting.md).

## File names {#file-names}

Files are named *material*\_*map*\_*size*.*extension*, lower case with spaces as hyphens: `wall_basecolor_2048.png`. Baking all presets puts each preset's name after the material's — `wall_worn_basecolor_2048.png` — and the table shows `<preset>` in its place. An engine preset names its files as that engine expects (`wall_orm_2048.png`).

On the desktop each file asks where to save it as it is finished; in a browser each one downloads.

## Notes and warnings {#notes-and-warnings}

- **Peak memory** — about how much GPU memory the bake needs at once. Above 2 GB it is in the warning color, and the first press of the bake button asks instead of starting: the button becomes **Bake anyway**. A bake that runs out of memory tries again one file at a time, and never writes a file half drawn.
- **Model Bake maps** — where the material reads a Model Bake node that is out of date, not baked, or holds maps smaller than the bake, the dialog says so. A bake never bakes them; it writes them as they are (see [Baking maps from models](../../how-to/baking-from-models/baking-and-checks.md#exporting)).
- **Images read smaller** — past 4096, an image, baked map or model the bake would read smaller than its size, or at half precision, for want of GPU memory, is named.
- The note at the foot says how the bake runs: only the nodes each map needs, in bands, each file written as soon as it is done — file by file at large sizes, and in 32-bit float when any map is deeper than 8 bits.

## Baking {#baking}

The button says what it will do: **Bake 4 maps**, or **Bake 4 maps × 3 presets**. While the bake runs, the bar shows how far it has come, how long it has run and about how long is left, and each file is listed with a tick as it is written; when it ends, how long it took. **Cancel** stops it within a node; **Close** closes the dialog when it is not baking — it cannot be closed while it bakes. On the desktop the computer is kept from sleeping while a bake runs.

A bake too large for the graphics card to hold whole is drawn a tile at a time, and the bar says which tile.
