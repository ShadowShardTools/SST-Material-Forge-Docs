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

The presets are offered for **Simple PBR** and **OpenPBR** materials, as they name the channels a lit surface has; the engines' presets read the channels the two share, so OpenPBR's own layers are not in them. To write every channel as a map of its own — OpenPBR's included — choose **Every map on its own**, or **MaterialX — OpenPBR** for a MaterialX document beside them ([below](#materialx)).

## The engine presets {#engine-presets}

| Preset | Files | What is packed |
| --- | --- | --- |
| **Unreal Engine** | Base color, normal, ORM, height, emission, opacity | ORM: R occlusion · G roughness · B metallic |
| **Unity — URP Lit** | Base color, metallic smoothness, normal, height, emission | Metallic smoothness: R metallic · G occlusion · A smoothness (1 − roughness) — one texture for URP's metallic and occlusion slots. A material with opacity gets **Base Color + Alpha** instead of base color: RGB base color · A opacity |
| **Unity — HDRP Lit** | Base color, mask map, normal, height, emission | Mask map: R metallic · G occlusion · B detail mask · A smoothness |
| **Godot 4** | Albedo, normal, ORM, height, emission | ORM: R occlusion · G roughness · B metallic |
| **glTF — Metallic-Roughness** | Base color, normal, occlusion-roughness-metallic, emissive | R occlusion · G roughness · B metallic |
| **MaterialX — OpenPBR** | Every channel the material fills, and a `.mtlx` document | Nothing: each map a file of its own |

A file is written only when something in the material reaches it: a material with no Emission connected writes no emission file. A packed file is written when any one of its channels is connected, and a channel with nothing connected is written at the value the material leaves it at — an ORM with no occlusion map has white in its red channel, not black. The detail mask of HDRP's mask map is written as 0. Smoothness is roughness inverted, worked out as the file is written.

Height is written as a 16-bit PNG, so a displacement map has no steps; the other files are 8-bit PNG to begin with. **All maps** changes every row at once, and a row changed afterwards keeps its own choice.

## MaterialX {#materialx}

**MaterialX — OpenPBR** writes every channel the material fills as a file of its own and, beside them, a MaterialX document (`.mtlx`) that names them, named as the maps are with `materialx` for the map: `granite_materialx_2048.mtlx`. A program that reads MaterialX opens the document and finds the whole material:

- **An OpenPBR surface** (`open_pbr_surface`) in a `surfacematerial`, its inputs read from the files. An OpenPBR material keeps every layer it has switched on — coat, fuzz, thin film, transmission, subsurface — and Thin Walled; a Simple PBR one is OpenPBR's base, specular, normal, emission and opacity.
- **Values.** A channel nothing is wired to is given the value the material leaves it at — Roughness 0.5, Metallic 0 — so it shades as it does in the editor, not at MaterialX's own defaults. A channel wired but left out of the export is left to MaterialX's default.
- **Height** is the surface's displacement, about the map's middle as the 3D View moves it, by the 3D View's default Displacement (0.008 m). Set a model's own scale in the program that reads it.
- **Normal and tangent maps** are read through a `normalmap` node; written for DirectX, the document turns their green back.
- **Colors** are linear Rec. 709: an 8- or 16-bit color file is marked sRGB, a float one linear, and one written in another **Color space** by its MaterialX name (`acescg`, `srgb_displayp3`). MaterialX has no name for ACES2065-1: a file in it is left unmarked, and the document says so in a comment. **Lengths** — Subsurface Radius, Transmission Depth — are centimetres in the material, metres in the document. A UV Set past the first is the coordinates each image reads.
- **Formats.** Values past 0 to 1 — the IORs, Thin Film Thickness, Subsurface Radius, Transmission Depth, Abbe Number, Emission Luminance — are written as half-float OpenEXR, so none is cut off; height as 16-bit PNG, the rest as 8-bit PNG. A row's format can be changed as any other's.
- Ambient Occlusion and the anisotropy rotations have no OpenPBR input: their files are written, and the document names them in a comment.

The dialog downloads each file on its own, the document naming the maps by their own names: keep them in one folder. `sstmf export --engine materialx` writes them together, the document naming each map by where it was written, in folders `--name` makes too.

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

`sstmf export` writes the same files without opening the editor: `--engine` takes a preset by its name or id (`unreal`, `unity-urp`, `unity-hdrp`, `godot`, `gltf`, `materialx`), `--normals directx` or `opengl` (OpenGL unless a studio preset says otherwise), `--format` and `--resolution`; `--list` lists them all. See [Command line](../reference/command-line.md#commands).

```sh
sstmf export Rocks.sstmfproj --engine unreal --normals directx --resolution 4096 --out maps
```
