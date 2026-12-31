---
title: Imported file
description: The Properties of an imported image, vector image, font, color LUT or IES profile.
sidebar_position: 7
---

Click an imported file in the Explorer's Resources — an image, a vector image, a font, a color LUT or an IES profile — and Properties says what the file is and where it came from, and links it to its file on disk or reads it again. An image, a vector image, an IES profile and a font also have import settings: an image's say what it is for — a texture, a normal map, a grayscale map, an environment map or a light cookie — and how its file is read; a vector image's what frames it; an IES profile's how a light takes it; a font's which face of its family it is. The head names the file and its kind — for an image, its type. An imported model has its import settings instead (see [Model import](./model-import.md)). Importing files and linking them is explained in [Images and resources](../../how-to/images-and-resources.md).

An image, a vector image, an IES profile and a font have two tabs under the head: **Import**, its import settings, and **About**, what the file is ([File](#facts)), what uses it ([Used by](#users)) and, for a linked file, where it is read from ([Source file](#source)). Each Properties panel keeps the tab last chosen, so the next file shown there opens on it. A color LUT has no import settings, and its Properties show About's sections alone.

At the foot, under either tab, a preview shows the file as its import settings read it: an image as the graph takes it, its clear parts over a checkerboard and a smaller **Max Size** shown at that size; an environment map as the whole panorama that lights a scene, its **Mapping** and **Clamp Brightest** applied; a vector image as it is framed; a font's letters and a line of text; a color LUT's look — every hue and shade as it is above, and through the LUT below; and an IES profile's light thrown on a wall behind it, turned by its **Turn** and tilted by its **Tilt**. A change shows there as you make it, before you press **Apply** — a vector image set to **What is drawn** is measured for it — and **Revert** shows the settings applied again; while the next picture is read, the last one stays. *Reading the file…* shows while it is made, *Nothing to show* where the file could not be read. Drag the preview's top border up or down to make it taller or shorter (or focus it and press Up or Down; a double-click puts it back); each Properties panel keeps its height for the next file. A bar along the preview's top says an image's size in pixels; an image's or a vector image's has the Node View's **R**, **G**, **B** and **A** buttons at its right: a click shows or hides a channel, Alt-click shows one alone, in gray.

Import settings — an image's sections from **Texture** to **Cookie**, a vector image's **Vector image**, an IES profile's **IES profile** — wait for **Revert** and **Apply** beside the tabs, as a model's do: change as many as you like, and nothing is read again until you press **Apply**, which reads the image again with them wherever it is shown, in one step of undo. **Revert** puts back the settings last applied, and so does picking something else. A setting changed from its default has a reset beside it. The file itself is never changed, and the settings are saved with it. A file starts with the settings the **Import** page of Settings gives its kind (see [Import](../settings/import.md)). See [Images and resources](../../how-to/images-and-resources.md#import-settings).

### Several files at once {#several}

Pick several images, vector images or IES profiles together in the Explorer — <kbd>Ctrl</kbd>-click, <kbd>Shift</kbd>-click — and Properties edits their import settings at once. The head says how many, *4 images*, and the sections are one file's, showing the values of the file clicked last. A row the files differ in says **Mixed** after its name: its control shows the last file's value, and each file keeps its own unless you change it. **Apply** sets what you changed on every file picked, each keeping its own of the rest — a vector image's **What is drawn** measured for each — in one step of undo; **Revert** drops the changes. The preview shows every file picked side by side, each named under it and the one clicked last first — each as its own settings read it, with what you changed over them, so a change shows on all of them before you press **Apply**; the strip scrolls across where they do not fit, and the **R**, **G**, **B** and **A** buttons show or hide a channel in all of them. Up to 12 are shown, and the bar says how many were picked: *12 of 30 files*. **About** lists the files picked ([Picked files](#picked)). Only files of the kind clicked last are edited: anything else picked with them is left out, and a model's Properties stay one model at a time.

## Texture {#texture}

What an imported image is for, and how its values are taken. Every image comes in as a **Texture** of its file's own color space, at any size a node asks.

| Row | What it does |
| --- | --- |
| Texture Type | **Texture**, an image the graph samples; **Normal map**, a normal map in OpenGL convention (green up), read as data, never as color; **Grayscale**, one channel read as gray and held alone, a quarter of the memory — a mask, a roughness or a height map — read as data too; **Environment**, an environment map, listed where a scene or a camera chooses what lights it; **Cookie**, listed by a light's **Cookie**. A Constant of type Texture takes an image of any type, and a scene lit by it or a light shaped by it keeps it when its type changes. |
| Layer | Of a layered EXR — one holding several images, each a set of its channels, such as a render's passes or a material's maps: the image read. **Main image** is the file's own red, green, blue and alpha; each layer is listed by its name. A file of layers only is read as its first until one is chosen. An environment map or a cookie is read so too. The row shows only for a file with more than one. |
| Channel | Of a **Grayscale** image: the channel it is held as — **Red**, **Green**, **Blue**, **Alpha**, or **Luminance**, the brightness of its color. |
| Renormalize | Of a **Normal map**: every normal made one long again after the map is resized. Averaging texels shortens normals, which flattens the lighting of a map read smaller than its file. Off at first. |
| Color Space | **Auto**, as the file says — EXR, HDR, float TIFF and a JPEG XL that says so hold linear light, the rest sRGB; **sRGB**, its values used as they are stored — a color, or a float map of numbers such as a normal, roughness or height map; **Linear**, its values are linear light, which the graph converts to sRGB. A linear PNG — a mask saved without a profile — is read right everywhere once set. A normal or grayscale map is data and takes its values as they are, so the row is off for them. |
| Max Size | **Its own**, read at the size a node asks up to the image's own; or **256 px** to **8192 px**, never read larger than that a side, whatever a node asks — a large photo used small stops costing memory and time. |

## Channels {#channels}

Where each channel of the image is read from, before anything else is done with it but **Alpha Is Premultiplied**: **Red**, **Green**, **Blue** and **Alpha** each take one of the file's channels, one minus one of them (**1 − Red**…, inverted), **0** or **1**. The graph's normals are OpenGL's (green up), so a DirectX normal map is read with **Green** set to **1 − Green**. A packed map — roughness in green, metalness in blue — can be swizzled the same way, or a mask inverted once rather than in every material.

| Row | What it does |
| --- | --- |
| Red, Green, Blue, Alpha | Where that channel comes from. Each starts as itself. |

## Alpha {#alpha}

Where the image's alpha comes from, whether its color is premultiplied, and the color under its clear pixels.

| Row | What it does |
| --- | --- |
| Alpha | **From the file**, its own (opaque where it has none); **From gray**, the brightness of its color, black clear and white opaque; **None**, opaque everywhere. Taken after **Channels**. |
| Alpha Is Premultiplied | The file's color is already multiplied by its alpha, as renders and composites often save it — an EXR most of all: divided back out as the file is read, first of all, so the image's edges show no dark fringe. Off at first, for every kind of file: set it on an image that needs it. |
| Fill Under Clear Pixels | The color under fully clear pixels spread out from the edges of what is drawn, so a cut-out shrunk or filtered shows no dark or light fringe where its clear pixels held black or white. Alpha stays as it is, and so does every pixel with any. |

## Environment {#environment}

Shown for an image of Texture Type **Environment**.

| Row | What it does |
| --- | --- |
| Mapping | How the map is laid out. **Latitude-longitude**: a panorama twice as wide as it is high. **Six faces**: the six square faces of a cube seen from inside, in a cross (4 × 3 or 3 × 4) or a strip in the order +X, −X, +Y, −Y, +Z, −Z (6 × 1 or 1 × 6); the front face, +Z, comes to the middle. **Mirrored ball**: a photograph of a mirrored ball filling a square, taken from far off; what was behind the camera comes to the middle. **Auto** tells by the map's proportions (six faces for a cross or a strip, a mirrored ball for a square, a panorama otherwise) and says what it chose. Each is made a panorama when the map is read. |
| Clamp Brightest | The brightest values held under a ceiling, their hue kept: the sun of an HDR held back, so the ray-traced view and the light probes are free of fireflies. |
| Ceiling | The brightest kept, in stops over white: **4** is sixteen times white. |

## Cookie {#cookie}

Shown for an image of Texture Type **Cookie**. A light reads it as large as the image is, up to 2048 × 2048, or its **Max Size** where that is smaller, and within the room the scene it lights gives its cookies (its [Cookie atlas](./scene.md#cookie-atlas)).

| Row | What it does |
| --- | --- |
| Edges | **Clamp to black**, no light past the cookie's edge — a spot light's gobo; **Repeat**, the cookie tiled past its edge — a directional light's clouds or leaves. |
| Channel | **Color**, its color tinting the light; or **Red**, **Green**, **Blue**, **Alpha** or **Luminance**, that one channel as gray. |

## Vector image {#vector}

What frames an imported vector image, the room kept about that, and its colors.

| Row | What it does |
| --- | --- |
| Bounds | **Its page**, the page it was drawn on (its viewBox), as the file says; **What is drawn**, the drawing's own extent on that page, so one exported with a large empty page is placed by what is drawn. What is drawn is measured once, as it is applied; where nothing is drawn, a notice says so and it stays framed by its page. The SVG node's Scale, tint and the rest stay on the node. |
| Drawn Area | Shown once **What is drawn** is applied: what was measured, in the drawing's own units — left, top, width and height. |
| Padding | Room kept about the frame on every side, in percent of its longer side, 0 to 100: a drawing framed by what is drawn keeps a margin, and a blurred or grown edge is not cut. 0 at first. |
| Colors | **As drawn**, its own colors; **One color (mask)**, white wherever it draws, its edges and see-through parts kept — a mask the graph tints, whatever colors it was drawn in. |

## IES profile {#ies}

How a light shaped by an imported IES profile takes it.

| Row | What it does |
| --- | --- |
| Brightness | **Light’s intensity**, the profile giving the light its shape only, its **Intensity** saying how bright it is; **From the file**, the light giving the fixture's own light as the file measured it — its brightest in candela — whatever its **Intensity** says. |
| Multiplier | Shown under **From the file**: what the file's light is multiplied by — the number of lamps in the fixture, or a lamp's output over the one it was measured with. 1 at first, 0 or more. |
| Turn | How far the profile is turned about the light's way, in degrees from −180 to 180: for a fixture measured facing another way. |
| Tilt | How far the profile is tilted off the light's way, toward the light's right, in degrees from −180 to 180: for a fixture measured tilted, or one whose light leaves at an angle. Turned first, then tilted. |

## Font {#font}

Which face of its family an imported font is. A font comes in under the family its file names itself, so the regular, bold and italic files of one family are faces of that family; a file that names none, or a WOFF2, which is not read here, comes in under its file's name. A Text node names the family: text set **Bold** takes the family's face of 600 or heavier, text set **Italic** its italic face, and where the family has no such face, one is made from another.

| Row | What it does |
| --- | --- |
| Weight | **From the file**, the weight it says it is — a variable font every weight it spans; or **Thin (100)** to **Black (900)**, for a file that says wrong or nothing. |
| Style | **From the file**, upright or italic as it says; **Upright**; or **Italic**. |

## File {#facts}

On the **About** tab. What the file is, as its kind reads it. Every row only shows a value.

| Row | Of | What it shows |
| --- | --- | --- |
| Size | An image | The image's width and height in pixels, or *Not known yet* while it is read. |
| Precision | An image | *High (more than 8 bits)* for an image of 16 bits or floating point, else *8 bits*. |
| Color | An image | Whether the file's values are *sRGB* color or *Linear light*, as the file says. |
| Read At | An image | Where its **Max Size** holds it smaller than its own: the largest it is ever read at, *1024 × 512 at most*. |
| Layers | A layered EXR | The images it holds, its **Main image** first where it has one: *Main image, diffuse, normal*. **Layer** chooses the one read. |
| Page | A vector image | The page it was drawn on — its viewBox, or its width and height — in its own units; *Not given* where it says neither. |
| Elements | A vector image | How many shapes, text and images it draws. |
| Text | A vector image | Where it sets text: *In this computer's fonts*. A drawing reads nothing outside its file, so its text is set in the fonts installed on the computer, never the project's; turn text into outlines where it must look the same everywhere. |
| Linked Images | A vector image | Where it links to images rather than holding them: how many, *not drawn*, for the same reason. Embed them in the file to have them drawn. |
| Scripts | A vector image | Where it has scripts: *Not run*. |
| Family | A font | The family it is known by here, which a Text node's **Font** names. |
| Format | A font | *TrueType*, *OpenType*, *Font collection* (its first font read), *WOFF* or *WOFF2*. Of a WOFF2 file only its format is read, and **Details** says so. |
| Named | A font | The family and face the file names itself, *Inter Bold Italic*. |
| Weight | A font | How heavy its strokes are, from 1 to 1000, named where it is a usual one: *Bold (700)*. |
| Style | A font | *Italic* or *Upright*. |
| Glyphs | A font | How many letters, figures and signs it holds. |
| Variable | A font | Of a variable font, the axes it moves along and what each spans: *Weight 100–900, Width 75–100*. |
| Size | A color LUT | The table's size along each of its three sides; of a 1D table, how many entries each channel's curve has — *1D, 1024 entries a channel*, and the 3D table's size after it where one follows. |
| Title | A color LUT | The title the file gives itself, where it gives one. |
| Domain | A color LUT | The input values the table spans: *0 to 1* for a look made for the picture as shown, or each channel's where they differ. |
| Light | An IES profile | The light the profile gives, in lumens, and its brightest, in candela. |
| Standard | An IES profile | The edition of the IES standard the file was written to: *LM-63-2002*; *LM-63-1986* where its first line names none. |
| Type | An IES profile | Its photometric type: *C*, about the vertical axis, as almost every fixture's is; *B* or *A*, about a horizontal one. |
| Symmetry | An IES profile | Of type C: how much of the turn it was measured over, the rest taken to be the same — *The same all round*, *Four quarters alike*, *Two halves alike* or *None*. |
| Beam Angle, Field Angle | An IES profile | The full angles within which its light is at least half, and at least a tenth, of its brightest straight down; *None about the axis* where its brightest is not straight down. |
| Angles | An IES profile | How many angles it was measured at: vertical, then horizontal. |
| File Size | Any file | How large the file is, and so how much it adds to the project file when kept in it. |

## Picked files {#picked}

On the **About** tab, where several files are picked together ([Several files at once](#several)). Each file by name, the one clicked last first — the one whose values the settings show and whose picture the preview shows — and, for an image, its type and size, *Normal map, 2048 × 2048*.

## Used by {#users}

On the **About** tab, of any imported file and of an imported model. Everything in the project that uses the file, so you know what pressing **Apply**, or removing the file, changes: each material, subgraph, material profile, custom node, render effect, material shader or model that names it — a material through a Constant, a node's setting or one of its inputs — each part of a scene — a model placed, an environment, a light, a camera — named with its scene, and each render profile. A font is used wherever its family is named, as a Text node's **Font** names one. The list follows the project as it changes.

| Row | What it shows |
| --- | --- |
| Material, Subgraph, Model… | One row for each user, named by its kind: a resource's name — click it to pick it, as in the Explorer — or a scene part's, its scene after it, *Key (Studio)*. |
| Used By | *Nothing*, where nothing in the project uses the file. |
| More | Past 24 users, how many more there are. |

## Source file {#source}

On the **About** tab, for a file linked to its file on disk alone: a file kept in the project has none. Where the file is read from, and its link to the disk. Each change is a step of undo; a linked file read again by itself is none. See [Linked files](../../how-to/images-and-resources.md#linked-files).

| Row | What it does |
| --- | --- |
| Linked To | The path of the file on disk it is read from. |
| File | **Reload from file** reads the file again from where it is — *Reading…* meanwhile. Where the file has moved, a line says *The file is no longer where it was: pick it again.* and a picker opens. **Relink…** picks another file to take this one's place: the same file moved, or a new one. **Show in folder** shows the file in your system's file browser. |

While a linked file is missing, a notice says where it was looked for: the file shows as it was last read until it is back, and **Relink…** picks it where it is now. Under the buttons, a line says when a reload found the file unchanged, or why it could not be read. Linking a file, or keeping it in the project again, is done from its right-click menu in the Explorer (**Link to file**, **Keep file in project**), in the desktop app.
