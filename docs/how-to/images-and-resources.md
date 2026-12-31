---
title: Images and resources
description: Importing textures, environment maps, models, drawings, fonts and other files into a project, and linking them to their files on disk.
sidebar_position: 5
---

## Images {#images}

Import photos or textures by right-clicking the package, **Resources** or **Textures** in the Explorer and choosing **Import files…**, then pick them in the settings of a **Constant** set to **Texture**, or drag a texture from the Explorer onto the graph.

PNG, JPEG, WebP, AVIF, BMP, GIF and TGA are read at 8 bits. **16-bit PNG, 16-bit TIFF, 32-bit float TIFF, JPEG XL (.jxl), OpenEXR (.exr) and Radiance HDR (.hdr)** keep their full precision; an 8-bit TIFF is read at 8 bits. TIFF is read uncompressed or packed with LZW, ZIP or PackBits, in gray, RGB, RGBA or indexed color; one in CMYK, or packed another way, is refused, saying so. A JPEG XL file is read lossless or lossy, at 8 bits up to 32-bit float; of an animation, the first frame. EXR, HDR and float TIFF hold linear light, and so does a JPEG XL file that says it does, which the graph converts to sRGB; set the image's **Color Space** to **sRGB** in its [import settings](#import-settings) for normal, roughness, height and similar maps so they are used exactly as stored (see [Color](../concepts/color.md#images-coming-in)).

A file that cannot be imported is refused, with the reason — a damaged file, a format that is not read, not enough memory — and the rest of the files chosen with it are still imported.

## Texture Type: environment maps and cookies {#texture-type}

