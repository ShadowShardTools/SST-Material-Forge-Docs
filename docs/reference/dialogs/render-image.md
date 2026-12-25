---
title: Render image
description: The Render Image dialog, which renders a camera's picture at its own size and saves it, with its file type, depth, light and progress.
sidebar_position: 3
---

**Render image…** renders a camera's picture at the camera's own size and saves it as an image file. Open it by right-clicking the camera in the Explorer, or from the foot of the camera's Properties. The dialog is titled **Render *camera***. The camera's settings — its size, renderer, samples, denoising, render profile, environment and background — are set in its Properties (see [Cameras](../../concepts/scenes/cameras.md)).

## What it says first {#what-it-says-first}

The line at the top gives the scene, the picture's size, how it is drawn — **Raster**, or **Ray Traced** with the camera's render samples — and about how much GPU memory the render takes. Where that is more than the graphics card is thought to have, a warning says the render may fail or slow the whole editor, and to render smaller — lower the camera's size — if it does.

## Fields {#fields}

| Field | What it does | Default |
| --- | --- | --- |
| **File** | File type and depth: PNG, TGA, TIFF, JPEG, WebP, OpenEXR, Radiance HDR, JPEG XL, JPEG XL lossy, DDS or KTX2, at the depths each allows (see [Bake](./bake.md#the-map-table)) | The last one used; PNG 8-bit at first |
| **Quality** | For JPEG, WebP and JPEG XL lossy: how finely the picture is kept, 50% to 100% | 92% |
| **Light** | For the float formats only. **As shown, through the render profile** — the picture as the 3D View shows it, graded and tone mapped, in linear light. **Raw, before the render profile** — the light as rendered, linear, at the camera's exposure, values above 1 kept, with no grading, tone mapping, color table, bloom or lens effects; for grading in another application. Depth of field is kept either way | The last one used; As shown at first |
| **Color space** | The space the picture is written in: sRGB, Linear Rec. 709, ACEScg, ACES2065-1 or Display P3 (see [Color in exported files](../../concepts/color.md#color-in-exported-files)). A linear space in an 8-bit file bands, and says so | **sRGB (linear in float files)** |
| **Name** | The file's name: *scene* - *camera*.*extension*. It cannot be changed here; the save dialog that follows can | |

The line under the fields says what the file type is for. An 8-bit picture is written as the screen shows it, dithered so it does not band; 16-bit and float formats keep it at full precision. A see-through background keeps its transparency in a format with an alpha channel.

## Rendering {#rendering}

Press **Render**. The picture is drawn by a renderer of its own, with its progress shown small and a bar with what it is doing; the 3D Views keep their last frame meanwhile, so the render has the graphics card to itself. Raster waits until its anti-aliasing and screen effects settle, and until the scene's models, levels of detail and materials are ready; Ray Traced gathers the camera's render samples — fewer where adaptive sampling finds every pixel clean first — and, with Denoise, its last denoise.

When it is done the dialog closes and asks where to save the file (in a browser it downloads), and a notice names the file. **Cancel** stops the render. A render that fails says why in a notice.
