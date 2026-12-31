---
title: Raster and Ray Traced
description: How the 3D View draws its picture — Raster in real time or Ray Traced sample by sample — what the footer's samples mean, the look the picture goes through, and how to trade quality for speed.
sidebar_position: 3
---

In **Rendered** shading the 3D View draws the scene with its camera's **Renderer**: **Raster**, drawn whole in real time, or **Ray Traced**, light followed as it bounces and gathered sample by sample. The renderer is the camera's: the view's own is set under **View camera** on the bar, a scene's camera's in its Properties (see [Camera](../../properties/camera.md#rendering)); <kbd>T</kbd> switches the camera of the view you are working in between the two. Every view looking through that camera follows. The other shading modes are always drawn by Raster (see [Shading](./shading.md)).

![Raster: the scene drawn in real time, its light from the render profile's realtime lighting](/img/guide/3d-view/renderer-raster.png)

![Ray Traced: the same scene and camera traced, its samples and denoising told at the foot of the view](/img/guide/3d-view/renderer-ray-traced.png)

## Which to use {#which-to-use}

| | Raster | Ray Traced |
| --- | --- | --- |
| Speed | Every frame, while you move | Only while the view is still; clears over seconds |
| Light | Shadow maps, light and reflection probes and the render profile's realtime lighting — occlusion, screen-space reflections and bounced light — approximate what tracing finds | Shadows, reflections, bounced light, glass and occlusion found by tracing |
| Settings that apply | The render profile's **Realtime lighting**, **Anti-aliasing** and **Levels of detail**; the camera's **Far Clip** | The profile's **Ray traced lighting**; the camera's samples, adaptive sampling and denoising. Every model at its full shape (level 0); no far clip |
| Use it for | Arranging, editing, judging a material as you change it, the look a game engine gives | Judging light and reflections truthfully, stills, comparing the realtime look with a reference |

Both go through the same render profile after the light is rendered — exposure, grading, tone mapping, lens effects — so the two pictures differ only in how the light was found. What each render profile setting does is under [Render profile](../../properties/render-profile.md).

## Samples and denoising {#samples-and-denoising}

A ray traced picture is gathered: each sample adds one more path of light to every pixel, and the noise fades as they add up. The foot of the view says where it has got to:

| The footer says | What it means |
| --- | --- |
| **Ray traced when still** | The view is moving: the Raster picture is shown meanwhile, and tracing starts again once it rests |
| **Preparing…** | The tracer's shaders are being built for the scene and its materials. The first time, and after a change that needs new ones, this can take a minute; the Raster picture stands in |
| *N* samples | The samples gathered so far. The traced picture takes the place of the raster one once it has a few |
| *N* samples · denoised | A denoised picture is shown, made at that many samples |
| **Could not be ray traced** | The scene's shape could not be prepared for tracing — it takes more than this graphics card lets a shader read at once, and a problem report says so. The Raster picture stands in. Remove models, choose lighter shapes or lower their tessellation |

It stops at the camera's **Preview Samples** (1024 to begin with) — sooner where **Adaptive Sampling** finds every pixel clean enough first. **Denoise** clears what noise is left as the picture settles; its **Quality** chooses which denoising networks it uses: **Low** for a slower graphics card. A Render image gathers the camera's **Render Samples** instead. Any change — the camera moving, an edit to a material, a light dragged — starts the picture again. All of these are set in the camera's Properties (see [Camera](../../properties/camera.md#rendering)).

## The look {#the-look}

The Rendered picture renders light as it is, in physical units, and the camera's **render profile** turns it into the picture: **Exposure** (set by hand as an EV100, or metered from the picture), white balance and grading, **Tone mapping**, a color LUT, and bloom, depth of field and lens effects. With **Automatic** exposure, a change of light takes a moment to settle, as an eye adapts. None of it goes into exported or baked maps: the view can look brighter, darker or more colorful than the maps themselves. See [Light in the 3D View](../../../concepts/color.md#light-in-the-3d-view) and [Render profiles](../../../concepts/scenes/render-profiles.md).

On an HDR display, **Settings → Display → HDR output** lets highlights shine brighter than white, with the **Luma preserving** tone mapper or **None** (see [Display](../../settings/display.md)). A capture or a render stays as a standard picture.

The maps a material shows in the view are at most the **Map limit** of the scene shown across — a material keeps its own resolution, and its exports and bakes use it (see [Scene](../../properties/scene.md#map-limit)).

## Probes and the view {#probes}

Light probes and reflection probes are baked by a 3D View: of the views showing a scene, one bakes its probes, and the others show what it bakes. A bake runs while the view is Rendered — not while it shows another mode — and its progress shows in the probes' Properties. See [Probes](../../../concepts/scenes/probes.md).

## Performance and quality {#performance-and-quality}

What the view costs grows with what it draws and how:

| What | Costs | To make it lighter |
| --- | --- | --- |
| Triangles (the footer's count) | Every frame, in every mode; tessellation multiplies them | Lower a material's tessellation; give heavy models levels of detail and lower the profile's **LOD Bias** (see [Levels of detail](../../../concepts/scenes/model-import-settings.md#levels-of-detail)) |
| Rendered with Raster | Shadows of every light, the profile's realtime lighting, anti-aliasing, supersampling | Set the profile's effects to **Low**, turn **Supersampling** off, or use a lighter built-in look while you work |
| Ray Traced | The whole graphics card while it gathers | Lower **Preview Samples**, keep **Adaptive Sampling** on, move less: it traces only while still |
| Map size | Graphics memory for each material's maps | A lower **Map limit** for the scene: click it in the Explorer (see [Scene](../../properties/scene.md#map-limit)) |
| Models hidden behind others | Drawn for nothing | Keep the scene's **Occlusion culling** on (see [Scene](../../properties/scene.md#occlusion-culling)) |
| Several 3D Views | Each draws its own picture | Close views you are not looking at, or switch them to Solid |

**Solid** and **Wireframe** shading skip lights, shadows and effects altogether, and ask the least of the materials: a good place to arrange a heavy scene.

### When the view draws {#frame-pacing}

The view draws every frame while something changes — the camera moving, an edit, a material coming in, a picture being traced, a probe baking — and for two seconds after, so anti-aliasing and screen effects can settle. Then, at rest, it draws four frames a second, which keeps the graphics card cool and leaves it to whatever else the editor is doing. A view moved to a window of its own draws on that window's frames.

### When surfaces show plain {#materials-coming-in}

As a scene opens, or a material is first seen, its shaders are built: a few materials are let in at a time, and a surface waiting its turn wears a plain material meanwhile. A material that has not been evaluated yet, or is being evaluated, shows what it had, then sharpens as its maps come in. While the editor holds the materials after a recovery, every model is plain until **Show materials** is pressed (see [Recover work](../../../how-to/recover-work.md)).
