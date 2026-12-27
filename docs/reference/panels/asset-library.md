---
title: Asset Library
description: The Asset Library panel — its folder list, toolbar, views, every kind of asset, thumbnails, right-click menus, drag and drop and keys.
sidebar_position: 7
---

The Asset Library panel browses your asset library: the packages, textures, environment maps, vector images, fonts, models, color LUTs, IES profiles, custom nodes, themes and plugins you keep between projects, and those SST Material Forge comes with. **Window → Asset Library** opens it, under the graph as a tab beside Nodes and the Console, or brings it forward if it is open; there is only ever one. The start screen shows the same library in its **Asset Library** tab.

This page describes every part of the panel. For the tasks — finding an asset and using it, keeping things in the library, organising it — see [The asset library](../../how-to/asset-library.md); for where the library is kept on disk and how to share one, see [Asset libraries on disk and shared](../../how-to/asset-libraries-on-disk.md).

![The Asset Library panel: the folder list with Built-in and Library on the left, the toolbar along the top, and on the right two colored folders and a package, textures, a drawing, a model, a theme, a color LUT, an IES profile and a custom node, each pictured](/img/guide/asset-library/asset-library-panel.png)

## Layout {#layout}

| Part | Where | What it holds |
| --- | --- | --- |
| [Toolbar](#toolbar) | Along the top | Where you are, the search, the kind, the view size, **New folder** and **Import files** |
| [Folder list](#folder-list) | Down the left | The two sections, **Built-in** and **Library**, with their folders |
| [Items](#folders-and-items) | On the right | The folders of the folder shown, then its assets — or, while you search, every asset that matches |

The panel opens on the top of **Library**, your own section.

## In the editor and on the start screen {#editor-and-start-screen}

Both show the same library and offer the same folders, search, views, menus and keys, with one difference: the start screen has no project yet. There, an asset has no **Add to project**, double-clicking one does nothing unless it is a theme or a plugin, and an asset dragged out goes nowhere. Organising — folders, colors, renaming, moving, deleting, importing — works the same in both. Each remembers its own view size.

## Folder list {#folder-list}

| Row | What it is |
| --- | --- |
| **Built-in** (a padlock) | What SST Material Forge comes with: today **HDRIs** (the environment maps of the 3D View, textures that can be added as environment maps), **Models** (the primitives) and **Themes** (**Dark** and **Light**). Used and copied, never changed |
| **Library** | Your own assets, kept between projects, in folders of your own |
| A folder | Shown in its color, if it has one, under the section or folder it is in |

- **Click** a row to show that section or folder on the right.
- The arrow before a row folds its folders away or out again. The folders on the way to the one shown always stay open.
- **Right-click** a folder of yours for its [menu](#right-click-menus). A built-in folder's menu only opens it.
- **Drop** an item on a folder of yours, on **Library**, or on the empty space below the rows (the top of Library) to move it there. Built-in takes no drops.

## Toolbar {#toolbar}

| Control | What it does |
| --- | --- |
| **Up one folder** | Goes up to the folder the shown one is in. Shown only inside a folder |
| The folder path | The section's name, then each folder down to the one shown: click one to go back to it. At the top of a section it is empty |
| **Search assets** | Shows the assets whose names hold every word typed, from the folder shown and every folder inside it (see [Search and kind](#search-and-kind)) |
| **Kind** | **All kinds**, or one: **Packages**, **Textures** (EXR and HDR files among them), **Vector Images**, **Fonts**, **Models**, **Color LUTs**, **IES Profiles**, **Nodes** (custom nodes), **Themes** or **Plugins** |
| **View size** | A slider with five stops: **List**, **Small tiles**, **Medium tiles**, **Large tiles**, **Extra large tiles** (see [Views](#views)) |
| **New folder** | Makes a folder in the folder shown, called New Folder, with its name ready to type over |
| **Import files** | Asks for files and keeps them in the folder shown. A file of a kind the library does not hold is left out, and named in a notice |

**New folder** and **Import files** are greyed out in Built-in, which is the application's own.

## Search and kind {#search-and-kind}

Typing in **Search assets**, or choosing a kind, turns the folder shown into a search:

- It looks through the folder shown **and every folder inside it**, within its section. Search from the top of **Library** to search all of your own assets, from **Built-in** to search what the application comes with.
- An asset is shown when its **name** — its file name without the extension — holds **every word** typed, in any order and as part of a longer word, whatever the case: `brick` finds Red Bricks, `red bri` finds it too. Folder names, kinds and extensions are not searched.
- **Kind** shows one kind of asset only. On its own, with the search empty, it lists every asset of that kind in the folder shown and every folder inside it.
- Folders are not shown while searching; each asset is in the place it is kept, which its tooltip and menu act on as usual.
- **Nothing here matches.** means nothing in the folder shown, or inside it, fits. Clear the search and set **Kind** back to **All kinds** to see the folder again.

![Searching the top of the Library for "stone" with the kind set to Textures: the two stone textures kept two folders down are shown, and nothing else](/img/guide/asset-library/asset-library-search.png)

## Folders and items {#folders-and-items}

On the right are the folder's own folders, by name, then its assets, by name. Each asset is a picture of itself (see [Thumbnails](#thumbnails)) with its name under it — the file name without its extension — and its kind: **Package**, **Texture**, **Environment**, **Vector Image**, **Font**, **Model**, **Color LUT**, **IES Profile**, **Node**, **Theme** or **Plugin**. A folder is shown in its color. Point at an item for its full file name and kind (a folder: its path).

Click an item to pick it; one item is picked at a time. Double-click a folder, or press <kbd>Enter</kbd> on it, to open it; double-click an asset to use it (see [Kinds of asset](#kinds)).

When there is nothing to show, the panel says why: **Nothing in this folder yet**, with where the library is kept, in an empty folder of yours; **Nothing built in here.** in an empty built-in one; **Nothing here matches.** for a search.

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

## Kinds of asset {#kinds}

What a file is follows from its extension. A file whose extension is not one of these is not an asset: it is left out when imported, and not listed when it is put in the library's folder by other means.

| Kind | Files | Double-click, or **Add to project** | Dropped on the graph |
| --- | --- | --- | --- |
| **Packages** | `.sstmfpkg` | Added to the project as a package of its own, beside its packages, with everything it holds | Added to the project, as on a double-click; no node is made |
| **Textures** | `.png` `.jpg` `.jpeg` `.webp` `.gif` `.bmp` `.tga` `.tif` `.tiff` `.exr` `.hdr` `.jxl` | Copied into **Resources › Textures** | A **Constant** of type **Texture** reading it |
| **Vector Images** | `.svg` | Copied into **Resources › Vector Images** | An **SVG** node drawing it |
| **Fonts** | `.ttf` `.otf` `.woff` `.woff2` | Copied into **Resources › Fonts** | A **Text** node set in it |
| **Models** | `.glb` `.gltf` `.obj` `.fbx` `.stl` | Copied into **Resources › Models** | A **Constant** holding the model — or, dropped on a node that takes a model, that node's model setting |
| **Color LUTs** | `.cube` | Copied into **Resources › Color LUTs** | Added to the project only |
| **IES Profiles** | `.ies` | Copied into **Resources › IES Profiles** | Added to the project only |
| **Nodes** | `.sstmfsl` | Copied into **Custom Nodes** | The custom node itself |
| **Themes** | `.sstmftheme` | Made the editor's theme; never added to a project | Nothing |
| **Plugins** | `.zip` | Installed, once you agree to what it may do; never added to a project | Nothing |

An asset added to the project goes into that folder of the package of what is picked in the Explorer — or of the first package — and into the picked folder itself when that is a folder of the right kind. A notice says **Added "*name*" to the project**. The project keeps its own copy, so it opens the same where the library is different or gone. What each kind is for is explained in [Images, models and other resources](../../how-to/images-and-resources.md), [Custom node language](../custom-node-language.md) and [Theme the app](../../how-to/theme-the-app.md).

### EXR and HDR files {#exr-and-hdr}

An `.exr` or `.hdr` file is a **texture** by its name, as any image is: a height map, a bake in float, a panorama — wherever it is kept, Built-in's **HDRIs** among them. Double-clicking one adds it as a texture, and so does dragging it onto the graph. Its menu offers both: **Add to project as texture**, or **Add to project as environment map**, which adds it into **Resources › Textures** as an image whose **Texture Type** is **Environment**, ready for an environment's **Map** (see [Texture Type](../../how-to/images-and-resources.md#texture-type)). The **Asset Library** tab of the **Map** field's window lists the built-in maps and every EXR or HDR of yours, and adds one chosen there the same way. **Copy to My Library** copies a built-in map to the top of your Library, like any asset, where it is a texture as it was.

### Packages {#packages}

A package in the library is a `.sstmfpkg` file, the same file **Export package…** writes in the Explorer: materials, subgraphs, profiles, custom nodes and the files they use. Added to a project, it comes in as a package of its own, beside the project's. The materials, subgraphs and profiles inside the library's packages are also offered by the fields that choose one — **Select material**, **Select subgraph**, a profile's field — under their **Asset Library** tab; choosing one adds its package to the project.

### Custom nodes {#custom-nodes}

A custom node in the library is its source, a `.sstmfsl` file. Every one, in whatever folder, is offered in the node menu under **Custom** in every project (a search there says **Custom › My Library**); adding one from there copies it into the project's **Custom Nodes**, as a double-click here does. An [effect](../custom-nodes/effects.md) or a [material shader](../custom-nodes/material-shaders.md) kept here is offered where one is chosen in Properties, under **My Library**, and copied in the same way. Built-in holds no custom nodes. A node whose source does not compile stays in the library but is not offered in the menu. See [Custom node language](../custom-node-language.md).

### Models {#models}

A model dragged onto the [3D View](./3d-view/index.md) is copied into the project and added to the scene shown, at its real size, picked and framed. Only the model's own file is copied: a `.gltf` whose geometry or textures are in files beside it brings none of them, so keep such a model as a `.glb`.

### Themes {#themes}

A theme is how the editor looks, never part of a project. Double-click it, or choose **Use theme** in its menu, to make it the editor's theme — on the start screen too. A built-in theme is simply chosen; one of yours is added to your themes in **Settings → Appearance** the first time, and chosen from there after. See [Theme the app](../../how-to/theme-the-app.md).

### Plugins {#plugins}

A plugin is a program that adds commands, panels, nodes and presets to the editor. Double-click it, or choose **Install plugin…** in its menu: you are told what it may do, and nothing of it runs before you agree (see [Install a plugin](../dialogs/install-plugin.md)). Installed, it is copied to your computer and runs from there, so it works without the library too. When the library gets a newer version of a plugin you have, the editor tells you, and the [Plugins page](../settings/plugins.md#newer) of Settings updates it. Plugins are saved here from the [Plugins page](../settings/plugins.md) of Settings, and run in the desktop app only. Any `.zip` is listed as a plugin; one that holds none says so when you install it.

## Thumbnails {#thumbnails}

Each asset is shown by a picture of itself, drawn the first time it is shown and kept:

| Kind | Pictured by |
| --- | --- |
| Package | The 3D View's picture saved in the file, when it was saved while the 3D View showed one of its materials; otherwise its icon |
| Texture | The image, its middle square; a high dynamic range image brought down to the screen's range |
| Vector image | The whole drawing |
| Font | "Aa" set in it |
| Model | The model in grey clay, seen from a little above |
| Color LUT | Every hue across and light to dark down, through the table: what it does to color |
| IES profile | The light the fixture throws on a wall behind it, from near the top, aimed down |
| Theme | The editor drawn small in its colors |
| Custom node, plugin | Its icon, always |

- **Drawn once, kept.** Pictures are drawn one at a time, in the background, as items are first shown; a folder of large EXRs takes a moment the first time and none after. They are kept between runs, outside the library's folder, by the file's path, size and time: a file changed on disk is pictured again, and one renamed or moved in the panel keeps its picture. The environment maps that ship with the application come with their pictures.
- **Images are decoded away from the editor**, so a large image never holds it still while it is pictured.
- **Models are drawn with care.** A model is read and drawn in software, away from the editor, one at a time, given a minute at most. A model too large to read for a picture is never read for one — roughly an FBX above 96 MB, an OBJ above 128 MB, a glTF above 256 MB, a GLB or STL above 300 MB — and is shown by its icon. So is one that could not be drawn, ran out of time, or was being drawn when the editor last stopped: such a model is not tried again until its file changes, so a model that brings the editor down does so only once.
![The built-in Models folder at large tiles: the cube, cylinder, plane, sphere and torus knot, each pictured in grey clay](/img/guide/asset-library/asset-library-built-in.png)

- **An icon instead of a picture** means one of the above, or a file that could not be read — see [Troubleshooting](../../how-to/asset-library.md#a-thumbnail-is-an-icon).

## Right-click menus {#right-click-menus}

| Right-clicked | Entries |
| --- | --- |
| An asset of yours | **Add to project** — for an EXR or HDR, **Add to project as texture** and **Add to project as environment map**; for a theme, **Use theme** instead; for a plugin, **Install plugin…** (desktop) — then **Rename**, **Show in folder** (desktop) and **Delete** |
| A built-in asset | **Add to project** (or its EXR and HDR pair, or **Use theme**), then **Copy to My Library** |
| A folder of yours | **Open**, **New folder inside**, **Rename**, **Folder color…**, **Show in folder** (desktop), **Delete** |
| A built-in folder | **Open** |
| Empty space in a folder of yours | **New folder**, **Import files…**, **Show in folder** (desktop) |
| Empty space in a built-in folder | No menu |

On the start screen there is no project, so the **Add to project** entries are left out; **Use theme** and **Install plugin…** stay.

| Entry | What it does |
| --- | --- |
| **Add to project** | Copies the asset into the project (see [Kinds of asset](#kinds)) |
| **Use theme** | Makes the theme the editor's |
| **Install plugin…** | Says what the plugin may do and asks whether to install it. Desktop only |
| **Copy to My Library** | Copies a built-in asset to the top of your Library, shows it there and picks it, to change as your own |
| **Open** | Shows the folder |
| **New folder**, **New folder inside** | Makes a folder in the folder shown, or in the one right-clicked, with its name ready to type |
| **Import files…** | Asks for files and keeps them in the folder shown |
| **Rename** | Puts the name in a field to type over: <kbd>Enter</kbd> or clicking away keeps it, <kbd>Esc</kbd> puts the old one back. A file keeps its extension whatever is typed |
| **Folder color…** | A row of swatches: **None**, **Red**, **Orange**, **Yellow**, **Green**, **Teal**, **Blue**, **Purple** or **Pink**. The color is shown in the folder list and on the folder's tile; <kbd>Left</kbd> and <kbd>Right</kbd> move between swatches, <kbd>Esc</kbd> closes it |
| **Show in folder** | Opens the system's file manager on it: a file shown in its folder, a folder opened. Desktop only |
| **Delete** | Asks first (see [Other dialogs](../dialogs/others.md#asset-library-delete)). A folder goes with everything in it. On the desktop it goes to the system's trash, where it can be restored; in a browser it cannot be undone. Projects that use it keep their own copy |

![The right-click menu of an HDR file kept in the Library: Add to project as texture, Add to project as environment map, Rename and Delete](/img/guide/asset-library/asset-library-menu.png)

## Drag and drop {#drag-and-drop}

| Drag | Onto | What happens |
| --- | --- | --- |
| Files from your system | The panel | Kept in the folder shown — in Built-in, at the top of your Library, which is then shown. A file of a kind the library does not hold is left out and named |
| An item or folder of yours | A folder of yours, on the right or in the folder list; **Library**; or the empty space below the list's rows | Moved there. Not into itself, nor where it already is; refused where something of the same name is already there |
| An asset | The [graph](./graph/adding-nodes.md#drag-and-drop) | Copied into the project and used there: see the last column of [Kinds of asset](#kinds) |
| An asset | A folder of the [Explorer](./explorer/index.md) | Copied into the project, into that folder when it is a folder of the asset's kind, otherwise into its kind's folder of the package dropped in. A package is added as a package of its own |
| A model | The [3D View](./3d-view/index.md) | Copied into the project and added to the scene shown. Other kinds are not taken |

Built-in items can be dragged out to the graph, the Explorer and the 3D View, but not moved.

## Keyboard and mouse {#keyboard-and-mouse}

| Keys or mouse | On | What it does |
| --- | --- | --- |
| Click | An item | Picks it |
| Double-click, or <kbd>Enter</kbd> | A folder | Opens it |
| Double-click, or <kbd>Enter</kbd> | An asset | Adds it to the project; a theme becomes the editor's theme, and a plugin is offered to be installed. On the start screen, only a theme or a plugin does anything |
| <kbd>F2</kbd> | An item of yours | Renames it |
| <kbd>Delete</kbd> | An item of yours | Deletes it, after asking |
| Right-click, <kbd>Shift</kbd>+<kbd>F10</kbd> or the menu key | An item | Opens its [menu](#right-click-menus) |
| Right-click, <kbd>Shift</kbd>+<kbd>F10</kbd> or the menu key | A folder in the folder list | Opens its [menu](#right-click-menus) |
| Right-click | Empty space | Opens the folder's menu |
| <kbd>Tab</kbd> | | Moves between the toolbar's controls and the items |
| <kbd>Home</kbd>, <kbd>End</kbd>, <kbd>Left</kbd>, <kbd>Right</kbd> | **View size** | List, Extra large tiles, or one stop down or up |
| <kbd>Enter</kbd> / <kbd>Esc</kbd> | The rename field | Keeps the name / puts the old one back |
| Drag | An item | Moves it to a folder, or uses it in the graph, the Explorer or the 3D View (see [Drag and drop](#drag-and-drop)) |

<kbd>F2</kbd> and <kbd>Delete</kbd> do nothing on a built-in item. Changes to the library are not steps of undo: a deleted item comes back from the system's trash, and a renamed or moved one is renamed or moved back.
