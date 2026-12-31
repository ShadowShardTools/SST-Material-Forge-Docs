---
title: Asset Library
description: The Asset Library panel — its folder list, favorites and saved searches, toolbar, views, the details of an asset with its tags and notes, every kind of asset, thumbnails, right-click menus, drag and drop and keys.
sidebar_position: 7
---

The Asset Library panel browses your asset library: the packages, the materials, subgraphs, profiles and prefabs in them or in files of their own, textures, environment maps, vector images, fonts, models, color LUTs, IES profiles, custom nodes, render effects, shader subgraphs, material shaders, shared code, themes and plugins you keep between projects, and those SST Material Forge comes with. **Window → Asset Library** opens it, under the graph as a tab beside Nodes and the Console, or brings it forward if it is open; there is only ever one. The start screen shows the same library in its **Asset Library** tab.

This page describes every part of the panel. For the tasks — finding an asset and using it, keeping things in the library, organising it — see [The asset library](../../how-to/asset-library.md); for where the library is kept on disk and how to share one, see [Asset libraries on disk and shared](../../how-to/asset-libraries-on-disk.md).

![The Asset Library panel: the folder list with Built-in and Library on the left, the toolbar along the top, and on the right two colored folders, a material, a package, textures, a drawing, a model, a theme, a color LUT, an IES profile, a custom node, a render effect and a material shader, each pictured](/img/guide/asset-library/asset-library-panel.png)

## Layout {#layout}

