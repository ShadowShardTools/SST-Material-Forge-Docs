---
title: Renders and reviews
description: Command lines for rendering stills and turntables from a scene's cameras, a material on a built-in shape, contact sheets for reviews, and thumbnails, on Windows and Linux.
sidebar_position: 2
---

Each recipe renders with the editor's own renderers, as **Render Image** does, and leaves the project as it is. The options are described under [Rendering and reviews](../../reference/commands/render.md).

## A still from a camera {#a-still}

```sh
sstmf render Rocks.sstmfproj --out shot.png
sstmf render Rocks.sstmfproj --scene Studio --camera Hero --out hero.png
```

The first renders the scene the project shows, through its camera, at the camera's size; the second names both. `sstmf info Rocks.sstmfproj` lists the scenes and their cameras with their sizes and renderers.

For grading in another program, write a float file before the render profile:

```sh
sstmf render Rocks.sstmfproj --camera Hero --out hero.exr --format exr32 --raw
```

## Several cameras, or a larger size {#several-cameras}

```sh
# A Ray Traced render at 4k with more samples, whatever the camera says
sstmf render Rocks.sstmfproj --camera Hero --renderer raytraced --samples 1024 --size 3840x2160 --out hero-4k.exr
```

Every camera of a scene in one start, as a [job file](../../reference/command-line.md#job-files), `shots.json`:

```json
{
  "jobs": [
    ["render", "Rocks.sstmfproj", "--scene", "Studio", "--camera", "Hero", "--out", "shots/hero.png"],
    ["render", "Rocks.sstmfproj", "--scene", "Studio", "--camera", "Close", "--out", "shots/close.png"],
    ["render", "Rocks.sstmfproj", "--scene", "Studio", "--camera", "Top", "--out", "shots/top.png"]
  ]
}
```

```sh
sstmf jobs shots.json --stop-on-error
```

A look rendered with each value of an input, each file named for its value (`hero_Wetness-0.5.png`):

```sh
sstmf render Rocks.sstmfproj --camera Hero --vary Wetness=0..1:0.5 --out shots/hero.png
```

## A turntable {#a-turntable}

```sh
sstmf render Rocks.sstmfproj --camera Hero --turntable 120 --size 1280x720 --out turn/rock_####.png
```

The scene's models turn once about their middle in 120 frames — `rock_0000.png` to `rock_0119.png` — with the camera, the lights and the environment still. Join the frames into a video with any video tool.

## A material on a built-in shape {#on-a-shape}

For a quick look at a material with no scene set up, `--shape` renders it on a built-in shape — `sphere`, `cube`, `cylinder`, `plane` or `torus-knot` — in the built-in studio look, the camera framing the shape:

```sh
sstmf render Rocks.sstmfproj --shape sphere --material Granite --out granite.png
sstmf render Rocks.sstmfproj --shape cube --material Granite --yaw 45 --pitch 35 --out granite-cube.png
```

The look is the same in every project, so previews from several projects can be laid side by side. `thumbnails` and `contact-sheet` take `--shape` too. See [On a built-in shape](../../reference/commands/render.md#on-a-built-in-shape).

## A contact sheet for a review {#a-contact-sheet}

```sh
sstmf contact-sheet Rocks.sstmfproj --out review.png
sstmf contact-sheet Rocks.sstmfproj --scene Review --size 384 --columns 6 --out review.jpg
```

Every material on the scene's models, in one grid, each named under its picture. `--material` (repeatable) puts only some on the sheet, and `--plain` leaves the names off.

![A contact sheet: each material of the example project pictured on the scene's model, its name under it](/img/guide/command-line/contact-sheet.png)

A sheet takes `--set`, so a review can see every material with one input changed: `--set Wetness=0.8`.

## Thumbnails for a library or a web page {#thumbnails}

```sh
sstmf thumbnails Rocks.sstmfproj --size 256 --out previews
```

One square PNG for each material, named after it. For a page that lists them, read the files written from `--json`:

```powershell
# PowerShell
$result = sstmf thumbnails Rocks.sstmfproj --size 256 --out previews --json |
    ForEach-Object { $_ | ConvertFrom-Json } | Where-Object type -eq 'result'
$result.data.thumbnails
```

```bash
# bash
sstmf thumbnails Rocks.sstmfproj --size 256 --out previews --json | grep '"type":"result"'
```
