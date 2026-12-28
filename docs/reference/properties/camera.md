---
title: Camera
description: Every setting of a camera in Properties, its picture size, renderer, look, light and background.
sidebar_position: 21
---

A camera is a way of looking at a scene, with the picture it takes. A 3D View shows its scene through a camera of its own until you have it look through one of the scene's (see [Looking through a camera](../../concepts/scenes/cameras.md#looking-through)); click a camera under its scene's **Cameras** heading in the Explorer to set it up here. Every change is a step of undo — changes to the same setting in quick succession, a slider dragged or a number typed, are one step — and a 3D View looking through it follows them at once.

![Properties showing a camera: its name and Camera at the head, then Transform, the Camera section with Size and Field of View, and Rendering](/img/guide/properties/camera.png) See [Cameras](../../concepts/scenes/cameras.md) for how cameras are moved and used.

The rows above the first heading are the editor's **Camera** section, after **Transform** for a Free camera. A setting changed from its default — the Default column below — shows a reset arrow beside its name; **Name** has none. A new camera starts as the camera in use is set, so it may show reset arrows from the start. The **Camera** heading's hover says whether a 3D View looks through the camera. At the foot of the editor, **Render image…** renders the camera's picture at its size and saves it to a file, **Look through** shows the scene through the camera in the 3D View last worked in, and **Move to view** brings the camera to where that view stands.

| Setting | What it does | Default |
| --- | --- | --- |
| Name | The camera's name, as the Explorer and the 3D View's footer show it. | Camera |
| Size | The picture's size in pixels: what Render image writes, and the frame a 3D View looking through it shows. **HD — 1280×720**, **Full HD — 1920×1080**, **QHD — 2560×1440**, **4K UHD — 3840×2160**, **Square 1K — 1024×1024**, **Square 2K — 2048×2048**, **Portrait Full HD — 1080×1920**, or **Custom**. Custom stays chosen while the panel shows the camera, even when the size typed matches one of the others. | Full HD — 1920×1080 |
| Width | The picture's width in pixels. 16 to 8192. Shown when Size is Custom, set in under it. | 1920 |
| Height | The picture's height in pixels. 16 to 8192. Shown when Size is Custom, set in under it. | 1080 |
| Field of View | The angle of view, top to bottom: narrow as a long lens's, wide as a wide one's. 0.1° to 179.9°. | 42° |
| Near Clip | Nothing nearer the camera than this is drawn, in the scene's units (a unit is 10 cm): a wall the camera stands just behind. 0.001 up to half the Far Clip. | 0.1 |
| Far Clip | Nothing farther than this is drawn, in the scene's units. Raster only: Ray Traced traces as far as there is. Up to 100,000, at least twice the Near Clip. | 100 |
| Shadow Distance | How far from the camera directional lights' shadows reach, in the scene's units. Shows the render profile's **Distance** until set here; reset it to take the profile's again. 10 to 10,000. | The render profile's |
| Mode | **Free** flies the camera: drag to look, middle or <kbd>Shift</kbd> drag to slide, the wheel to move ahead, <kbd>W</kbd> <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd>, <kbd>Q</kbd> and <kbd>E</kbd> while a button is held. **Orbit** turns it about the point it looks at, its [orbit point](./orbit-point.md): it stays where it stood, level again, its roll let go. | Free |

## Transform {#transform}

Shown for a Free camera, before its other settings. Typed, the camera moves there, looking as far ahead as it did; flown in the 3D View, locked to it, the fields follow once it comes to rest. An Orbit camera is placed by its [orbit point](./orbit-point.md) instead.

| Setting | What it does | Default |
| --- | --- | --- |
| Position | Where the camera stands, X, Y and Z in the scene's units. | 0, 0.4, 3.4 |
| Rotation | Its turn in degrees: X tips it up or down (no further than straight up or down, ±89.9°), Y turns it about the scene's up, Z rolls it about its line of sight; Y and Z wrap round within ±180°. | −6.71, 0, 0 (looking at 0, 0, 0) |

## Rendering {#rendering}

| Setting | What it does | Default |
| --- | --- | --- |
| Renderer | **Raster**, drawn in real time, or **Ray Traced**, traced and gathered sample by sample. | Raster |
| Preview Samples | The samples the 3D View's picture gathers through this camera before it stops: enough to judge by. 1 to 65,536. Shown when Renderer is Ray Traced, as are the rows below down to Quality, set in under it. | 1024 |
| Render Samples | The samples Render image gathers for the finished picture. 1 to 65,536. Shown when Renderer is Ray Traced. | 1024 |
| Adaptive Sampling | Clean pixels stop gathering samples while the rest go on, and the picture stops once all are clean: sooner, short of its samples. Shown when Renderer is Ray Traced. | On |
| Quality | How clean a pixel must be to stop: **Low** stops soonest, **High** waits for cleaner ones. Shown when Adaptive Sampling is on. | Medium |
| Denoise | Denoises the picture as it settles. Shown when Renderer is Ray Traced. | On |
| Quality | Which denoising networks it uses: **Low** never loads the largest, for a slower graphics card; **Medium** moves to it for the finished picture; **High** moves to it from 256 samples, for cleaner stills sooner. Shown when Denoise is on. | Medium |
| Render Profile | The [render profile](./render-profile.md) the picture is shown through: drop one from the Explorer onto the field, or pick one of the built-in looks or the project's. A profile deleted since shows as *Default (profile missing)*, and the picture is shown through Default. | Default |

## Light and background {#light-and-background}

![The Light and background section of a camera lit by one light group: Lights set to Light Group, and the field holding the group under it](/img/guide/properties/camera-light-group.png)

| Setting | What it does | Default |
| --- | --- | --- |
| Environment | Which of the scene's [environments](./environment.md) lights the camera's picture: drop one from under the scene in the Explorer, or pick one. Another scene's is refused. | The scene's first |
| Lights | Which of the scene's lights light it besides its environment. **All**: every light, whichever [light groups](./light-group.md) they are in. **Light Group**: the lights of one group alone, put in the field below. **None**: the environment alone. | All |
| Light Group | The group whose lights alone light it: drop one from under the scene in the Explorer, or pick one. The same as ticking the camera in the group's **Cameras**. Another scene's is refused. While the field is empty, every light of the scene lights the camera. Shown when Lights is Light Group, set in under it; switched to All or None and back, it is the group last put here. | None |
| Background | What is shown behind the models: **Environment**, as it lights them, or **Color**. | Color |
| Color | The background color, shown exactly as picked whatever the render profile does to the light, with an opacity: below full, a rendered image keeps its alpha where the format has one (PNG, TGA, TIFF, WebP, JPEG XL, OpenEXR). Shown when Background is Color, set in under it; switched to Environment and back, it is the color last picked. | Near black, opaque |
