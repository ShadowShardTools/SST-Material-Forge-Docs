---
title: Images and resources
sidebar_position: 11
description: Importing textures, environment maps, drawings and fonts into a project, and linking them to their files on disk.
---

Import photos or textures by right-clicking **Resources** or **Textures** in the Explorer, then pick them in a **Texture** node's settings, or drag a texture from the Explorer onto the graph.

PNG, JPEG, WebP, AVIF, BMP, GIF and TGA are read at 8 bits. **16-bit PNG, 16-bit TIFF, 32-bit float TIFF, OpenEXR (.exr) and Radiance HDR (.hdr)** keep their full precision; an 8-bit TIFF is read at 8 bits. TIFF is read uncompressed or packed with LZW, ZIP or PackBits, in gray, RGB, RGBA or indexed color; one in CMYK, or packed another way, is refused, saying so. EXR, HDR and float TIFF hold linear light, which a Texture node converts to sRGB; set its **Color Space** to **Non-color data** for normal, roughness, height and similar maps so they are used exactly as stored.

A file that cannot be imported is refused, with the reason — a damaged file, a format that is not read, not enough memory — and the rest of the files chosen with it are still imported.

## Environment maps, drawings and fonts

Resources holds each kind of file in a folder of its own — **Textures**, **Environments**, **Models**, **Fonts**, **Vector Images** and **Color LUTs** — and each imports its kind from its right-click menu; Resources itself offers all of them, each filed in its folder:

- **Import textures…** — images the graph samples. The file is kept whole; each Texture node reads it at the size the node renders at — its material's resolution, or its own **Resolution** — up to 4096 × 4096 while you edit, up to 8192 × 8192 in a bake or export that large, and never larger than the image itself, decoded the first time it is asked for (the node shows its nearest decoded size for a moment meanwhile). A project of hundreds of images opens without decoding them, and holds only those its nodes show, each as large as shown. An export waits for every image it needs at full size before it bakes. Past 4096, a 16-bit grayscale image (a height map) is read in full floats, exactly, in a quarter to a half of the memory four floats would take; a 16-bit or 32-bit float color image is read in full floats too, exactly, where there is room, and an HDR or half-float EXR image in half floats, which hold it exactly. How much an export's images, Model Bake maps and models drawn onto their UVs may take together follows **GPU memory for node outputs** in Settings; where they would take more, some are read at 4096, or a deep color one at half precision, and the export dialog says so before anything is written.
- **Import environments (HDR, EXR)…** — environment maps for the 3D view. They are kept exactly as imported, because the lighting wants the whole panorama and the extra light an `.hdr` or `.exr` carries. An imported map appears under **Imported** in the 3D view's environment list, above the ones that ship with the editor. An `.exr` or `.hdr` is an environment map only when you import it here (or add it from the library as one): anywhere else — **Import textures…**, the asset library, Save As — it is a texture, like any other image, kept at full precision.
- **Import vector images (SVG)…** — `.svg`. Kept as the vector source it arrived as, which is what lets the SVG node redraw it at any size.
- **Import fonts…** — `.ttf`, `.otf`, `.woff` and `.woff2`. A font is registered under the name of the file it came from, and the **Text** node can then set type in it. It is kept with the package, so a project opens elsewhere with its fonts.
- **Import models…** — `.glb`, `.gltf`, `.obj`, `.fbx` and `.stl`: shapes to look at a material on, chosen as a model's **Shape** in its Properties, or dropped on the 3D View to add one beside the built-in ones. Only the shape is read — every part of the file together, centred and sized like the built-in sphere — and a model with no normals or texture coordinates is given them. Of its materials only the names are kept: each is a **material slot**, the polygons a material of yours can be dropped on, and parts of the model that share a material share its slot, as a game engine imports them (an unnamed one is "Material 1", "Material 2"…; up to 32 slots, the rest sharing an "Other" one). Compressed glTF — meshopt or Draco — is read too, and a file's textures, rig and animations are passed over, so a model made for a game imports as its shape and its slots. Raster and Ray Traced both draw every slot in its own material — Simple PBR, OpenPBR and Flat Color side by side; ray traced, a Simple PBR material on a model of several slots is traced as OpenPBR with the channels the two share, so it can look a little different from the same material alone. A `.gltf` must carry its data inside it; one whose buffers are separate files is refused, so save it as a `.glb`. A model can have up to 10 million triangles — a 2K terrain fits — and a large one is read without holding up the editor; a file with no shape to show is refused, and the editor says why.

All of them are saved inside the project file, so a project opens elsewhere with its images, maps, fonts and models in it — unless you link one to its file on disk instead (see *Linked files* below). Files can also be dragged in from outside the editor: dropped on the Explorer, each is imported as what its name says it is, into the folder it lands on; a model dropped on the 3D View is imported and shown there at once. A model dragged from the Explorer or the asset library onto the 3D View is shown too, in the scene in use, and **Save to Asset Library** keeps one in the library like any other file. That also means a large environment map makes for a large project file.

## Linked files

In the desktop app, an imported file can be **linked** to its file on disk rather than kept in the project. The project then keeps only where the file is, and reads it from there each time it opens. While the project is open, the editor watches the file: save a repainted texture or re-export a model in the program that made it, and the change shows in the editor a moment later, with no step of undo. A linked file keeps a project file small, but a project sent to someone else without its linked files cannot show them.

To link files as you bring them in, right-click a folder of Resources and choose the **Link** entry beside its import, such as **Link textures…** under **Import textures…**; on **Resources** itself, the **Link files** submenu offers every kind. To link a file already imported, right-click it and choose **Link to file**; **Keep file in project** puts its file back in the project. Only a file whose place on disk the editor knows can be linked: one imported in the desktop app, not one from the asset library, a package or a browser.

Pick an imported file in the Explorer to see its Properties: what it is (an image's size and precision, a LUT's size, a profile's light), **Imported from**, and the file's controls:

- **Reload from File** reads the file again from where it came from. A model has this button in its own **Source File** section.
- **Relink…** takes another file in the resource's place: the same file moved, or a new one. Everything that uses the resource keeps using it.
- **Show in Folder** shows the file in your system's file browser.

Linking, keeping in the project, reloading and relinking are each one step of undo. In the Explorer, a linked file has a small link mark beside its icon.

When a linked file is not where it was, as the project opens or later, the resource is kept as it was last read and marked missing: a warning mark in the Explorer, a warning in its Properties, and one notice listing the missing files. **Find in Folder…** in that notice asks for a folder and looks in it, and in the folders inside it, for each missing file by its name; every file found is linked there and read, all in one step of undo. A file that comes back where it was is read again by itself.

**Link imported files** in Settings › Editor links every file you import from then on. It is off to begin with, so imported files are kept in the project.
