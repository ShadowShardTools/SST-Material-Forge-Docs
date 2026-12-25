---
title: Import
description: The Import page's settings — the import settings each kind of file starts with as it is imported — with their defaults and choices.
sidebar_position: 6
---

The import settings each kind of file starts with as it is imported, on this machine, for every project. A file's own settings then start from these: change them in its Properties, as ever (see [Imported files](../properties/file.md) and [Model import](../properties/model-import.md)). Files already imported keep theirs, and a file read again from disk keeps its own too. An image always comes in as a **Texture**, whatever is set here.

![The Settings window on its Import page: Images, Models, Vector images and IES profiles, each with the settings its files start with](/img/guide/settings/import.png)

Each setting applies to files imported from then on. **Reset page…** at the top puts them all back to their defaults (see [Putting settings back](index.md#reset)).

| Setting | Default | Section |
| --- | --- | --- |
| [Color space](#color-space) | Auto | Images |
| [Max size](#max-size) | Its own | Images |
| [Alpha is premultiplied](#alpha-is-premultiplied) | Off | Images |
| [Fill under clear pixels](#fill-under-clear-pixels) | Off | Images |
| [Units](#units) | From the file | Models |
| [Up axis](#up-axis) | As in the file | Models |
| [Import cameras](#import-cameras) | Off | Models |
| [Import lights](#import-lights) | Off | Models |
| [Bounds](#bounds) | Its page | Vector images |
| [Padding](#padding) | 0 | Vector images |
| [Colors](#colors) | As drawn | Vector images |
| [Brightness](#brightness) | Light's intensity | IES profiles |

## Images {#images}

### Color space {#color-space}

How an image's values are taken. **Choices:** **Auto**, as its file says — EXR, HDR, float TIFF and a JPEG XL that says so hold linear light, the rest sRGB; **sRGB**, its values used as they are stored; **Linear**, its values are linear light. **Default:** Auto. A normal or grayscale map takes its values as they are whatever this says.

### Max size {#max-size}

The largest an image is ever read at, whatever a node asks. **Choices:** **Its own**, or **256 px** to **8192 px**. **Default:** Its own. Set it lower on a machine with little memory, to keep large photos from costing more than they give.

### Alpha is premultiplied {#alpha-is-premultiplied}

An image's color taken as already multiplied by its alpha, as renders and composites often save it, and divided back out as it is read. **Control:** checkbox. **Default:** off. Turn it on if most of the images you import come from such a renderer.

### Fill under clear pixels {#fill-under-clear-pixels}

The color under an image's fully clear pixels spread out from the edges of what is drawn, so a cut-out shrunk or filtered shows no fringe. **Control:** checkbox. **Default:** off.

## Models {#models}

### Units {#units}

The length one unit of a model's file is. **Choices:** **From the file**, what the file says; or **Millimetres**, **Centimetres**, **Metres**, **Inches** or **Feet**, for files that say it wrongly or not at all. **Default:** From the file.

### Up axis {#up-axis}

Which way is up in a model's file. **Choices:** **As in the file**, as it is read; **Z up**, its Z turned to Y, as many CAD and modelling tools write it. **Default:** As in the file.

### Import cameras {#import-cameras}

A model's own cameras copied into a scene it is placed in. **Control:** checkbox. **Default:** off.

### Import lights {#import-lights}

A model's own lights copied into a scene it is placed in. **Control:** checkbox. **Default:** off.

## Vector images {#vector-images}

### Bounds {#bounds}

What frames a drawing. **Choices:** **Its page**, the page it was drawn on; **What is drawn**, the drawing's own extent on its page, measured as it is imported. **Default:** Its page.

### Padding {#padding}

Room kept about a drawing's frame on every side, in percent of its longer side, from 0 to 100. **Default:** 0.

### Colors {#colors}

A drawing's colors. **Choices:** **As drawn**, its own; **One color (mask)**, white wherever it draws — a mask the graph tints. **Default:** As drawn.

## IES profiles {#ies-profiles}

### Brightness {#brightness}

Where a light shaped by a profile takes its brightness. **Choices:** **Light's intensity**, the profile giving the light its shape only; **From the file**, the fixture's own light, as the file measured it. **Default:** Light's intensity.
