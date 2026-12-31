---
title: The asset library
description: Find an asset and use it in a minute; keep textures, models, materials, custom nodes, themes and plugins for every project; organise them with folders, tags and favorites; and fix what goes wrong.
sidebar_position: 6
---

The asset library keeps what you use again and again — packages of materials, textures, environment maps, vector images, fonts, models, color LUTs, IES profiles, custom nodes, themes and plugins — outside any project, to use in all of them. Two things to know before anything else:

- **A project always takes its own copy.** Using an asset copies it into the project. Renaming, moving, changing or deleting it in the library later changes nothing in a project that already has it, and a project opens the same on a computer whose library is different, or empty. When a material or package you took has a newer version in the library, the project says so, and is changed only when you [update it](#newer).
- **Built-in is read-only.** The library has two sections: **Built-in**, what SST Material Forge comes with, and **Library**, your own — and any other library you add beside them, such as your studio's (see [Share a library with a team](./asset-libraries-on-disk.md#team)). Built-in assets can be used and copied, never changed; **Copy to My Library** makes one your own.

Every control is described on the [Asset Library panel](../reference/panels/asset-library.md) page; where the library is kept, and how to move or share it, on [Asset libraries on disk and shared](./asset-libraries-on-disk.md).

## Quick start {#quick-start}

1. Choose **Window → Asset Library**. The panel opens under the graph, showing the top of your **Library**.
2. Click **Built-in** in the list on the left to see what comes with the application — the 3D View's environment maps in **HDRIs**, primitive models in **Models**, the two themes in **Themes** — or stay in **Library** for your own. Double-click a folder to open it.
3. Type part of a name, or a tag, in **Search assets**. The search looks through the folder shown and every folder inside it; the **Kind** menu beside it narrows it to one kind.
4. **Drag** the asset onto the graph — a texture becomes a Constant of type Texture, a drawing an SVG node, a font a Text node, a material, subgraph or custom node itself — or **double-click** it to add it to the project without making a node. A material can be dragged straight onto a model in the 3D View. A package of several things opens on a double-click, to take one of them.
5. To keep something for next time, drag it from the Explorer onto a folder of the library, or right-click it there and choose **Save to Asset Library**; or drop files from your system onto the panel.
6. Press **Details** at the end of the toolbar to see the picked asset large, with what its file holds, and to give it **Tags**.

![The editor with the Asset Library open under the graph: its folders on the left and the assets of the top of the Library on the right](/img/guide/asset-library/asset-library-in-editor.png)

## Use an asset {#use-an-asset}

Every way of using an asset copies it into the project first. What the project has already is used as it is, and not copied a second time.

| To | Do this |
| --- | --- |
| Add it to the project | Double-click it, press <kbd>Enter</kbd> on it, or right-click it and choose **Add to project**. It goes into its folder of the package of what is picked in the Explorer — a texture into **Resources › Textures**, a custom node into **Custom Nodes**, a render effect into **Render Effects**, a shader subgraph into **Shader Subgraphs**, a material shader into **Material Shaders**, shared code into **Shared Code**, a package beside the project's own |
| Take one material out of a package | Double-click the package to open it, then use the material in it as any asset: it comes with the subgraphs, custom nodes, textures and profile it uses, into a package you have, and nothing else of its own package does. Subgraphs, profiles and prefabs are taken the same way |
| Add it and use it in the graph | Drag it onto the graph: see [Kinds of asset](../reference/panels/asset-library.md#kinds) for what each kind becomes. A model dropped on a node that takes a model — a Model Bake, a UV node — sets that node's model instead |
| Put it in a particular folder or package | Drag it onto that folder, or that package, in the Explorer |
| Put a material on a model | Drag it onto the model in the 3D View: the part under the pointer lights up and wears it when you let go. Hold <kbd>Shift</kbd> for every part of that mesh |
| Add a model to the scene | Drag it onto the 3D View: it is added to the scene shown, at its real size, picked and framed |
| Choose it for a setting | Press the round button of a field that takes a texture, model, LUT, IES profile, environment map, material, subgraph or profile, and open the **Asset Library** tab of the window that opens: what you choose there is added to the project and set (see [Picker windows](../reference/dialogs/others.md#picker-windows)) |
| Use a custom node | Open the node menu: your library's custom nodes, from whatever folder, are under **Custom** (a search there says **Custom › My Library**) |
| Use a theme | Double-click it, or right-click it and choose **Use theme**. A theme is the editor's look, never part of a project — it can be used from the start screen too |
| Install a plugin (desktop) | Double-click it, or right-click it and choose **Install plugin…**. You are asked first, as on the [Plugins page](../reference/settings/plugins.md) of Settings; where you have the plugin already, the library's takes its place |

**An EXR or HDR file** is added as a texture, like any image — Built-in's maps in **HDRIs** too. To light the 3D View with one, right-click it and choose **Add to project as environment map**, which adds it as an image of **Texture Type** **Environment** — or choose it from the **Asset Library** tab of the environment's **Map** field, which lists the built-in maps and every EXR or HDR of yours. See [Texture Type](./images-and-resources.md#texture-type).

**A file saved with its import settings** comes in read as they say, not as **Settings → Import** says, and of the **Texture Type** it was saved as. Where the place it goes needs another type, that one wins: chosen for an environment's **Map** it is an environment map, for a light's cookie a cookie. **Add to project as texture** on an EXR or HDR saved as a normal or grayscale map keeps that type. A file put in the library by other means has no settings file and comes in as **Settings → Import** says.

**Adding the same asset again** adds nothing: the project uses the copy it has, and a notice says so, with **Add another copy** for when you do want a second one to change apart from the first. Two materials that share a texture bring it once.

## Update what came from the library {#newer}

A project remembers which of its packages, materials, subgraphs, profiles, prefabs, render effects built from nodes and shader subgraphs came from the library, or were saved there. When the library has a newer version of one:

- **You are told as the project opens**, or as the library changes: a notice names what is newer, with **Update**, or **Update all**. Closed, it does not come back for that version.
- **The Explorer says so** for as long as it is true: *newer in library* beside the row, and **Update from Asset Library** in its menu.

Updating makes the project's copy, and everything it uses, as the library has it. Changes you made to that copy in the project are replaced; its name, its place and everything that uses it — models wearing it, nodes and fields that refer to it — stay. It is one step of undo. Until you update, nothing in the project changes.

A file on its own — a texture, a model, a font — is not told of: to use a changed one, add it again. A custom node is updated in the library from its [Explorer menu](../reference/panels/explorer/menus.md), and a [plugin](../reference/settings/plugins.md#newer) from Settings.

## Keep something in the library {#keep}

Whatever comes in goes into the folder shown or the one you drop it on, or — with **Save to Asset Library** and from elsewhere in the editor — at the top of your Library. A name already taken there is not written over: the new file is numbered beside it, `Bricks 2`.

| From | How | Kept as |
| --- | --- | --- |
| Files on your computer | **Import files** at the end of the panel's toolbar, **Import files…** in a folder's empty space, or drop the files on the panel or one of its folders. Dropped where nothing can be changed, they go to the top of your Library | The files themselves. A file of a kind the library does not hold is left out, and named in a notice |
| A whole folder on your computer | Drop it on the panel, or right-click a folder's empty space → **Import folder…** | A folder of the same name, with the folders inside it and every file the library holds |
| The library's own folder (desktop) | Copy files into it with your file manager. The panel shows them a moment later | The files themselves |
| Anything in the Explorer | Drag its row onto the folder of the library it should go in | As the rows below say; those say how to keep it at the top of your Library |
| A package in the Explorer | Right-click it → **Save to Asset Library** | A package file, `.sstmfpkg`, named after it, with everything it holds |
| A material, subgraph or profile in the Explorer | Right-click it → **Save to Asset Library** | While it uses nothing else of the project, a file of its own kind, named after it: `.sstmfm` for a material with its variants, `.sstmfmsg` for a subgraph, `.sstmfp` for a profile. One that uses anything else is a package file, `.sstmfpkg`, with everything it uses: the subgraphs and custom nodes its nodes are, and the textures, drawings and fonts they read. The package opens to show it (see [Packages](../reference/panels/asset-library.md#packages) and [One thing in a file of its own](../reference/files.md#one-thing)). Added back, in this project or another, it works as it did |
| Something that is in the library already | Right-click it in the Explorer → **Update in Asset Library** | In place of the asset it came from, which keeps its folder, tags and notes. A material that has come to use a texture since is written as a package in place of its own file, and one that uses nothing any more as a file of its own again; on the desktop the file it was goes to the system's trash. **Save to Asset Library as new** makes a second one instead |
| A folder of yours in the Explorer | Right-click it → **Save to Asset Library** | A package file holding the folder and everything in it uses |
| An imported file in the Explorer — an image, vector image, font, model, LUT or IES profile | Right-click it → **Save to Asset Library** | Its file, and beside it its import settings — its **Texture Type**, color space, a model's units and the rest — in a small `.sstmfimport` file of the same name (`Bricks.png.sstmfimport`). Added back, in this project or another, it is read as it was. A LUT has no import settings and is kept alone |
| A custom node, a render effect, a material shader or shared code | Right-click it in the Explorer → **Save to Asset Library**, or the library button at the top of its Code panel | Its source — `.sstmfmcn`, `.sstmfre`, `.sstmfsl` or `.sstmfsc`, with the [shared code it includes](../reference/shader-language/sharing-code.md#files) — at the top of your Library, or over the one of the same kind and name, wherever you have filed it: the menu then says **Update in Asset Library**, beside **Remove from Asset Library** |
| A render effect [built from nodes](../reference/shader-language/visual-graphs.md), or a [shader subgraph](./subgraphs-and-structures.md#shader-subgraphs) | Right-click it in the Explorer → **Save to Asset Library** | Its graph, a `.sstmfvre` or `.sstmfssg` file. One that uses shader subgraphs, or shared code in a Code node, is a package file with them in it |
| One node's output | The Node View's **Save as**, with **Save to** set to **Asset Library** and a folder of yours (see [Save as](../reference/dialogs/save-as.md)) | The rendered image, in the format chosen |
| A theme | **Save to library** on **Settings → Appearance** | A `.sstmftheme` file in a **Themes** folder of your Library, made the first time (see [Theme the app](./theme-the-app.md)) |
| A plugin (desktop) | **Save to asset library** under it on **Settings → Plugins** | A `.zip` file in a **Plugins** folder of your Library, in place of the same plugin saved there before. In a [shared library](./asset-libraries-on-disk.md) everyone who uses it can install it from there |
| A built-in asset | Right-click it → **Copy to My Library** | A copy at the top of your Library, shown and picked |
| A script or build machine | `sstmf library add` (see [Asset library from the command line](../reference/commands/library.md)) | As **Save to Asset Library** keeps it |

**A file you have already.** Before importing, the panel compares what you give it with what your libraries hold. A file with the very same contents as one there, under whatever name, is listed, and you choose whether to keep it a second time (see [Files the library already has](../reference/panels/asset-library.md#duplicates)).

**Updating what someone else changed.** Where the asset was changed in the library since you took it — a colleague updated it in a shared library — **Update in Asset Library** asks first: **Replace it**, which loses what was changed there, or **Save as new**. A material that was saved with what it uses is updated in its package. What came out of a package saved as a set is saved as an asset of its own, as is anything from Built-in or a read-only library: there is nothing there to update.

Saving a package to the library is shown in the status bar as it goes, and a notice says where it was kept.

### Pictures of materials {#pictures}

A material is shown by a picture of it on a sphere — in the library, and in the windows that choose a material. Making one means working the material out, so it is done only when you ask:

- **In the project**, right-click a material → **Make picture**. It is saved with the project, and goes with the material to the library.
- **In the library**, right-click a material, a package or several of them → **Make picture**. A package's materials are each pictured, and so are a material's [variants](./material-settings-and-presets.md#variants); the package itself keeps its icon. It works for what is in your Library, or in another that is not read-only; nothing is added to the project.
- **Without asking**, a material saved to the library while the 3D View's scene wears it alone takes the view's picture.

A picture is not made again when the material changes: choose **Make picture** again.

A **material shader** in the library is pictured in the same way, when you ask, on a sphere it draws. A **render effect** needs no asking: its tile shows what it makes of a small scene.

## Organise the library {#organise}

| To | Do this |
| --- | --- |
| Make a folder | **New folder** in the toolbar, or right-click → **New folder** / **New folder inside**. Type its name and press <kbd>Enter</kbd> |
| Color a folder | Right-click it → **Folder color…**, and pick one of eight colors, or **None** |
| Work on several at once | <kbd>Ctrl</kbd>+click or <kbd>Shift</kbd>+click them, or <kbd>Ctrl</kbd>+<kbd>A</kbd> for all: then drag, tag, star, copy or delete them together |
| Move items | Drag them onto a folder — a tile, or a row of the folder list — or right-click → **Move to folder…**. Drop them on **Library**, or below the list's rows, for the top of the Library |
| Tag an asset | Press **Details**, and type words in **Add tags, commas between them**. Its author, license, source and notes are written there too (see [Notes](../reference/panels/asset-library.md#notes)) |
| Star an asset | Right-click it → **Add to favorites**. It is then under **Favorites**, at the top of the folder list |
| Copy an item | Right-click → **Duplicate** |
| Put a newer file in its place | Right-click → **Replace file…**. Its name, tags, notes and import settings stay |
| Rename an item | <kbd>F2</kbd>, or right-click → **Rename**. A file keeps its extension whatever you type |
| Delete an item | <kbd>Delete</kbd>, or right-click → **Delete**, then confirm. On the desktop it goes to the system's trash |
| See it on disk | Right-click → **Show in folder**, or **Copy path** to paste where it is (desktop) |

- **Names.** Characters that some systems refuse in a file name — `< > : " / \ | ? *` — become spaces, a name is cut at 100 characters, and the names Windows keeps for devices (`CON`, `NUL`, `COM1` and the like) are refused, so the library can be copied between Windows, macOS and Linux and keep every file. Two items cannot share a name in one folder; a rename or move onto one is refused.
- **Nothing here is a step of undo.** A deleted item comes back from the system's trash (the Recycle Bin on Windows); in a browser a delete cannot be undone.
- **A layout that works.** Folders by what things are for, rather than by kind — *Surfaces/Stone*, *Surfaces/Wood*, *Lighting*, *Props* — since the **Kind** menu already sorts by kind, and searching from the top of the Library finds anything wherever it is filed. An asset is in one folder but may have many tags: folder it by what it is for, tag it by what else it is — *metal*, *rusty*, *outdoor*. Colors make the folders you open most stand out in the list.

## Find an asset {#find}

- **Search from the top.** The search covers the folder shown and everything inside it. To search all of your own assets, click **Library** first; to search what comes with the application, click **Built-in**.
- **Every word must match.** `oak floor` finds *Oak Floor Planks* and *Floor Oak*, not *Oak Beam*. Words can be parts of words, and case is ignored.
- **Names, tags and notes.** The file name, without its extension, is searched with everything written about the asset: its tags, author, license, source and notes — not the folder it is in, nor its kind: use **Kind** for that. Naming files well (*Stone Wall Mossy* rather than *IMG_2041*) and tagging them pays back every time you search.
- **Look again without typing.** **Save this search** in the toolbar keeps the words, the kind and the place as a row of the folder list. Searching inside **Favorites** can be kept as well: *metal* among those you starred.
- **What you used last** is under **Recently used**.
- **One kind, everywhere.** **Kind** on its own, with the search empty, lists every asset of that kind in the folder shown and below: **Models** at the top of the Library lists every model you have.
- **Put them in order.** **Sort by** in the toolbar orders the assets by name, date, size or kind: by date, what came in last is first.
- **See more at once.** The **List** view shows each item's kind, size and date, to tell files of one name apart; **Details** shows the picked one large.

## Troubleshooting {#troubleshooting}

### A file I put in the library folder does not appear {#file-does-not-appear}

- The panel follows the folder while it is shown, and reads it again whenever the editor's window comes back to the front. A network drive may tell of a change late, or not at all: click in another window and back.
- Its extension must be one the library holds (see [Kinds of asset](../reference/panels/asset-library.md#kinds)). A `.psd` or a `.blend` is not an asset, and a `.zip` is one only when it holds a plugin.
- Names starting with a dot are hidden, and so are names with characters Windows refuses (`< > : " \ | ? *`) or longer than 120 characters.
- Only eight levels of folders are read, and the library is read up to 20,000 files and folders: the panel says when something is left out for that. Keep large collections of source files outside the library.
- Check which folder the library is: **Settings → Editor → Asset Library** shows it, and **Show folder** opens it.

### The library cannot be reached {#cannot-be-reached}

The folder the library is kept in is not there: its drive is unplugged, or its network folder is not connected. Connect it and return to the editor's window, or choose another folder on **Settings → Editor → Asset Library**.

### The search finds nothing {#search-finds-nothing}

The search looks only inside the folder shown, and only at names, tags and notes. Clear **Kind** back to **All kinds**, click **Library** (or **Built-in**) to search from the top, and type fewer words: every word typed must be in the name, the tags or the notes.

### A thumbnail is an icon {#a-thumbnail-is-an-icon}

- **A custom node** is always pictured by its icon.
- **A package** is always pictured by its icon: open it to see the pictures of what it holds.
- **A material** has a picture once one was made: right-click it → **Make picture** (see [Pictures of materials](#pictures)). In Built-in or a read-only library none can be kept.
- **A subgraph, shader subgraph or profile** is always pictured by its icon.
- **A model** too large to read for a picture, or one that could not be drawn within a minute, is shown by its icon, and is not tried again until its file changes — so a model that once stopped the editor is not tried again. See [Thumbnails](../reference/panels/asset-library.md#thumbnails) for the sizes.
- **A damaged file**, or one the editor cannot read, has no picture. Double-click it: if it cannot be added either, the notice says why.

### Thumbnails take a while to appear {#thumbnails-slow}

Pictures are drawn one at a time, for the items in sight, the first time each is shown — a folder of large EXRs or models takes a moment — and kept after that, so the next visit shows them at once. A file changed on disk is pictured again.

### Double-clicking does nothing {#double-click-does-nothing}

On the start screen there is no project to add to: only a theme or a plugin does something there. Open or start a project first. In the editor, a notice says when an asset could not be added — a damaged file, or one too large to read (on the desktop, a file above 1 GB that is not a package).

### Dragging onto the graph does not make a node {#drag-makes-no-node}

A package of several things, a profile, a color LUT and an IES profile are not nodes: dropped on the graph they are added to the project and nothing more. Use them where they belong — a package's materials by opening it with a double-click, an environment map in an environment's **Map** (from its **Asset Library** tab), a LUT in a render profile, an IES profile on a light. A theme is never added to a project. The 3D View takes models, and one material at a time.

### Rename, Delete and New folder do nothing {#built-in-is-read-only}

The item is in **Built-in**, or in another library that is read-only: neither can be changed. Right-click it and choose **Copy to My Library** to make a copy of your own.

### "Something of that name is already there" {#name-taken}

A rename or move would put two items of one name in one folder. Rename one of them first. A name that differs only in capitals counts as the same on Windows and macOS.

### I deleted something by mistake {#deleted-by-mistake}

On the desktop it is in the system's trash, the Recycle Bin on Windows: restore it from there and it is back in the library. In a browser a delete cannot be undone. Either way, projects that used it still have their own copy: right-click it in the Explorer and **Save to Asset Library** to keep it again.

### My library is empty, or not the one I expected {#library-empty}

The library is the folder chosen under **Settings → Editor → Asset Library**. A folder on a disconnected drive or a sync folder not yet synced reads as empty: reconnect it, or **Use the default**. In a browser the library belongs to that browser and site, and goes when the site's data is cleared. See [Asset libraries on disk and shared](./asset-libraries-on-disk.md).

### A custom node in the library is not in the node menu {#node-not-in-menu}

Its source does not compile. Double-click it to add it to the project, fix it in its Code panel (the Console lists its errors), then choose **Update in Asset Library** in its Explorer menu.

### A project still has the old version of an asset {#project-has-old-version}

That is by design: a project keeps the copy it was given until you update it. A package, material, subgraph or profile with a newer version says *newer in library* in the Explorer: right-click it → **Update from Asset Library** (see [Update what came from the library](#newer)). For a file on its own, such as a texture, add the asset again and use the new copy in its place.