Every image comes in as a texture — an `.hdr` or `.exr` too. What else it is for is its **Texture Type**, in the **Texture** section of its Properties (click the image in the Explorer; see [Imported file](../reference/properties/file.md#texture)):

- **Texture** — an image the graph samples. Every image starts as one.
- **Normal map** — a normal map, read as data and never as color. The graph's normals are OpenGL's (green up): a DirectX map is read right with its **Green** set to **1 − Green** in **Channels** (see [Import settings](#import-settings)).
- **Grayscale** — one channel of the image, read as gray and held alone in a quarter of the memory: a mask, a roughness or a height map. Its **Channel** picks which, or the luminance.
- **Environment** — an environment map, the light of a scene from all around. Where a scene, a camera or the 3D View chooses what lights it — an environment's **Map** field — only images of this type are listed, beside the maps that ship with the editor.
- **Cookie** — a picture a light shines through. A light's **Cookie** field lists only images of this type.

So to light a scene with a panorama of your own, import it, set its **Texture Type** to **Environment** and press **Apply**, then choose it in the environment's **Map** — or drop it on the field from the Explorer. To shape a light with an image, set it to **Cookie**, apply, and choose it in the light's **Cookie**. In the Explorer, an Environment image shows the environment icon and a Cookie image the spot light's.

A **Constant** of type **Texture** takes an image of any type. Changing the type is one step of undo, applied with the rest of the image's import settings; a scene already lit by it, or a light already shaped by it, keeps it.

An environment map is kept exactly as imported, because the lighting wants the whole panorama and the extra light an `.hdr` or `.exr` carries. A map wider or taller than 8192 is shown at a smaller size, half or a third of its own, each pixel the average of those it stands for so its light is kept, and a notice says so: a 16k panorama would take a gigabyte of graphics memory and more than some cards can show at all. From the asset library, an EXR or HDR is added as an image of type Environment when you add it as an environment map, or choose it in an environment's **Map** (see [The asset library](./asset-library.md)).

## Import settings {#import-settings}

An image also has import settings, beside its Texture Type in its Properties (see [Imported file](../reference/properties/file.md)): how its file is read, wherever the image is used. They wait for **Apply**, as a model's do, and each apply is one step of undo; the file itself is never changed, and an image never set is read as it always was.

- **Color Space** — how its values are taken: as the file says, as stored (**sRGB**: a color, or a float map of numbers), or as linear light converted to sRGB.
- **Max Size** — the largest it is ever read at, whatever a node asks.
- **Channels** — where each of red, green, blue and alpha comes from: a channel of the file, one minus it, 0 or 1. A DirectX normal map, a packed map in another order and an inverted mask are each fixed here once.
- **Alpha** — from the file, from the brightness of the color, or none; and **Fill Under Clear Pixels**, the color under clear pixels spread from the edges, so a cut-out shows no fringe.
- **Environment** — for an environment map, **Mapping** says how it is laid out: a latitude-longitude panorama, six faces of a cube in a cross or a strip, or a photograph of a mirrored ball, each made a panorama when it is read (**Auto** tells by its proportions). **Clamp Brightest** holds its brightest values under a ceiling, so a bright sun lights the ray-traced view and the light probes without fireflies.
- **Cookie** — for a cookie, its **Edges** (clamped to black, or repeated) and its **Channel** (its color, or one channel as gray).

They are applied to the image's own pixels before it is brought to the size a node asks, so a clamped sun or a filled edge holds at every size.

A vector image and an IES profile have a few too, applied the same way:

- **Bounds** of a vector image — its page, or what is drawn on it, so a drawing exported with a large empty page is placed by what is drawn.
- **Brightness** of an IES profile — the light's own **Intensity** with the profile giving it its shape only, or the fixture's own light as the file measured it — and **Turn**, the profile turned about the light's way for a fixture measured facing another way.

## Importing files {#environment-maps-and-fonts}

Resources holds each kind of file in a folder of its own — **Textures**, **Models**, **Fonts**, **Vector Images**, **Color LUTs** and **IES Profiles** — and what is written in code is kept in the package's **Custom Nodes**, **Render Effects**, **Material Shaders** and **Shared Code**. **Import files…** asks for files of any kind the editor reads and imports each as what its name says it is, filed in its kind's folder: into the folder you right-clicked when that is a folder for its kind, or a folder of yours inside one, and otherwise into its kind's folder of the same package. It is offered on the package's own row, on **Materials**, **Subgraphs**, **Shader Subgraphs** and **Profiles**, on **Custom Nodes**, **Render Effects**, **Material Shaders** and **Shared Code**, on **Resources** and on each folder of Resources. A folder is listed once it holds something, so in a new package import from the package's row. A file of no kind the editor imports is left out, and a notice says so; a package is opened with **Import package…** instead. However many files you choose, and of however many kinds, the import is one step of undo. What each kind keeps:

- **Images** — PNG, JPEG, TIFF, JPEG XL, EXR, HDR and the rest above, each a texture (see [Texture Type](#texture-type)). The file is kept whole; each **Constant** of type **Texture** reads it at the size the node renders at — its material's resolution, or its own **Resolution** — up to 4096 × 4096 while you edit, up to 8192 × 8192 in a bake or export that large, and never larger than the image itself, decoded the first time it is asked for (the node shows its nearest decoded size for a moment meanwhile). A project of hundreds of images opens without decoding them, and holds only those its nodes show, each as large as shown. An export waits for every image it needs at full size before it bakes. Past 4096, a 16-bit grayscale image (a height map) is read in full floats, exactly, in a quarter to a half of the memory four floats would take; a 16-bit or 32-bit float color image is read in full floats too, exactly, where there is room, and an HDR or half-float EXR image in half floats, which hold it exactly. How much an export's images, Model Bake maps and models drawn onto their UVs may take together follows **GPU memory for node outputs** in Settings; where they would take more, some are read at 4096, or a deep color one at half precision, and the export dialog says so before anything is written.
- **Vector images** — `.svg`. Kept as the vector source it arrived as, which is what lets the SVG node redraw it at any size.
- **Fonts** — `.ttf`, `.otf`, `.woff` and `.woff2`. A font is registered under the name of the file it came from, and the **Text** node can then set type in it. It is kept with the package, so a project opens elsewhere with its fonts.
- **Color LUTs** — `.cube`, a 3D or 1D color table from a grading tool, for a render profile's **LUT**; one cut short is refused with the reason (see [Color](../concepts/color.md)).
- **IES profiles** — `.ies`, a real fixture's measured light, for a light's **IES Profile** (see [Lights](../concepts/scenes/lights.md)).
- **Custom nodes** — `.sstmfmcn`, each added to the package's **Custom Nodes** as a node; a file that does not compile is imported all the same, to be fixed in the editor (see [Writing your own nodes](../reference/shader-language.md)).
- **Render effects** — `.sstmfre`, or `.sstmfvre` for one [built from nodes](../reference/shader-language/visual-graphs.md), each added to **Render Effects**, for a render profile to draw with (see [Writing your own render effects](../reference/shader-language/render-effects.md)).
- **Material shaders** — `.sstmfsl`, each added to **Material Shaders**, for a material profile to be of (see [Writing your own material shaders](../reference/shader-language/material-shaders.md)).
- **Shared code** — `.sstmfsc`, each added to **Shared Code**, for those three to include (see [Sharing code](../reference/shader-language/sharing-code.md)).
- **Materials, subgraphs, profiles and shader subgraphs** — `.sstmfm`, `.sstmfmsg`, `.sstmfp` and `.sstmfssg`, each the file of one thing that uses nothing else, added to its folder under the file's name (see [One thing in a file of its own](../reference/files.md#one-thing)).
- **Models** — `.glb`, `.gltf`, `.obj`, `.fbx` and `.stl`: shapes to look at a material on, chosen as a model's **Shape** in its Properties, or dropped on the 3D View to add one beside the built-in ones. Only the shape is read — every part of the file together, where the file puts it and as large as it made it — and a model with no normals or texture coordinates is given them. Of its materials only the names are kept: each is a **material slot**, the polygons a material of yours can be dropped on, and parts of the model that share a material share its slot, as a game engine imports them (an unnamed one is "Material 1", "Material 2"…; up to 32 slots, the rest sharing an "Other" one). Compressed glTF — meshopt or Draco — is read too, and a file's textures, rig and animations are passed over, so a model made for a game imports as its shape and its slots. Raster and Ray Traced both draw every slot in its own material — Simple PBR, OpenPBR and Flat Color side by side; ray traced, a Simple PBR material on a model of several slots is traced as OpenPBR with the channels the two share, so it can look a little different from the same material alone. A `.gltf` must carry its data inside it; one whose buffers are separate files is refused, so save it as a `.glb`. A model can have up to 10 million triangles — a 2K terrain fits — and a large one is read without holding up the editor; a file with no shape to show is refused, and the editor says why.

All of them are saved inside the project file, so a project opens elsewhere with its images, maps, fonts and models in it — unless you link one to its file on disk instead (see [Linked files](#linked-files) below). Files can also be dragged in from outside the editor: dropped on the Explorer, each is imported as what its name says it is, filed as **Import files…** files it from the folder it lands on, in one step of undo; a model dropped on the 3D View is imported and shown there at once. A model dragged from the Explorer or the asset library onto the 3D View is shown too, in the scene in use, and **Save to Asset Library** keeps one in the library like any other file. That also means a large environment map makes for a large project file.

## Linked files {#linked-files}

In the desktop app, an imported file can be **linked** to its file on disk rather than kept in the project. The project then keeps only where the file is, and reads it from there each time it opens. While the project is open, the editor watches the file: save a repainted texture or re-export a model in the program that made it, and the change shows in the editor a moment later, with no step of undo. A linked file keeps a project file small, but a project sent to someone else without its linked files cannot show them.

To link files as you bring them in, choose **Link files…**, just under **Import files…** wherever it is offered: each file is filed as the import would file it, but linked. **Import files…**, and a file dropped on the editor, always keep the file in the project. Code is text kept in the project, so a `.sstmfmcn`, `.sstmfre`, `.sstmfsl` or `.sstmfsc` chosen with **Link files…** is imported as usual, and so is the file of a material, subgraph, profile, effect built from nodes or shader subgraph. To link a file already imported, right-click it and choose **Link to file**; **Keep file in project** puts its file back in the project. Only a file whose place on disk the editor knows can be linked: one imported in the desktop app, not one from the asset library, a package or a browser.

Pick a linked file in the Explorer to see, on the **About** tab of its Properties, its **Source file**: the file it is read from (**Linked To**) and its controls. A file kept in the project has no such section.

- **Reload from file** reads the file again from where it is.
- **Relink…** takes another file in the resource's place: the same file moved, or a new one. Everything that uses the resource keeps using it.
- **Show in folder** shows the file in your system's file browser.

Linking, keeping in the project, reloading and relinking are each one step of undo. In the Explorer, a linked file has a small link mark beside its icon.

When a linked file is not where it was, as the project opens or later, the resource is kept as it was last read and marked missing: a warning mark in the Explorer, a warning in its Properties, and one notice listing the missing files. **Find in Folder…** in that notice asks for a folder and looks in it, and in the folders inside it, for each missing file by its name; every file found is linked there and read, all in one step of undo. A file that comes back where it was is read again by itself. Files linked on another computer, by a network path such as `\\server\share\brick.png`, are read by themselves only from computers you have allowed: reading one sends your Windows sign-in to that computer, so a project someone else made opens with them held back and a notice naming the computers — **Read them** allows those and reads their files, now and whenever a project links them again. A computer you pick a file from yourself is allowed already. A drive letter mapped to a network share is read like any other drive.
