---
title: Rendering and reviews
description: The render, thumbnails, docs and contact-sheet commands — a scene's camera to an image or a turntable, square previews of each material, a page for each material, and one named grid image for reviews.
sidebar_position: 4
---

These commands picture a project with the editor's own renderers on your GPU. They read the project and leave it as it is: a material put on the scene's models for a picture is taken off again. Each also takes `--set` for one run's input values, and the [options every command takes](../command-line.md#common-options).

## render {#render}

```text
sstmf render <project> --out <file> [--scene <name>] [--camera <name>] [--renderer raster|raytraced]
             [--profile <name>] [--size <WxH>[,…]] [--samples <count>] [--format <format>] [--raw] [--colorspace <space>]
             [--turntable <frames>] [--quality <percent>] [--set <input=value>]… [--seed <n>] [--allow-wgsl]
             [options]
sstmf render <project> --out <file> --shape <shape> [--material <name>] [--yaw <degrees>] [--pitch <degrees>]
             [--scene <name>] [render options]
```

Renders a scene's camera to an image, as **Render Image** does: Raster or Ray Traced as the camera says, through its render profile. With `--shape`, it renders one material on a built-in shape instead (see [On a built-in shape](#on-a-built-in-shape)).

| Option | | Left out |
| --- | --- | --- |
| `--out <file>` | The image file to write. *Required.* Its extension says the format: `.png`, `.exr`, `.tif`, `.jpg`, `.webp`, `.jxl`, `.tga`, `.hdr` (TIFF is `.tif`, not `.tiff`). | |
| `--scene <name>` | The scene, by name. | The scene the project shows |
| `--camera <name>` | The camera, by name. | The scene's camera |
| `--renderer <renderer>` | `raster` or `raytraced`, in place of the camera's own. | The camera's |
| `--profile <name>` | A render profile to use instead of the camera's own. | The camera's |
| `--size <WxH>` | The image's size, 16 to 8192 a side: `3840x2160`, or `2048` for a square. Several with commas between (`1920x1080,3840x2160`) render each in turn, the size added to the file's name: `shot_1920x1080.png`. | The camera's own |
| `--samples <count>` | Samples a pixel, 1 to 65536, for a Ray Traced render. | The camera's render samples |
| `--format <format>` | The format, where the extension has more than one: `png16`, `tiff16`, `exr32`, `jxl8-lossy`. It must match the extension. | The extension's first: PNG 8-bit, OpenEXR half float, TIFF 8-bit, JPEG XL 8-bit lossless |
| `--raw` | In a float format (`exr16`, `exr32`, `hdr`), the light as rendered, before the render profile, for grading elsewhere. | The picture as the profile shows it |
| `--colorspace <space>` | The space the picture is written in: `srgb`, `linear`, `acescg`, `aces2065-1` or `display-p3` (see [Color spaces](./export.md#color-spaces)). | sRGB; linear in a float format |
| `--shape <shape>` | Render on a built-in shape — `sphere`, `cube`, `cylinder`, `plane` or `torus-knot` — instead of the scene (below). | The scene |
| `--material <name>` | With `--shape`: the material on it, by name, Explorer path or id. | The project's one material |
| `--yaw <degrees>`, `--pitch <degrees>` | With `--shape`: how far round the shape the camera stands, and how far above it, −89 to 89. | 30 and 20 |
| `--turntable <frames>` | Render the scene's models turning once about their middle, in 2 to 3600 frames; the lights, the environment and the camera stay still. | One still |
| `--quality <percent>` | JPEG, WebP and lossy JPEG XL quality, 1 to 100. | 92 |
| `--set <input=value>` | A material input's value for this run only. Repeatable. | |
| `--seed <n>` | The material's Seed for this run only, 0 to 1000: every node's Seed that is not exposed follows it. | |
| `--allow-wgsl` | Draw the render profile's [render effects written in WGSL](../shader-language/render-effects.md#allow-wgsl) that were not allowed in the editor on this computer. Only for a project you trust: one too slow can stop the graphics card. | Left out, and said |
| `--vary`, `--table` | Render once for each value or row (see [Runs driven from data](../studio-pipeline.md#runs-driven-from-data)); each file gets the values as a suffix. | |

A PNG is 8 bits as the screen shows it. A 16-bit or float format keeps the picture at full precision. `--colorspace` writes it in another space, raw light too: `--raw --colorspace acescg --out shot.exr` for an ACES grade.

### On a built-in shape {#on-a-built-in-shape}

`--shape` is a quick look at a material with no scene set up: the material on one of the built-in shapes, the camera framing the whole shape whatever the picture's size.

- **The look** is the built-in studio look — a new scene's environment and light, Raster, the default render profile at its default exposure — the same in every project, so previews made from different projects compare. `--scene` lends a scene's environment and lights instead: those its camera is lit by. `--renderer`, `--profile` and `--samples` work as they do on a scene.
- **The camera** orbits the shape's middle: `--yaw` degrees round it (0 looks at its front), `--pitch` degrees above (negative looks up from below). `--camera` is refused beside `--shape`.
- **The picture** is 1024 pixels square unless `--size` says otherwise; several sizes, a turntable, `--raw` and `--colorspace` all work.
- The project is not changed: the scene is made for the run and let go after it.

```sh
sstmf render Rocks.sstmfproj --shape sphere --material Granite --out granite.png
sstmf render Rocks.sstmfproj --shape cube --material Granite --yaw 45 --pitch 35 --size 2048 --out granite-cube.png
sstmf render Rocks.sstmfproj --shape torus-knot --material Granite --scene Courtyard --out granite-court.png
```

`thumbnails` and `contact-sheet` take `--shape`, `--yaw` and `--pitch` too, picturing each material on the shape.

**Turntable frames** are named from `--out`: a run of `#` in its name is the frame's number, padded to as many digits (`turn/rock_####.png` writes `rock_0000.png`, `rock_0001.png`…); a name without one gets `_` and the number added before the extension, at least four digits. Frames are numbered from 0.

**Output.** `<file> written (<width>x<height>, <format>)`; for a turntable, the number of frames and each file. A warning says where an option does nothing: `--raw` on a format that is not float, `--samples` on a Raster render; and where a linear `--colorspace` goes into an 8-bit file, which bands.

**Examples.**

```sh
sstmf render Rocks.sstmfproj --out shot.png
sstmf render Rocks.sstmfproj --scene Studio --camera Close --size 3840x2160 --samples 512 --out close.exr
sstmf render Rocks.sstmfproj --out shot.exr --raw
sstmf render Rocks.sstmfproj --out shot.exr --raw --colorspace acescg
sstmf render Rocks.sstmfproj --out shot.tif --format tiff16
sstmf render Rocks.sstmfproj --size 1920x1080,3840x2160 --out shot.png
sstmf render Rocks.sstmfproj --turntable 120 --size 1280x720 --out turn/rock_####.png
```

A scene or camera name with spaces goes in quotes: `--scene "Court yard"`. A name the project does not have ends the run with exit code 2, listing the names it has where there are a few.

## thumbnails {#thumbnails}

```text
sstmf thumbnails <project> [--material <name>]… [--scene <name>] [--camera <name>] [--size <pixels>[,…]]
                 [--out <folder>] [--set <input=value>]… [--seed <n>] [options]
```

A square picture of each material, on a scene's models, seen by its camera: every model of the scene is dressed in the material for its picture only.

| Option | | Left out |
| --- | --- | --- |
| `--material <name>` | A material, by name, Explorer path or id. Repeatable. | Every material |
| `--scene <name>` | The scene they are pictured in. | The scene the project shows |
| `--camera <name>` | The camera. | The scene's camera |
| `--shape <shape>`, `--yaw`, `--pitch` | Picture each material on a built-in shape instead of the scene's models, as `render` does (see [On a built-in shape](#on-a-built-in-shape)). | The scene's models |
| `--size <pixels>` | The pictures' size, 64 to 2048. Several with commas between (`128,512`) picture each in turn, the size added to each file's name: `Granite_128.png`. | 512 |
| `--out <folder>` | The folder to write them into, one PNG each, named after the material — after its Explorer path where two share a name. | The working folder |
| `--set`, `--seed`, `--vary`, `--table` | As on `render`; with `--vary` or `--table` each run's pictures go in a folder of its own inside `--out`. | |
| `--allow-wgsl` | Draw render effects written in WGSL that were not allowed, as on `render`. | Left out, and said |

**Output.** How many thumbnails were written and where, then each file.

**Examples.**

```sh
sstmf thumbnails Rocks.sstmfproj --out previews
sstmf thumbnails Rocks.sstmfproj --material Granite --size 1024
sstmf thumbnails Rocks.sstmfproj --size 128,512 --out previews
sstmf thumbnails Rocks.sstmfproj --shape sphere --out previews
sstmf thumbnails Rocks.sstmfproj --scene "Shader ball" --size 256 --out library/previews
```

## docs {#docs}

```text
sstmf docs <project> --out <folder> [--material <name>]… [--html] [--no-pictures] [--scene <name>] [--camera <name>]
           [--size <pixels>] [--shape <shape>] [--set <input=value>]… [--seed <n>] [options]
```

A page for each material, for a studio's wiki or a library's catalogue, written as Markdown — and with `--html` as a stand-alone HTML page beside it, styled and needing nothing else. Each page has:

- the material's picture, made as `thumbnails` makes one, into an `images` folder: on the scene's models, on a sphere where the scene has no model, or on `--shape`;
- the comments in its graph, as notes;
- a table of its inputs: each one's type, default (as `--set` takes it), range, choices and group;
- a table of its maps: each with its kind (color or data), the part of a written file's name that says which map it is, and whether anything is wired to it;
- its presets.

`index.md` (and `index.html`) lists every material, linking its page, with its counts of inputs and maps.

| Option | | Left out |
| --- | --- | --- |
| `--out <folder>` | The folder to write the pages into. Needed. | |
| `--material <name>` | A material, by name, Explorer path or id. Repeatable. | Every material |
| `--html` | Write each page as HTML too, with an `index.html`. | Markdown only |
| `--no-pictures` | Leave the pictures out: nothing is evaluated, so it is quick. | A picture of each |
| `--scene`, `--camera`, `--shape`, `--yaw`, `--pitch` | What the pictures are made on, as on `thumbnails`. | The scene the project shows |
| `--size <pixels>` | The pictures' size, 64 to 1024. | 256 |
| `--set <input=value>` | An input's value for the pictures, as on `render`. | |
| `--seed <n>` | The material's Seed for the pictures, as on `render`. | |
| `--allow-wgsl` | Draw render effects written in WGSL that were not allowed, as on `render`. | Left out, and said |

**Output.** How many pages were written and where, then the index and each page. With `--json` the `result` gives each material's page, HTML page and picture.

**Examples.**

```sh
sstmf docs Rocks.sstmfproj --out pages
sstmf docs Rocks.sstmfproj --out pages --html --shape sphere
sstmf docs Rocks.sstmfproj --out pages --no-pictures
```

## contact-sheet {#contact-sheet}

```text
sstmf contact-sheet <project> --out <file> [--material <name>]… [--scene <name>] [--camera <name>]
                    [--shape <shape>] [--yaw <degrees>] [--pitch <degrees>]
                    [--size <pixels>] [--columns <count>] [--plain] [--format <format>]
                    [--quality <percent>] [--set <input=value>]… [--seed <n>] [options]
```

Every material, or those named, pictured on a scene's models in one grid image, each named under its picture: a page for a review. The scene's lights, environment and camera are used as they are.

| Option | | Left out |
| --- | --- | --- |
| `--out <file>` | The image to write: `.png`, `.jpg`, `.webp`, `.jxl`, `.tga` or `.tif`. *Required.* | |
| `--material <name>` | A material, by name, Explorer path or id. Repeatable. | Every material |
| `--scene <name>`, `--camera <name>` | Where they are pictured. | The shown scene, its camera |
| `--shape <shape>`, `--yaw`, `--pitch` | Picture each on a built-in shape instead, as `render` does (see [On a built-in shape](#on-a-built-in-shape)). | The scene's models |
| `--size <pixels>` | Each picture's size, 64 to 1024. | 256 |
| `--columns <count>` | Pictures across. | As near a square as they make |
| `--plain` | No names under the pictures. | Named |
| `--format <format>` | The format, where the extension has more than one. | The extension's first |
| `--quality <percent>` | JPEG, WebP and lossy JPEG XL quality, 1 to 100. | 92 |
| `--set <input=value>` | A material input's value for this run only. Repeatable. | |
| `--seed <n>` | The material's Seed for this run only, 0 to 1000: every node's Seed that is not exposed follows it. | |
| `--allow-wgsl` | Draw render effects written in WGSL that were not allowed, as on `render`. | Left out, and said |

The sheet is at most 16384 pixels a side; a larger one is refused before anything is rendered, saying to give a smaller `--size` or other `--columns`.

**Examples.**

```sh
sstmf contact-sheet Rocks.sstmfproj --out review.png
sstmf contact-sheet Rocks.sstmfproj --scene "Review" --size 384 --columns 6 --out review.jpg
sstmf contact-sheet Rocks.sstmfproj --shape sphere --out review.png
```

![A contact sheet written by the contact-sheet command: each material of the project on the scene's model, named under its picture](/img/guide/command-line/contact-sheet.png)

*A contact sheet as the command writes it, from the example project.*
