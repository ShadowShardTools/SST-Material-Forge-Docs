---
title: Imported file
description: The Properties of an imported image, environment map, vector image, font, color LUT or IES profile.
sidebar_position: 7
---

Click an imported file in the Explorer's Resources — a texture, an environment map, a vector image, a font, a color LUT or an IES profile — and Properties says what the file is and where it came from, and links it to its file on disk or reads it again. The head names the file and its kind. An imported model has its import settings instead (see [Model import](./model-import.md)). Importing files and linking them is explained in [Images and resources](../../how-to/images-and-resources.md).

## File {#facts}

What the file is, as its kind reads it. Every row only shows a value; a vector image has no such rows, and the section is not shown for it.

| Row | Of | What it shows |
| --- | --- | --- |
| Size | A texture | The image's width and height in pixels, or *Not known yet* while it is read. |
| Precision | A texture | *High (more than 8 bits)* for an image of 16 bits or floating point, else *8 bits*. |
| Color | A texture | Whether its values are *sRGB* color or *Linear light*. |
| Format | An environment map | *HDR*, *EXR*, or *Image* for an ordinary picture. |
| Family | A font | The font's family name. |
| Size | A color LUT | The table's size along each of its three sides. |
| Light | An IES profile | The light the profile gives, in lumens, and its brightest, in candela. |

## Source file {#source}

Where the file came from, and its link to the disk. Each change is a step of undo; a linked file read again by itself is none. See [Linked files](../../how-to/images-and-resources.md#linked-files).

| Row | What it does |
| --- | --- |
| Imported From | Where the file was imported from: its path on disk in the desktop app, else its name, or *Not known* — a browser is never told a file's place, and a package or the asset library does not carry it. |
| File | **Reload from file** reads the file again from where it came from — *Reading…* meanwhile; where that is not known, or outside the desktop app, it is **Reload from file…** and reads a file you pick. Where the file has moved, a line says *The file is no longer where it was: pick it again.* and a picker opens. **Relink…** picks another file to take this one's place: the same file moved, or a new one. **Show in folder** shows the file in your system's file browser, in the desktop app when its place is known. |

While a linked file is missing, a notice says where it was looked for: the file shows as it was last read until it is back, and **Relink…** picks it where it is now. Under the buttons, a line says when a reload found the file unchanged, or why it could not be read. Linking a file, or keeping it in the project again, is done from its right-click menu in the Explorer (**Link to file**, **Keep file in project**), in the desktop app.
