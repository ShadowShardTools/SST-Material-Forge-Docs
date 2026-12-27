---
title: The asset library
description: Find an asset and use it in a minute; keep textures, models, materials, custom nodes, themes and plugins for every project; organise them; and fix what goes wrong.
sidebar_position: 6
---

The asset library keeps what you use again and again — packages of materials, textures, environment maps, vector images, fonts, models, color LUTs, IES profiles, custom nodes, themes and plugins — outside any project, to use in all of them. Two things to know before anything else:

- **A project always takes its own copy.** Using an asset copies it into the project. Renaming, moving, changing or deleting it in the library later changes nothing in a project that already has it, and a project opens the same on a computer whose library is different, or empty.
- **Built-in is read-only.** The library has two sections: **Built-in**, what SST Material Forge comes with, and **Library**, your own. Built-in assets can be used and copied, never changed; **Copy to My Library** makes one your own.

Every control is described on the [Asset Library panel](../reference/panels/asset-library.md) page; where the library is kept, and how to move or share it, on [Asset libraries on disk and shared](./asset-libraries-on-disk.md).

## Quick start {#quick-start}

1. Choose **Window → Asset Library**. The panel opens under the graph, showing the top of your **Library**.
2. Click **Built-in** in the list on the left to see what comes with the application — the 3D View's environment maps in **HDRIs**, primitive models in **Models**, the two themes in **Themes** — or stay in **Library** for your own. Double-click a folder to open it.
3. Type part of a name in **Search assets**. The search looks through the folder shown and every folder inside it; the **Kind** menu beside it narrows it to one kind.
4. **Drag** the asset onto the graph — a texture becomes a Constant of type Texture, a drawing an SVG node, a font a Text node, a custom node itself — or **double-click** it to add it to the project's Resources without making a node.
5. To keep something for next time, right-click it in the Explorer and choose **Save to Asset Library**, or drop files from your system onto the panel.

![The editor with the Asset Library open under the graph: its folders on the left and the assets of the top of the Library on the right](/img/guide/asset-library/asset-library-in-editor.png)

## Use an asset {#use-an-asset}

Every way of using an asset copies it into the project first.