| Part | Where | What it holds |
| --- | --- | --- |
| [Toolbar](#toolbar) | Along the top | Where you are, the search, the kind, the view size, the order, and what can be made in the folder shown |
| [Folder list](#folder-list) | Down the left | **Favorites**, **Recently used** and the searches you saved; then the sections — **Built-in**, **Library** and any other library you added — with their folders |
| [Items](#folders-and-items) | In the middle | The folders of the folder shown, then its assets — or, while you search, every asset that matches |
| [Details](#details) | On the right, once **Details** is pressed | What is picked: a large picture, what its file holds, its tags and notes |

The panel opens as you left it: the same folder, search, kind and order, with the details shown or not. The first time, that is the top of **Library**, your own section.

## In the editor and on the start screen {#editor-and-start-screen}

Both show the same library and offer the same folders, search, views, menus and keys, with one difference: the start screen has no project yet. There, an asset has no **Add to project**, double-clicking one does nothing unless it is a theme or a plugin, and an asset dragged out goes nowhere. Organising — folders, colors, tags, renaming, moving, deleting, importing — works the same in both. Each remembers its own folder, search, order and view size.

## Folder list {#folder-list}

| Row | What it is |
| --- | --- |
| **Favorites** (a star) | The assets you starred, in every library (see [Favorites, recently used and saved searches](#favorites)) |
| **Recently used** (a clock) | What you last added to a project, made the theme or installed, the last first |
| A saved search (a magnifying glass) | A search you kept with **Save this search**: its folder, words and kind |
| **Built-in** (a padlock) | What SST Material Forge comes with: today **HDRIs** (the environment maps of the 3D View, textures that can be added as environment maps), **Models** (the primitives) and **Themes** (**Dark** and **Light**). Used and copied, never changed |
| **Library** | Your own assets, kept between projects, in folders of your own |
| Another library | A folder of assets shown beside yours, such as a studio's on a shared drive, under the name you gave it: added on the [Editor page](../settings/editor.md#other-libraries) of Settings (desktop). With a padlock it is read-only: its assets are used and copied, and nothing in it is changed from here |
| A folder | Shown in its color, if it has one, under the section or folder it is in |

- **Click** a row to show that section or folder on the right.
- The arrow before a row folds its folders away or out again. The folders on the way to the one shown always stay open.
- **Right-click** a folder for its [menu](#right-click-menus). A built-in folder's menu only opens it.
- **Drop** items on a folder, on **Library**, or on the empty space below the rows (the top of Library) to move them there; onto another library that is not read-only, to copy them. Things from the Explorer and files from your system can be dropped there too (see [Drag and drop](#drag-and-drop)). Built-in and read-only libraries take no drops.

### Favorites, recently used and saved searches {#favorites}

These three are yours alone, kept on this computer with your settings and not in the library: a library you share is not starred for everyone, and what is built in or in a read-only library can be starred all the same.

- **Favorites.** Right-click an asset and choose **Add to favorites**, or press the star in its [details](#details). A starred asset has a small star on its picture, and stays starred when you rename or move it in the panel.
- **Recently used** holds the last 40 assets you used, wherever they are.
- **Saved searches.** Search for something — *metal*, say, with **Kind** set to **Textures** — and press **Save this search** in the toolbar. Name it, and it is a row of the folder list that looks for the same thing again, in what the library then holds. Searches can be kept of **Favorites** too: *metal* among those you starred. One saved under a name already there takes its place; right-click one and choose **Delete search** to take it away.

## Toolbar {#toolbar}

| Control | What it does |
| --- | --- |
| **Up one folder** | Goes up to the folder the shown one is in. Shown only inside a folder |
| The folder path | The section's name, then each folder down to the one shown: click one to go back to it. At the top of a section it is empty |
| **Search assets** | Shows the assets that have every word typed in their name, tags or notes, from the folder shown and every folder inside it (see [Search and kind](#search-and-kind)) |
| **Kind** | **All kinds**, or one: **Packages**, **Materials**, **Subgraphs**, **Profiles**, **Prefabs**, **Textures** (EXR and HDR files among them), **Vector Images**, **Fonts**, **Models**, **Color LUTs**, **IES Profiles**, **Nodes** (custom nodes), **Render Effects**, **Material Shaders**, **Shared Code**, **Visual Render Effects**, **Shader Subgraphs**, **Themes** or **Plugins** |
| **View size** | A slider with five stops: **List**, **Small tiles**, **Medium tiles**, **Large tiles**, **Extra large tiles** (see [Views](#views)) |
| **Save this search** | Keeps what is searched for as a row of the folder list (see [Saved searches](#favorites)). Greyed out while nothing is searched for |
| **Sort by** | A menu with the order of the assets: **Name**, **Date** (the newest first), **Size** (the largest first) or **Kind**, and **Reversed** for the other way round. Folders stay first, by name, and **Recently used** keeps its own order |
| **New folder** | Makes a folder in the folder shown, called New Folder, with its name ready to type over |
| **Import files** | Asks for files and keeps them in the folder shown. A file of a kind the library does not hold is left out, and named in a notice; you are asked about those the library [already has](#duplicates) |
| **Details** | Shows or hides the [details](#details) of what is picked |

**New folder** and **Import files** are greyed out where nothing can be changed: in Built-in, a read-only library, **Favorites** and **Recently used**.

## Search and kind {#search-and-kind}

Typing in **Search assets**, or choosing a kind, turns the folder shown into a search:

- It looks through the folder shown **and every folder inside it**, within its section. Search from the top of **Library** to search all of your own assets, from **Built-in** to search what the application comes with, from **Favorites** or **Recently used** to search those.
- An asset is shown when its **name** — its file name without the extension — or what is written about it — its [tags, author, license, source and notes](#notes) — holds **every word** typed, in any order and as part of a longer word, whatever the case: `brick` finds Red Bricks, `red bri` finds it too, and `wall metal` finds an asset called Wall that is tagged *metal*. Commas between words count for nothing. Folder names, kinds and extensions are not searched.
- **Kind** shows one kind of asset only. On its own, with the search empty, it lists every asset of that kind in the folder shown and every folder inside it.
- **What is in packages is found too.** A material, subgraph or profile is found by its own name, wherever its package is; its tooltip says which package that is.
- Folders are not shown while searching; each asset is in the place it is kept, which its tooltip and menu act on as usual.
- **Nothing here matches.** means nothing in the folder shown, or inside it, fits. Clear the search and set **Kind** back to **All kinds** to see the folder again.

![Searching the top of the Library for "stone" with the kind set to Textures: the two stone textures kept two folders down are shown, and nothing else](/img/guide/asset-library/asset-library-search.png)

## Folders and items {#folders-and-items}

The folder's own folders come first, by name, then its assets, in the order chosen under **Sort by**. Each asset is a picture of itself (see [Thumbnails](#thumbnails)) with its name under it — the file name without its extension — and its kind: **Package**, **Material**, **Subgraph**, **Profile**, **Prefab**, **Texture**, **Environment**, **Vector Image**, **Font**, **Model**, **Color LUT**, **IES Profile**, **Node**, **Render Effect**, **Material Shader**, **Shared Code**, **Visual Render Effect**, **Shader Subgraph**, **Theme** or **Plugin**. A folder is shown in its color. Point at an item for its full file name and kind (a folder: its path).

Click an item to pick it, or step to it with the arrow keys. Double-click a folder, or press <kbd>Enter</kbd> on it, to open it; double-click an asset to use it (see [Kinds of asset](#kinds)). A [package](#packages) of several things opens as a folder does.

**Several items** are picked with <kbd>Ctrl</kbd>+click, one more at a time; with <kbd>Shift</kbd>+click, or <kbd>Shift</kbd> and an arrow key, everything from the first to the last; and with <kbd>Ctrl</kbd>+<kbd>A</kbd>, all of them. Drag one of them and all go; right-click one of them and the menu is for all. <kbd>Delete</kbd> deletes them all, and the [details](#details) tag them all at once. <kbd>Esc</kbd>, or a click on the empty space, picks none.

When there is nothing to show, the panel says why: **Nothing in this folder yet**, with where the library is kept, in an empty folder of yours; **Nothing built in here.** in an empty built-in one; **Nothing here matches.** for a search; and how to add to them where there are no favorites, or nothing was used yet.

A line over the items says when what is shown is not all there is: when the library's folder cannot be reached — its drive unplugged, a network folder not connected — or when it holds more than can be listed (see [What the folder holds](../../how-to/asset-libraries-on-disk.md#folder)). A library that cannot be reached takes nothing either: what you save would go where you would not look for it. Bring the drive back, and the library is shown again. Each library is read on its own: one that is slow, or not there, holds up none of the others.

**Looking into packages: 12 packages left** is shown while the panel finds out what the library's packages hold, the first time and whenever one changed. Their materials appear as they are found.

While the panel is shown on the desktop, it follows the library's folders: what others add to a shared library, a sync service brings or you copy there with a file manager is shown a moment later. In a browser the library is changed from the panel alone.

### Views {#views}

| Stop | Shows |
| --- | --- |
| **List** | One row an item: its picture, name and kind, its size and the date it was last changed. A folder says **Folder**; a built-in asset has no date |
| **Small tiles** | Tiles 84 pixels wide, with room for the name alone |
| **Medium tiles** | Tiles 120 pixels wide, with the name and kind. The view size to begin with |
| **Large tiles** | Tiles 184 pixels wide |
| **Extra large tiles** | Tiles 240 pixels wide |

The editor's panel and the start screen each remember their own view size, between runs.

![A folder of the Library shown as a list: a color LUT, an IES profile and an HDR file, each with its picture, name, kind, size and date](/img/guide/asset-library/asset-library-list.png)

## Details {#details}

**Details** at the end of the toolbar, or **Show details** in an asset's menu, opens a pane beside the items with what is picked in it. In a narrow panel it is under the items instead. The star beside the name adds the asset to your [favorites](#favorites), or takes it off them.

![The details of a package beside the items: its picture, kind, file and size, the material and texture it holds, and its tags, author and license](/img/guide/asset-library/asset-library-details.png)

With several assets picked, the pane says how many there are and how large together, and shows their notes, to be written on all of them at once.

### About {#about}

A large picture of the asset, and what its file says of itself: its kind, file name, size and the date it was last changed, then what its kind has to say — an image's resolution, channels and bit depth, a model's number of triangles, a drawing's size, a font's name, a LUT's table, an IES profile's light. A model is read for this only where it is small enough to be pictured (see [Thumbnails](#thumbnails)).

### Contents {#contents}

Of a package: the names of the materials, subgraphs, profiles, prefabs, custom nodes, render effects, material shaders, shared code, textures and other files it holds. Nothing is added to the project to find out.

### Import settings {#import-settings}

Of a file saved to the library from a project: the [import settings](../../how-to/asset-library.md#keep) kept with it that are not the ones every file is given, such as its **Texture Type** or a model's units. It is read as they say when it is added to a project.

### Notes {#notes}

What people write about the asset. It is kept in a small file beside it in the library (see [What the folder holds](../../how-to/asset-libraries-on-disk.md#folder)), so it goes where the asset goes, and everyone who shares the library reads the same.

| Field | What to write |
| --- | --- |
| **Tags** | Words the asset is found by, beside its name. Type them in **Add tags, commas between them** and press <kbd>Enter</kbd>; the cross on a tag takes it off |
| **Author** | Who made it |
| **License** | What it may be used for: *CC0*, *Studio only* |
| **Source** | Where it came from: an address, a shoot, a scanner |
| **Notes** | Anything worth knowing before using it, of several lines |

- What you type is kept when you leave the field, or press <kbd>Enter</kbd> in one of a single line. <kbd>Esc</kbd> puts back what was there.
- [Search](#search-and-kind) looks in all of them.
- With several assets picked, a change is made to every one. A tag that only some of them have is shown faint, and a field that is not the same in all says **They differ** until you write in it.
- What is built in, or in a read-only library, shows what is written about it and cannot be changed. Copy the asset to your own library to write about it.

These notes stay with the library's file: they are not carried into a project the asset is added to.

## Kinds of asset {#kinds}

What a file is follows from its extension. A file whose extension is not one of these is not an asset: it is left out when imported, and not listed when it is put in the library's folder by other means.

| Kind | Files | Double-click, or **Add to project** | Dropped on the graph |
| --- | --- | --- | --- |
| **Packages** | `.sstmfpkg` | Double-click: opened, to show what it holds. **Add to project**: added as a package of its own, beside the project's, with everything it holds | Added to the project as a package; no node is made |
| **Materials** | `.sstmfm` for one that uses nothing else, its variants with it; with what it uses, in a `.sstmfpkg` | Added to a package of the project, with everything it uses | A node that runs it |
| **Subgraphs** | `.sstmfmsg`, or in a `.sstmfpkg` as a material | As a material | A node that runs it |
| **Profiles** | `.sstmfp`, or in a `.sstmfpkg` as a material | As a material, with the profiles above it | Added to the project only |
| **Prefabs** | In a `.sstmfpkg`, or the whole of one | As a material. Dropped on the 3D View it is placed there too | Added to the project only |
| **Textures** | `.png` `.jpg` `.jpeg` `.webp` `.gif` `.bmp` `.tga` `.tif` `.tiff` `.exr` `.hdr` `.jxl` | Copied into **Resources › Textures** | A **Constant** of type **Texture** reading it |
| **Vector Images** | `.svg` | Copied into **Resources › Vector Images** | An **SVG** node drawing it |
| **Fonts** | `.ttf` `.otf` `.woff` `.woff2` | Copied into **Resources › Fonts** | A **Text** node set in it |
| **Models** | `.glb` `.gltf` `.obj` `.fbx` `.stl` | Copied into **Resources › Models** | A **Constant** holding the model — or, dropped on a node that takes a model, that node's model setting |
| **Color LUTs** | `.cube` | Copied into **Resources › Color LUTs** | Added to the project only |
| **IES Profiles** | `.ies` | Copied into **Resources › IES Profiles** | Added to the project only |
| **Nodes** | `.sstmfmcn` | Copied into **Custom Nodes** | The custom node itself |
| **Render Effects** | `.sstmfre`, or in a `.sstmfpkg` | Copied into **Render Effects** | The render effect itself |
| **Material Shaders** | `.sstmfsl`, or in a `.sstmfpkg` | Copied into **Material Shaders** | The material shader itself |
| **Shared Code** | `.sstmfsc` | Copied into **Shared Code** | Added to the project only |
| **Visual Render Effects** | `.sstmfvre` for one that uses nothing else; with the shader subgraphs and shared code it uses, in a `.sstmfpkg` | Added to **Render Effects**, with the shader subgraphs it uses | Added to the project only |
| **Shader Subgraphs** | `.sstmfssg` for one that uses nothing else; with the shader subgraphs and shared code it uses, in a `.sstmfpkg` | Added to **Shader Subgraphs**, with those it uses | In a render effect built from nodes or another shader subgraph, a node of it. In a material's graph, added to the project only |
| **Themes** | `.sstmftheme` | Made the editor's theme; never added to a project | Nothing |
| **Plugins** | `.zip` | Installed, once you agree to what it may do; never added to a project | Nothing |

An asset added to the project goes into that folder of the package of what is picked in the Explorer — or of the first package — and into the picked folder itself when that is a folder of the right kind. A notice says **Added "*name*" to the project** — or, where the project has that asset already, that nothing was added, with **Add another copy**. The project keeps its own copy, so it opens the same where the library is different or gone. What each kind is for is explained in [Images, models and other resources](../../how-to/images-and-resources.md), [Writing your own nodes](../shader-language.md) and [Theme the app](../../how-to/theme-the-app.md).

### EXR and HDR files {#exr-and-hdr}

An `.exr` or `.hdr` file is a **texture** by its name, as any image is: a height map, a bake in float, a panorama — wherever it is kept, Built-in's **HDRIs** among them. Double-clicking one adds it as a texture, and so does dragging it onto the graph. Its menu offers both: **Add to project as texture**, or **Add to project as environment map**, which adds it into **Resources › Textures** as an image whose **Texture Type** is **Environment**, ready for an environment's **Map** (see [Texture Type](../../how-to/images-and-resources.md#texture-type)). The **Asset Library** tab of the **Map** field's window lists the built-in maps and every EXR or HDR of yours, and adds one chosen there the same way. **Copy to My Library** copies a built-in map to the top of your Library, like any asset, where it is a texture as it was.

### Packages {#packages}

A package in the library is a `.sstmfpkg` file, the same file **Export package…** writes in the Explorer: materials, subgraphs, profiles, prefabs, custom nodes, render effects, material shaders, shared code and the files they use.

- **A package** is a tile of its own that opens like a folder: double-click it, press <kbd>Enter</kbd> on it, or choose **Open** in its menu, and its materials, subgraphs, profiles, prefabs, render effects, shader subgraphs and material shaders are shown. Each is an asset: added alone, it brings what it uses and nothing else of the package. **Add to project** on the package itself adds the whole of it, as a package beside the project's.
- **A material saved on its own that uses nothing else** — worked out by its own nodes alone, with no texture or other file, subgraph, custom node or profile of yours — is no package but a file of its own, `.sstmfm`: its tile says **Material**, and is renamed, moved and deleted like any file. One that does use something is a **Package**, with the material and what it uses in it. The same goes for a subgraph (`.sstmfmsg`), a profile (`.sstmfp`), a render effect built from nodes (`.sstmfvre`) and a shader subgraph (`.sstmfssg`). A material that comes to use a texture later becomes a package when you update it in the library, and the other way round: its file changes with it, and the asset keeps its place, tags and notes (see [One thing in a file of its own](../files.md#one-thing)). A prefab is always in a package; one that is all its package holds is listed as a **Prefab**.
- **A material with [variants](../../how-to/material-settings-and-presets.md#variants)** brings them with it, saved alone or in a package. A button on its tile, at the end of its row in the **List**, says how many: click it to show them after the material, each an asset of its own, and again to hide them. A search finds them by their own names. A variant added to a project brings the material it is of, unless the project has it already.
- **What is in a package is changed in a project**, not here: it can be used, starred, shown in the details and [pictured](#thumbnails), but not renamed, moved, tagged or deleted apart from its package. Add the package to a project, change it, and choose **Update in Asset Library** in its [Explorer menu](./explorer/menus.md).
- **Fields that choose one** — **Select material**, **Select subgraph**, a profile's field — list them all under their **Asset Library** tab.

A project can be brought up to date with a package or material that changed in the library: see [Update what came from the library](../../how-to/asset-library.md#newer).

### Custom nodes, render effects and material shaders {#custom-nodes}

A custom node in the library is its source, a `.sstmfmcn` file. Every one, in whatever folder, is offered in the node menu under **Custom** in every project (a search there says **Custom › My Library**); adding one from there copies it into the project's **Custom Nodes**, as a double-click here does. A [render effect](../shader-language/render-effects.md), a `.sstmfre` file, or a [material shader](../shader-language/material-shaders.md), a `.sstmfsl` file, kept here is offered where one is chosen in Properties, on the **Asset Library** tab of the window that opens, and copied in the same way. So is an effect [built from nodes](../shader-language/visual-graphs.md), a `.sstmfvre` file, and what of them is in a package. Any of them can also be dragged from here onto the field it goes in: a render effect onto **Render effects** of a render profile, a material shader onto the **Shader** field of a material profile. Whichever of them includes [shared code](../shader-language/sharing-code.md) brings it from the library, a `.sstmfsc` file, into the project's **Shared Code**, where the project has none of the name. Built-in holds none of these. A node whose source does not compile stays in the library but is not offered in the menu. See [Writing your own nodes](../shader-language.md).

### Models {#models}

A model dragged onto the [3D View](./3d-view/index.md) is copied into the project and added to the scene shown, at its real size, picked and framed. Only the model's own file is copied: a `.gltf` whose geometry or textures are in files beside it brings none of them, so keep such a model as a `.glb`.

### Themes {#themes}

A theme is how the editor looks, never part of a project. Double-click it, or choose **Use theme** in its menu, to make it the editor's theme — on the start screen too. A built-in theme is simply chosen; one of yours is added to your themes in **Settings → Appearance** the first time, and chosen from there after. See [Theme the app](../../how-to/theme-the-app.md).

### Plugins {#plugins}

A plugin is a program that adds commands, panels, nodes and presets to the editor. Double-click it, or choose **Install plugin…** in its menu: you are told what it may do, and nothing of it runs before you agree (see [Install a plugin](../dialogs/install-plugin.md)). Installed, it is copied to your computer and runs from there, so it works without the library too. When the library gets a newer version of a plugin you have, the editor tells you, and the [Plugins page](../settings/plugins.md#newer) of Settings updates it. Plugins are saved here from the [Plugins page](../settings/plugins.md) of Settings, and run in the desktop app only. A `.zip` with no plugin in it is not listed, and not imported.

## Thumbnails {#thumbnails}

Each asset is shown by a picture of itself, drawn the first time it is shown and kept:

| Kind | Pictured by |
| --- | --- |
| Material | The material on a sphere, once a picture was [made](../../how-to/asset-library.md#pictures) of it, or the 3D View's picture where it was saved while the view's scene wore it alone; otherwise its icon |
| Package | Its icon, always: it holds things of several kinds, and each of them has a picture of its own once you open it |
| Subgraph, shader subgraph, profile, prefab | Its icon, always |
| Texture | The image, its middle square; a high dynamic range image brought down to the screen's range |
| Vector image | The whole drawing |
| Font | "Aa" set in it |
| Model | The model in grey clay, seen from a little above |
| Color LUT | Every hue across and light to dark down, through the table: what it does to color |
| IES profile | The light the fixture throws on a wall behind it, from near the top, aimed down |
| Theme | The editor drawn small in its colors |
| Render effect, visual render effect | What it makes of a small scene of its own, a ball on a checkered floor, with its settings as they start. One that stands in for the occlusion or the bloom is shown by that alone. One written in WGSL, or with errors, is its icon |
| Material shader | A sphere it draws, its maps as they start, once a picture was [made](../../how-to/asset-library.md#pictures) of it; otherwise its icon |
| Custom node, shared code, plugin | Its icon, always |

- **Pictures of materials and material shaders are made when you ask.** They are never worked out in the background: **Make picture** makes one, and keeps it beside the file in the library, so everyone who shares the library sees it.
- **Drawn once, kept.** Pictures are drawn one at a time, in the background, for the items you are looking at: scroll on, and those scrolled past wait until you come back to them. A folder of large EXRs takes a moment the first time and none after. They are kept between runs, outside the library's folder, by the file's path, size and time: a file changed on disk is pictured again, and one renamed or moved in the panel keeps its picture. Pictures not shown for two months are cleared away, and drawn again if they are needed. The environment maps that ship with the application come with their pictures.
- **Images are decoded away from the editor**, so a large image never holds it still while it is pictured.
- **Models are drawn with care.** A model is read and drawn in software, away from the editor, one at a time, given a minute at most. A model too large to read for a picture is never read for one — roughly an FBX above 96 MB, an OBJ above 128 MB, a glTF above 256 MB, a GLB or STL above 300 MB — and is shown by its icon. So is one that could not be drawn, ran out of time, or was being drawn when the editor last stopped: such a model is not tried again until its file changes, so a model that brings the editor down does so only once.
![The built-in Models folder at large tiles: the cube, cylinder, plane, sphere and torus knot, each pictured in grey clay](/img/guide/asset-library/asset-library-built-in.png)

- **An icon instead of a picture** means one of the above, or a file that could not be read — see [Troubleshooting](../../how-to/asset-library.md#a-thumbnail-is-an-icon).

## Right-click menus {#right-click-menus}

| Right-clicked | Entries |
| --- | --- |
| An asset of yours | **Add to project** — for an EXR or HDR, **Add to project as texture** and **Add to project as environment map**; for a theme, **Use theme** instead; for a plugin, **Install plugin…** (desktop) — then **Add to favorites**, **Show details**, **Rename**, **Duplicate**, **Move to folder…**, **Replace file…**, **Show in folder** and **Copy path** (desktop), and **Delete** |
| A built-in asset | **Add to project** (or its EXR and HDR pair, or **Use theme**), **Copy to My Library**, **Add to favorites**, **Show details** |
| An asset of a read-only library | As a built-in one, with **Show in folder** and **Copy path** |
| A package of several things | **Open**, and the rest as any asset |
| A material, a material shader, or a package with either | As any asset, with **Make picture** — **Make pictures** where there are several — in a library that can be changed |
| What is in a package | **Add to project**, **Add to favorites**, **Show details**, **Make picture**, and its package's **Show in folder** and **Copy path** (desktop) |
| Several items | **Add to project**, **Copy to My Library** (where none of them is in it), **Add to favorites**, **Show details**, **Duplicate**, **Move to folder…**, **Copy path** (desktop) and **Delete**: those that can be done with every one of them |
| A folder of yours | **Open**, **New folder inside**, **Rename**, **Duplicate**, **Move to folder…**, **Folder color…**, **Show in folder** and **Copy path** (desktop), **Delete** |
| A built-in folder | **Open** |
| A folder of a read-only library | **Open**, **Copy to My Library**, **Show in folder** and **Copy path** |
| Empty space in a folder of yours | **New folder**, **Import files…**, **Import folder…**, **Show in folder** and **Copy path** (desktop) |
| Empty space in a built-in folder | No menu |
| A saved search | **Delete search** |

Another library that is not read-only has the menus of your own, and **Copy to My Library**.

On the start screen there is no project, so the **Add to project** entries are left out; **Use theme** and **Install plugin…** stay.

| Entry | What it does |
| --- | --- |
| **Add to project** | Copies the asset into the project (see [Kinds of asset](#kinds)) |
| **Use theme** | Makes the theme the editor's |
| **Install plugin…** | Says what the plugin may do and asks whether to install it. Desktop only |
| **Copy to My Library** | Copies what is built in, or in another library, to the top of your Library, shows it there and picks it, to change as your own. Its tags, notes and import settings are copied with it |
| **Add to favorites**, **Remove from favorites** | Stars the asset for you, or no longer (see [Favorites](#favorites)) |
| **Show details** | Opens the [details](#details) beside the items |
| **Open** | Shows the folder, or what the package holds |
| **Make picture**, **Make pictures** | Works out each material, and what each material shader draws, one after another, and pictures it on a sphere, for its tile and the windows that choose one. The status bar shows how far it is, and can stop it. Nothing is added to the project. In the editor only |
| **New folder**, **New folder inside** | Makes a folder in the folder shown, or in the one right-clicked, with its name ready to type |
| **Import files…** | Asks for files and keeps them in the folder shown |
| **Import folder…** | Asks for a folder and keeps it whole in the folder shown, with the folders inside it. Files of a kind the library does not hold are left out |
| **Rename** | Puts the name in a field to type over: <kbd>Enter</kbd> or clicking away keeps it, <kbd>Esc</kbd> puts the old one back. A file keeps its extension whatever is typed |
| **Duplicate** | Makes a copy beside it, numbered: `Bricks 2` |
| **Move to folder…** | Shows every folder of the libraries that can be changed, to choose where it goes: **Move here**. Into another library it is copied, and the button says **Copy here** |
| **Replace file…** | Asks for another file of the same kind and puts it in the asset's place, which keeps its name, tags, notes, import settings and star. Projects that use the old one keep their copy |
| **Folder color…** | A row of swatches: **None**, **Red**, **Orange**, **Yellow**, **Green**, **Teal**, **Blue**, **Purple** or **Pink**. The color is shown in the folder list and on the folder's tile; <kbd>Left</kbd> and <kbd>Right</kbd> move between swatches, <kbd>Esc</kbd> closes it |
| **Show in folder** | Opens the system's file manager on it: a file shown in its folder, a folder opened. Desktop only |
| **Copy path** | Puts where it is on this computer on the clipboard, a line for each item picked. Desktop only |
| **Delete** | Asks first (see [Other dialogs](../dialogs/others.md#asset-library-delete)). A folder goes with everything in it. On the desktop it goes to the system's trash, where it can be restored; in a browser it cannot be undone. Projects that use it keep their own copy |

![The right-click menu of an HDR file kept in the Library: Add to project as texture or as environment map, Add to favorites, Show details, Rename, Duplicate, Move to folder, Replace file and Delete](/img/guide/asset-library/asset-library-menu.png)

## Drag and drop {#drag-and-drop}

| Drag | Onto | What happens |
| --- | --- | --- |
| Files and folders from your system | The panel, or one of its folders | Kept in that folder, or in the folder shown — where that one cannot be changed, at the top of your Library, which is then shown. A folder is kept whole, with the folders inside it. A file of a kind the library does not hold is left out and named |
| A row of the [Explorer](./explorer/index.md) | The panel, or one of its folders | Saved there, as **Save to Asset Library** in its menu saves it at the top |
| Items of yours | A folder of yours, among the items or in the folder list; **Library**; or the empty space below the list's rows | Moved there. Not into itself, nor where it already is; refused where something of the same name is already there |
| Items of one library | A folder of another that is not read-only | Copied there, and kept where they are. What is built in is copied this way too |
| An asset | The [graph](./graph/adding-nodes.md#drag-and-drop) | Copied into the project and used there: see the last column of [Kinds of asset](#kinds) |
| An asset | A folder of the [Explorer](./explorer/index.md) | Copied into the project, into that folder when it is a folder of the asset's kind, otherwise into its kind's folder of the package dropped in. A package is added as a package of its own; a material, subgraph or profile goes into the package dropped in, with what it uses |
| A model | The [3D View](./3d-view/index.md) | Copied into the project and added to the scene shown |
| A material, alone | The [3D View](./3d-view/index.md#drag-and-drop) | Copied into the project and put on the part of the model under the pointer, which lights up as you drag; with <kbd>Shift</kbd> held, on every part of that mesh. Other kinds are not taken |

With several items picked, all of them go: dropped on the graph, each asset makes its own node.

### Files the library already has {#duplicates}

Before files are kept, the panel looks for assets of yours, or of another library you added, with the very same contents, whatever they are called. Where there are any it lists them, with where each is already, and asks:

- **Do not import**, or **Import the other *n*** where the rest are new, leaves out those you have.
- **Keep both**, or **Keep all**, keeps them a second time.
- **Cancel** imports nothing.

## Keyboard and mouse {#keyboard-and-mouse}

| Keys or mouse | On | What it does |
| --- | --- | --- |
| Click | An item | Picks it |
| <kbd>Ctrl</kbd>+click / <kbd>Shift</kbd>+click | An item | Picks it as well, or no longer / picks everything from the one picked before to it |
| The arrow keys, <kbd>Home</kbd>, <kbd>End</kbd> | An item | Go to the next item that way, or the first or last, and pick it. With <kbd>Shift</kbd>, everything on the way too |
| <kbd>Ctrl</kbd>+<kbd>A</kbd> / <kbd>Esc</kbd> | An item | Picks everything shown / picks none, where several are picked |
| Double-click, or <kbd>Enter</kbd> | A folder | Opens it |
| Double-click, or <kbd>Enter</kbd> | An asset | Adds it to the project; a package of several things is opened, a theme becomes the editor's theme, and a plugin is offered to be installed. On the start screen, only a theme or a plugin does anything |
| <kbd>F2</kbd> | An item of yours | Renames it |
| <kbd>Delete</kbd> | Items of yours | Deletes them, after asking |
| Right-click, <kbd>Shift</kbd>+<kbd>F10</kbd> or the menu key | An item | Opens its [menu](#right-click-menus) |
| Right-click, <kbd>Shift</kbd>+<kbd>F10</kbd> or the menu key | A folder in the folder list | Opens its [menu](#right-click-menus) |
| Right-click | Empty space | Opens the folder's menu |
| <kbd>Tab</kbd> | | Moves between the toolbar's controls, the folder list, the items and the details |
| <kbd>Home</kbd>, <kbd>End</kbd>, <kbd>Left</kbd>, <kbd>Right</kbd> | **View size** | List, Extra large tiles, or one stop down or up |
| <kbd>Enter</kbd> / <kbd>Esc</kbd> | The rename field | Keeps the name / puts the old one back |
| Drag | An item, or several picked | Moves them to a folder, or uses them in the graph, the Explorer or the 3D View (see [Drag and drop](#drag-and-drop)) |

<kbd>F2</kbd> and <kbd>Delete</kbd> do nothing on what is built in or in a read-only library. Changes to the library are not steps of undo: a deleted item comes back from the system's trash, and a renamed or moved one is renamed or moved back.
