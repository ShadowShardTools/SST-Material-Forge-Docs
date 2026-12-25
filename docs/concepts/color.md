---
title: Color
description: How colors are held in a graph, which channels are color and which are data, HDR images, and how the 3D View turns light into the picture you see.
sidebar_position: 7
---

Color passes through several hands on its way from a graph to a screen or a file. This page follows it: how a graph holds a color, which maps are colors at all, what happens to HDR images, and what the 3D View and the exports do with it.

## Colors in a graph {#colors-in-a-graph}

A graph holds a color as an ordinary image stores it: **sRGB**, the encoding of a photo, a PNG you painted and every color picker. The hex, RGB and HSL fields of the color picker, a Constant's color, a gradient's stops and an imported 8-bit or 16-bit image are all these values, so a color you type is the color you see. Blends and adjustments work on the values as they are.

**Linear** values stand for the light itself: twice the value is twice the light. The 3D View lights a surface in linear light, and float files (EXR, Radiance HDR, float TIFF and JPEG XL) store linear light. The **Colorspace Conversion** node (Adjustments) turns a color from one to the other — or to HSV — when you want to work in light on purpose, for example to add two lights together (see [Color and tone](./node-families/color-and-tone.md)).

## Color data and non-color data {#color-and-non-color-data}

Most maps are not colors at all but numbers in the shape of an image: how rough a surface is, how high, which way it faces. They must never be converted, or a roughness of 0.5 would no longer be 0.5.

| Color channels | Data channels |
| --- | --- |
| Base Color, Emission, and OpenPBR's Specular Color, Coat Color, Fuzz Color, Transmission Color, Transmission Scatter and Subsurface Color | Everything else — Normal, Metallic, Roughness, Height, Ambient Occlusion, Opacity, the weights, IORs, radii and tangents — and every output of your own |

The 3D View decodes the color channels from sRGB into linear light before it shades them, and reads the data channels exactly. **Emission** is held as Base Color is; values above 1 make it brighter than white, and **Emission Luminance** multiplies it (see [Building a material](../get-started/first-material.md)).

## Images coming in {#images-coming-in}

An 8-bit or 16-bit image — PNG, JPEG, TIFF and the rest — is used exactly as stored, whether it holds a photo or a roughness map. A float image (EXR, HDR, 32-bit float TIFF) holds linear light, as does a JPEG XL file that says so, so the image's own **Color Space**, one of its import settings in its Properties, decides what happens to it — wherever it is read:

| Color Space | Use it for |
| --- | --- |
| **Auto** (the default) | As the file says: a float image is converted from linear light to sRGB, the values the graph works in, so a photo or a color map looks as it should; any other image is used as stored |
| **sRGB** | Normal, roughness, height and every other float map of numbers: the image is used exactly as stored |
| **Linear** | An 8-bit or 16-bit image that holds linear light, such as a mask saved without a profile: converted to sRGB |

An image of Texture Type **Normal map** or **Grayscale** is data and always used as stored. See [Images](../how-to/images-and-resources.md#images) for the formats read and [Import settings](../how-to/images-and-resources.md#import-settings) for the rest.

## HDR values {#hdr-values}

Values can go past 1 and below 0 in a graph: a light brighter than white, a height pushed past its range. In 16-bit float, the default precision, anything between about −65504 and 65504 survives from node to node; 32-bit float keeps more. Thumbnails, the Node View and 8-bit files show only 0 to 1, so such a value looks white or black there while staying exact for the nodes that read it. A material or node held in **8-bit** clips its values to 0–1 (see [Resolution and GPU memory](./resolution-and-gpu-memory.md) and [Ports and values](./ports-and-values.md#values-and-range)).

An EXR or HDR file is imported as a texture, at full precision, like any image; set its **Texture Type** to **Environment** to make it an **environment map**, the light of a scene, kept as it is (see [Texture Type](../how-to/images-and-resources.md#texture-type)).

## Light in the 3D View {#light-in-the-3d-view}

The 3D View renders light as it is, in physical units: an environment's intensity in EV or lux, lights in their own units, emission by its luminance (see [Environments](./scenes/environments-and-fog.md#environments) and [Lights](./scenes/lights.md)). That light is far brighter than a screen can show, so the camera's **render profile** turns it into the picture:

1. **Exposure** — set by hand as an **EV100**, or metered from the picture as a camera does, with **Compensation** in stops.
2. **White balance**, **contrast**, **saturation**, **hue** and **lift, gamma and gain** grade it. The view renders in 6500 K white; a **Temperature** below that makes the picture cooler, above it warmer.
3. **Tone mapping** brings it into the screen's range: AgX, ACES Filmic, Neutral, Reinhard, **Luma preserving** — which keeps each color's brightness and hue, and uses an HDR display's headroom for highlights — or None, which clips at white and is for checking values.
4. A **color LUT**, if the profile has one, is applied last, after tone mapping.

Raster and Ray Traced go through the same steps. A render profile is the view's alone: baked and exported maps never pass through it. See [Render profiles](./scenes/render-profiles.md).

## Color LUTs {#color-luts}

A color LUT is a color table from a grading tool, a `.cube` file holding a 3D table, a 1D one (a curve for each channel), or a 1D one before a 3D one, as some grading tools write them. A 1D table is made into a 3D one as the file is read — up to 65 cells a side, so a curve is kept as finely as that. Import it into a package's Resources with **Import files…**; one cut short is refused with the reason. Then drop it on a render profile's **LUT** field, or pick it from the project or your asset library, and set its **Amount**. A LUT grades the 3D View's picture and Render Image; it never changes a material's maps.

## Display and HDR output {#display-and-hdr-output}

**Settings → Display → HDR output** shows the 3D View in HDR where the display, the system and the browser allow it: with the **Luma preserving** tone mapper or **None**, highlights shine brighter than white, up to the display's **Peak brightness**. The other tone mappers look as they do on any display. It changes only what this machine's screen shows — never a render or an export (see [Display](../reference/settings/display.md)).

## Color in exported files {#color-in-exported-files}

| Written as | Color channels | Data channels |
| --- | --- | --- |
| PNG, TGA, TIFF, JPEG, WebP, JPEG XL (8 and 16-bit) | sRGB | Exactly as computed |
| OpenEXR, Radiance HDR, JPEG XL (32-bit) | Linear light | Exactly as computed |
| DDS, KTX2 | sRGB in BC7, BC1 and BC3; linear light in BC6H | Exactly as computed |

**Color space**, in the Bake dialog and in Render Image, writes color in another space: **sRGB**, **Linear Rec. 709**, **ACEScg** and **ACES2065-1** (the ACES spaces, in linear light) or **Display P3** (wide-gamut screens, with the sRGB curve). On export only the color channels are converted; data channels stay as computed. A linear space wants a 16-bit or float file: in 8 bits its dark tones band. The command line's `--colorspace` does the same (see [Color spaces](../reference/commands/export.md#color-spaces)).

**Render Image** to a float file asks what it holds: **As shown, through the render profile**, or **Raw, before the render profile**, the light as rendered, for grading elsewhere. A studio's preset file can name a file's color space where the channel's own is not wanted (see [Preset files](../reference/studio-pipeline.md#preset-files)). Normal maps are data, never converted; which way their green points is a choice of their own (see [Exporting for an engine](../how-to/export-for-an-engine.md#normal-maps)).
