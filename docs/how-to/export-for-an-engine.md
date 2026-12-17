---
title: Exporting for an engine
description: Baking a material's maps for a game engine with the engine presets, how each packs its channels, file formats, and normal map conventions.
sidebar_position: 10
---

A game engine rarely takes one map per channel: most read occlusion, roughness and metallic packed into the channels of one image. The **engine presets** of the Bake dialog write the files an engine reads, already packed, so nothing has to be put together by hand afterwards. The rest of the dialog — formats, sizes, tiled and long bakes — is covered in [Saving, opening and exporting](./saving-and-exporting.md), and every field of it in [Bake](../reference/dialogs/bake.md).

## Bake for an engine {#bake-for-an-engine}

1. Open the material, then choose **File → Bake current preset…** — or click the material in the Explorer and press **Bake current preset…** under its presets. **Bake all presets…** bakes the same files once for each of the material's presets.
2. Set **Resolution** — 2048 to begin with, anything from 64 to 8192.
3. Choose the engine in **Engine**. The note under it says what the preset writes, and each row of the table says what its file carries.
4. If the table has a normal map, set **Normal map** to the convention the engine reads (see [Normal maps](#normal-maps) below).
5. Change a row's format if you need to, untick a row to leave its file out, and press **Bake** — the button says how many maps it will write.

Each file is named after the material, the map and the size, in lower case with hyphens for spaces: `rusty-panel_orm_2048.png`. Under **Bake all presets…** the preset's name comes before the map: `rusty-panel_worn_orm_2048.png`.

The presets are offered for **Simple PBR** and **OpenPBR** materials, as they name the channels a lit surface has; they read the channels the two share, so OpenPBR's own layers are not in them. To write every channel as a map of its own — OpenPBR's included — choose **Every map on its own**.

## The engine presets {#engine-presets}

| Preset | Files | What is packed |
| --- | --- | --- |
| **Unreal Engine** | Base color, normal, ORM, height, emission, opacity | ORM: R occlusion · G roughness · B metallic |
| **Unity — URP Lit** | Base color, metallic smoothness, normal, height, emission | Metallic smoothness: R metallic · G occlusion · A smoothness (1 − roughness) — one texture for URP's metallic and occlusion slots. A material with opacity gets **Base Color + Alpha** instead of base color: RGB base color · A opacity |
| **Unity — HDRP Lit** | Base color, mask map, normal, height, emission | Mask map: R metallic · G occlusion · B detail mask · A smoothness |
| **Godot 4** | Albedo, normal, ORM, height, emission | ORM: R occlusion · G roughness · B metallic |
| **glTF — Metallic-Roughness** | Base color, normal, occlusion-roughness-metallic, emissive | R occlusion · G roughness · B metallic |

A file is written only when something in the material reaches it: a material with no Emission connected writes no emission file. A packed file is written when any one of its channels is connected, and a channel with nothing connected is written at the value the material leaves it at — an ORM with no occlusion map has white in its red channel, not black. The detail mask of HDRP's mask map is written as 0. Smoothness is roughness inverted, worked out as the file is written.

Height is written as a 16-bit PNG, so a displacement map has no steps; the other files are 8-bit PNG to begin with. **All maps** changes every row at once, and a row changed afterwards keeps its own choice.

## Normal maps {#normal-maps}

A normal map's green channel says which way is up along the texture, and engines disagree about it. The graph always works with green pointing **up** the image — **OpenGL (+Y)** — so a normal map means the same thing wherever it is read in a graph, and the choice is made only as the file is written:

| Normal map | Green points | Read by |
| --- | --- | --- |
| **OpenGL (+Y)** (the default) | Up the image | Unity, Godot and glTF |
| **DirectX (-Y)** | Down the image | Unreal Engine |

The dialog remembers the last choice. Only the normal map file is flipped: a packed file's green carries something else and is left alone. A wrong choice shows on a model as bumps lit from the wrong side, as though the light came from below.

The 3D View reads a material's Normal in the tangent space most bakers and engines use, along the model's own texture coordinates (see [Building a material](../get-started/first-material.md)), so a normal map baked by another tool shades the same in the editor as where it came from.

## Formats {#formats}

PNG at 8 bits is what engines import most readily; 16-bit PNG or TIFF keeps height and normal maps free of banding. **DDS** and **KTX2** write textures as a graphics card reads them, block compressed with every mip map, for engines that load them as they are: left at **Auto**, BC7 for color and packed maps, BC5 for a normal map and BC4 for a gray one. Color maps are written as sRGB, data maps exactly as computed (see [Color in exported files](../concepts/color.md#color-in-exported-files)). Every format, and the block formats a row can name, are listed in [Saving, opening and exporting](./saving-and-exporting.md).

## A studio's own presets {#studio-presets}

A studio that packs its maps its own way can write its presets — files, packing, format, bit depth, color space, normal convention and file names — in one JSON preset file. Choose the file in **Settings → Editor → Export**, and the Bake dialog lists its presets first, marked *(studio)*; a studio preset that says which way its normal maps face sets **Normal map** for you. See [Preset files](../reference/studio-pipeline.md#preset-files).

## From the command line {#from-the-command-line}

`sstmf export` writes the same files without opening the editor: `--engine` takes a preset by its name or id (`unreal`, `unity-urp`, `unity-hdrp`, `godot`, `gltf`), `--normals directx` or `opengl` (OpenGL unless a studio preset says otherwise), `--format` and `--resolution`; `--list` lists them all. See [Command line](../reference/command-line.md#commands).

```sh
sstmf export Rocks.sstmfproj --engine unreal --normals directx --resolution 4096 --out maps
```