| To | Do this |
| --- | --- |
| Add it to the project | Double-click it, press <kbd>Enter</kbd> on it, or right-click it and choose **Add to project**. It goes into its folder of the package of what is picked in the Explorer — a texture into **Resources › Textures**, a custom node into **Custom Nodes**, a package beside the project's own |
| Add it and use it in the graph | Drag it onto the graph: see [Kinds of asset](../reference/panels/asset-library.md#kinds) for what each kind becomes. A model dropped on a node that takes a model — a Model Bake, a UV node — sets that node's model instead |
| Put it in a particular folder | Drag it onto that folder in the Explorer |
| Add a model to the scene | Drag it onto the 3D View: it is added to the scene shown, at its real size, picked and framed |
| Choose it for a setting | Press the round button of a field that takes a texture, model, LUT, IES profile, environment map, material, subgraph or profile, and open the **Asset Library** tab of the window that opens: what you choose there is added to the project and set (see [Picker windows](../reference/dialogs/others.md#picker-windows)) |
| Use a custom node | Open the node menu: your library's custom nodes, from whatever folder, are under **Custom** (a search there says **Custom › My Library**) |
| Use a theme | Double-click it, or right-click it and choose **Use theme**. A theme is the editor's look, never part of a project — it can be used from the start screen too |
| Install a plugin (desktop) | Double-click it, or right-click it and choose **Install plugin…**. You are asked first, as on the [Plugins page](../reference/settings/plugins.md) of Settings; where you have the plugin already, the library's takes its place |

**An EXR or HDR file** is added as a texture, like any image — Built-in's maps in **HDRIs** too. To light the 3D View with one, right-click it and choose **Add to project as environment map**, which adds it as an image of **Texture Type** **Environment** — or choose it from the **Asset Library** tab of the environment's **Map** field, which lists the built-in maps and every EXR or HDR of yours. See [Texture Type](./images-and-resources.md#texture-type).

**A file saved with its import settings** comes in read as they say, not as **Settings → Import** says, and of the **Texture Type** it was saved as. Where the place it goes needs another type, that one wins: chosen for an environment's **Map** it is an environment map, for a light's cookie a cookie. **Add to project as texture** on an EXR or HDR saved as a normal or grayscale map keeps that type. A file put in the library by other means has no settings file and comes in as **Settings → Import** says.

**Adding the same asset again** adds another copy, numbered beside the first. To bring a changed library asset into a project that has the old one, add it again and replace the old one where it is used.

## Keep something in the library {#keep}

Whatever comes in goes into the folder shown, or — from elsewhere in the editor — at the top of your Library. A name already taken there is not written over: the new file is numbered beside it, `Bricks 2`.

| From | How | Kept as |
| --- | --- | --- |
| Files on your computer | **Import files** at the end of the panel's toolbar, **Import files…** in a folder's empty space, or drop the files on the panel. Dropped while Built-in is shown, they go to the top of your Library | The files themselves. A file of a kind the library does not hold is left out, and named in a notice |
| The library's own folder (desktop) | Copy files into it with your file manager. The panel reads the folder again when it is shown and whenever you come back to the editor's window | The files themselves |
| A package, material, subgraph or profile in the Explorer | Right-click it → **Save to Asset Library** | A package file, `.sstmfpkg`, named after it, with everything it uses: the subgraphs and custom nodes its nodes are, and the textures, drawings and fonts they read. Added back, in this project or another, it works as it did |
| A folder of yours in the Explorer | Right-click it → **Save to Asset Library** | A package file holding the folder and everything in it uses |
| An imported file in the Explorer — an image, vector image, font, model, LUT or IES profile | Right-click it → **Save to Asset Library** | Its file, and beside it its import settings — its **Texture Type**, color space, a model's units and the rest — in a small `.sstmfimport` file of the same name (`Bricks.png.sstmfimport`). Added back, in this project or another, it is read as it was. A LUT has no import settings and is kept alone |
| A custom node | Right-click it in the Explorer → **Save to Asset Library**, or the library button at the top of its Code panel | Its source, `.sstmfsl`, at the top of your Library — or over the node of the same name, wherever you have filed it: the menu then says **Update in Asset Library**, beside **Remove from Asset Library** |
| One node's output | The Node View's **Save as**, with **Save to** set to **Asset Library** and a folder of yours (see [Save as](../reference/dialogs/save-as.md)) | The rendered image, in the format chosen |
| A theme | **Save to library** on **Settings → Appearance** | A `.sstmftheme` file in a **Themes** folder of your Library, made the first time (see [Theme the app](./theme-the-app.md)) |
| A plugin (desktop) | **Save to asset library** under it on **Settings → Plugins** | A `.zip` file in a **Plugins** folder of your Library, in place of the same plugin saved there before. In a [shared library](./asset-libraries-on-disk.md) everyone who uses it can install it from there |
| A built-in asset | Right-click it → **Copy to My Library** | A copy at the top of your Library, shown and picked |
| A script or build machine | `sstmf library add` (see [Asset library from the command line](../reference/commands/library.md)) | As **Save to Asset Library** keeps it |

Saving a package to the library is shown in the status bar as it goes, and a notice says where it was kept. A package is pictured by the 3D View when it is saved while the 3D View shows one of its materials: open the material you want it pictured by before saving it.

## Organise the library {#organise}

| To | Do this |
| --- | --- |
| Make a folder | **New folder** in the toolbar, or right-click → **New folder** / **New folder inside**. Type its name and press <kbd>Enter</kbd> |
| Color a folder | Right-click it → **Folder color…**, and pick one of eight colors, or **None** |
| Move an item | Drag it onto a folder — a tile on the right, or a row of the folder list. Drop it on **Library**, or below the list's rows, for the top of the Library |
| Rename an item | <kbd>F2</kbd>, or right-click → **Rename**. A file keeps its extension whatever you type |
| Delete an item | <kbd>Delete</kbd>, or right-click → **Delete**, then confirm. On the desktop it goes to the system's trash |
| See it on disk | Right-click → **Show in folder** (desktop) |

- **Names.** Characters that some systems refuse in a file name — `< > : " / \ | ? *` — become spaces, a name is cut at 100 characters, and the names Windows keeps for devices (`CON`, `NUL`, `COM1` and the like) are refused, so the library can be copied between Windows, macOS and Linux and keep every file. Two items cannot share a name in one folder; a rename or move onto one is refused.
- **Nothing here is a step of undo.** A deleted item comes back from the system's trash (the Recycle Bin on Windows); in a browser a delete cannot be undone.
- **A layout that works.** Folders by what things are for, rather than by kind — *Surfaces/Stone*, *Surfaces/Wood*, *Lighting*, *Props* — since the **Kind** menu already sorts by kind, and searching from the top of the Library finds anything wherever it is filed. Colors make the folders you open most stand out in the list.

## Find an asset {#find}

- **Search from the top.** The search covers the folder shown and everything inside it. To search all of your own assets, click **Library** first; to search what comes with the application, click **Built-in**.
- **Every word must match.** `oak floor` finds *Oak Floor Planks* and *Floor Oak*, not *Oak Beam*. Words can be parts of words, and case is ignored.
- **Names only.** The file name, without its extension, is what is searched — not the folder it is in, nor its kind: use **Kind** for that. Naming files well (*Stone Wall Mossy* rather than *IMG_2041*) pays back every time you search.
- **One kind, everywhere.** **Kind** on its own, with the search empty, lists every asset of that kind in the folder shown and below: **Models** at the top of the Library lists every model you have.
- **See more at once.** The **List** view shows each item's kind, size and date, to tell files of one name apart.

## Troubleshooting {#troubleshooting}

### A file I put in the library folder does not appear {#file-does-not-appear}

- The panel reads the folder when it is shown and whenever the editor's window comes back to the front: click in another window and back, or close the panel and open it again.
- Its extension must be one the library holds (see [Kinds of asset](../reference/panels/asset-library.md#kinds)). A `.zip`, a `.psd` or a `.blend` is not an asset.
- Names starting with a dot are hidden, and so are names with characters Windows refuses (`< > : " \ | ? *`) or longer than 120 characters.
- Only eight levels of folders are read, and the library is read up to 5000 files and folders: anything past that is not listed. Keep large collections of source files outside the library.
- Check which folder the library is: **Settings → Editor → Asset Library** shows it, and **Show folder** opens it.

### The search finds nothing {#search-finds-nothing}

The search looks only inside the folder shown, and only at names. Clear **Kind** back to **All kinds**, click **Library** (or **Built-in**) to search from the top, and type fewer words: every word typed must be in the name.

### A thumbnail is an icon {#a-thumbnail-is-an-icon}

- **A custom node** is always pictured by its icon.
- **A package** saved while the 3D View did not show one of its materials has no picture. Open one of its materials and save it to the library again.
- **A model** too large to read for a picture, or one that could not be drawn within a minute, is shown by its icon, and is not tried again until its file changes — so a model that once stopped the editor is not tried again. See [Thumbnails](../reference/panels/asset-library.md#thumbnails) for the sizes.
- **A damaged file**, or one the editor cannot read, has no picture. Double-click it: if it cannot be added either, the notice says why.

### Thumbnails take a while to appear {#thumbnails-slow}

Pictures are drawn one at a time, the first time each item is shown — a folder of large EXRs or models takes a moment — and kept after that, so the next visit shows them at once. A file changed on disk is pictured again.

### Double-clicking does nothing {#double-click-does-nothing}

On the start screen there is no project to add to: only a theme or a plugin does something there. Open or start a project first. In the editor, a notice says when an asset could not be added — a damaged file, or one too large to read (on the desktop, a library file above 512 MB).

### Dragging onto the graph does not make a node {#drag-makes-no-node}

A package, a color LUT and an IES profile are not nodes: dropped on the graph they are added to the project and nothing more. Use them where they belong — a package's materials from the Explorer, an environment map in an environment's **Map** (from its **Asset Library** tab), a LUT in a render profile, an IES profile on a light. A theme is never added to a project. The 3D View takes models only.

### Rename, Delete and New folder do nothing {#built-in-is-read-only}

The item is in **Built-in**, which cannot be changed. Right-click it and choose **Copy to My Library** to make a copy of your own.

### "Something of that name is already there" {#name-taken}

A rename or move would put two items of one name in one folder. Rename one of them first. A name that differs only in capitals counts as the same on Windows and macOS.

### I deleted something by mistake {#deleted-by-mistake}

On the desktop it is in the system's trash, the Recycle Bin on Windows: restore it from there and it is back in the library. In a browser a delete cannot be undone. Either way, projects that used it still have their own copy: right-click it in the Explorer and **Save to Asset Library** to keep it again.

### My library is empty, or not the one I expected {#library-empty}

The library is the folder chosen under **Settings → Editor → Asset Library**. A folder on a disconnected drive or a sync folder not yet synced reads as empty: reconnect it, or **Use the default**. In a browser the library belongs to that browser and site, and goes when the site's data is cleared. See [Asset libraries on disk and shared](./asset-libraries-on-disk.md).

### A custom node in the library is not in the node menu {#node-not-in-menu}

Its source does not compile. Double-click it to add it to the project, fix it in its Code panel (the Console lists its errors), then choose **Update in Asset Library** in its Explorer menu.

### A project still has the old version of an asset {#project-has-old-version}

That is by design: a project keeps the copy it was given. Add the asset again and use the new copy in its place.
