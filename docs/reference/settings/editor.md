---
title: Editor
description: Every setting on the Editor page — the graph, GPU memory, saving evaluated materials, imported files, the asset library's folder, other libraries, the studio preset file and recovery autosave — with its default, its choices, and when to change it.
sidebar_position: 2
---

How the editor behaves while you build: the graph's look and behavior, how much of the graphics card it may use, what goes into a project file, where the asset library lives and how often unsaved work is copied for recovery. These are the editor's own, kept on this machine; each material keeps its own settings and presets (see [Material settings and presets](../../how-to/material-settings-and-presets.md)).

![The Settings window on its Editor page: the Graph, Performance, Imported files, Asset Library, Export and Recovery sections](/img/guide/settings/editor.png)

Every setting here applies the moment you change it, in every open window — none waits for a restart. **Reset page…** at the top puts every setting on the page back to its default, after asking; it leaves the asset library's folder, the other libraries and the studio preset file as they are (see [Putting settings back](index.md#reset)).

| Setting | Default | Section |
| --- | --- | --- |
| [Snap to grid](#snap-to-grid) | Off | Graph |
| [Wire style](#wire-style) | Curved | Graph |
| [Node thumbnails](#node-thumbnails) | Plane | Graph |
| [Show the Inputs panel](#show-the-inputs-panel) | Off | Graph |
| [Show mini map](#show-mini-map) | On | Graph |
| [Mini map position](#mini-map-position) | Bottom right | Graph |
| [Mini map opacity](#mini-map-opacity) | 0.95 | Graph |
| [GPU memory for node outputs](#gpu-memory-for-node-outputs) | Auto | Performance |
| [Lower resolution while dragging](#lower-resolution-while-dragging) | On | Performance |
| [Save evaluated materials in projects](#save-evaluated-materials-in-projects) | On | Performance |
| [Link imported files](#link-imported-files) | Off | Imported files (desktop app) |
| [Folder](#library-folder) | The editor's own library folder | Asset Library (desktop app) |
| [Other libraries](#other-libraries) | None | Asset Library (desktop app) |
| [Preset file](#preset-file) | None | Export (desktop app) |
| [Autosave for recovery](#autosave-for-recovery) | Every minute | Recovery |

## Graph {#graph}

How every Graph panel draws and behaves, for every material. Each setting here applies at once, in every Graph panel of every window.

### Snap to grid {#snap-to-grid}

Nodes you move land on the graph's grid, so they line up in rows and columns.

- **Control:** checkbox. **Default:** off.
- **Applies:** at once, to nodes moved from then on; nodes already placed stay where they are.

**When to change it:** turn it on to keep a large graph tidy as you build it, or before arranging nodes into neat columns; leave it off to place nodes freely.

### Wire style {#wire-style}

How the wires between ports are drawn.

- **Choices:** **Curved** (a smooth curve), **Straight** (a straight line from port to port), **Angled** (a short level run out of each port, joined by one diagonal) or **Orthogonal** (level and upright runs only, turning halfway across with rounded corners). A wire that runs backwards, to a node left of the one it leaves, loops out and back in with Angled and Orthogonal.
- **Default:** Curved.
- **Applies:** at once. The wire button on a Graph panel's bar steps through the same styles and changes this setting too.

**When to change it:** Orthogonal and Angled read like a circuit diagram and keep a dense graph's wires apart; Straight shows at a glance where each wire goes. The style changes the look only, never the material.

### Node thumbnails {#node-thumbnails}

How each node shows its result on the graph.

- **Choices:** **None** (no thumbnail, so nodes are shorter and a large graph fits more on screen), **Plane** (the result flat), **Sphere** or **Cube** (the result wrapped on a small shape and lit from one side, to read a surface as it will be seen).
- **Default:** Plane.
- **Applies:** at once. The thumbnail button on a Graph panel's bar steps through the same modes.

**When to change it:** **None** for a large graph you navigate by name; **Sphere** or **Cube** while you tune height, normal or roughness maps, which read better lit than flat.

### Show the Inputs panel {#show-the-inputs-panel}

Shows the pane beside the graph that lists the material's inputs, in every Graph panel (see [Material settings and presets](../../how-to/material-settings-and-presets.md)).

- **Control:** checkbox. **Default:** off.
- **Applies:** at once, in every Graph panel.

**When to change it:** turn it on while you build a material's inputs and presets; leave it off for more room for the graph.

### Show mini map {#show-mini-map}

The whole graph small, in a corner of every Graph panel, with the part in view framed. Click or drag in it to move the view, and turn the wheel over it to zoom.

- **Control:** checkbox. **Default:** on.
- **Applies:** at once. The **Mini map** button on a Graph panel's bar sets the same.
- **Related:** **Mini map position** and **Mini map opacity**, indented under it, are shown only while it is on.

**When to change it:** turn it off on a small screen, or for a graph small enough to see whole.

### Mini map position {#mini-map-position}

The corner of the Graph panel the mini map sits in. Shown while **Show mini map** is on.

- **Choices:** **Bottom right**, **Bottom left**, **Top right** or **Top left**.
- **Default:** Bottom right.

**When to change it:** move it away from the part of the graph you work in most, or away from the Inputs panel's side.

### Mini map opacity {#mini-map-opacity}

How solid the mini map is: lower values let more of the graph show through it. Shown while **Show mini map** is on.

- **Range:** 0.2 to 1, in steps of 0.05. Below 0.2 the map would be lost against the graph.
- **Default:** 0.95.

**When to change it:** lower it if the mini map hides nodes behind it.

## Performance {#performance}

How much of the graphics card a graph may use, how dragging a setting is kept fluid, and whether a project carries its materials ready to show. See [Resolution and GPU memory](../../concepts/resolution-and-gpu-memory.md) for how these fit together.

### GPU memory for node outputs {#gpu-memory-for-node-outputs}

How much GPU memory the results of a graph's nodes may hold. Every node's result is kept on the GPU, so an edit only recomputes what it changes; past this amount, results that are not on screen are let go, and recomputed when they are needed again.

- **Choices:** **Auto**, **512 MB**, **1 GB**, **2 GB**, **4 GB** or **8 GB**.
- **Default:** Auto. The list says what Auto gives on this machine, as "Auto (2 GB on this GPU)".
- **Applies:** at once, from the Settings window too, in every window.

**What Auto gives:** a third of the memory the graphics card is likely to have, or a quarter on a GPU that shares the computer's memory (integrated graphics), rounded down to 64 MB, at most 4 GB and at least 256 MB. The editor cannot read how much memory a card has — the browser engine it runs on never tells — so it estimates it from the GPU's family and limits; with nothing to go on, or on a software renderer, Auto gives 256 MB.

**If the GPU runs out of memory:** the editor lets spare memory go, holds the material's results at a lower precision, and then halves this amount, for the rest of the session — Settings goes on showing what you chose. The halving lasts until the editor restarts or you choose another amount, which starts again from its own.

**When to change it:**

- Raise it on a card with plenty of memory when a large graph keeps recomputing nodes you go back to — Auto never gives more than 4 GB, however large the card.
- Lower it when the editor shares the GPU with other heavy applications, or when you see out-of-memory notices.
- More memory means fewer recomputes as you move around a large graph; it does not make a single evaluation faster.

### Lower resolution while dragging {#lower-resolution-while-dragging}

While a setting is dragged, what it changes renders at a lower resolution, and sharpens the moment the drag ends.

- **Control:** checkbox. **Default:** on.
- **Applies:** at once.
- **How much lower:** a material at 1024 or 2048 is drafted at half its size; at 4096 or 8192, at a quarter; below 1024 it is never drafted, as it is quick enough whole.
- **Large materials:** a material too large to evaluate whole in GPU memory is shown at 2048 while you edit it, then refined in tiles at its own size once edits settle. Turned off, its edits show only once its tiles are in.

**When to change it:** leave it on for fluid dragging. Turn it off to judge fine detail while you drag — at the cost of slower, choppier updates on large materials.

### Save evaluated materials in projects {#save-evaluated-materials-in-projects}

Keeps every material as it was last evaluated in the project's own file, and nowhere else. A project then opens with its materials shown at once in the 3D View, on any machine, and only a material that has changed since — itself, a subgraph or image it uses, or its resolution — is evaluated again, as is one you open to edit.

- **Control:** checkbox. **Default:** on.
- **Applies:** to the next save and the next project opened. Turned off, every material is evaluated as a project opens, and a project saved then is written without them.

Each material is kept with smaller copies of its maps, from a quarter of its size down to 64 × 64 — about a twelfth more — so the 3D View shows a material far away without reading its full maps.

**When to change it:** turn it off to make project files smaller — for sharing, or for version control — at the cost of a slower open, as every material shown is evaluated again. Turn it back on and save to keep them again. Off, while [Stream 3D View maps](3d-view.md#stream-3d-view-maps) is on, the maps of materials you are not editing are still kept in memory, never in the file, so they can be shown at the size the 3D Views need.

## Imported files {#imports}

Shown in the desktop app only: a browser is never told where a file is on disk.

### Link imported files {#link-imported-files}

A file imported from disk is linked to it: the project keeps where the file is rather than the file itself, and reads it again by itself whenever it changes there (see [Linked files](../../how-to/images-and-resources.md#linked-files)).

- **Control:** checkbox. **Default:** off — imported files are kept in the project.
- **Applies:** to files imported from then on. Each file can be linked or kept in its own Properties, whatever this says.

**When to change it:** turn it on when textures and models are edited in other applications while you work, so the project follows them. Leave it off for a project that must open anywhere on its own: a linked file that is missing on another machine is kept as missing.

## Asset Library {#library}

Where the [asset library](../../how-to/asset-library.md) is kept: the packages, textures, environments, vector images, fonts, models, color LUTs, IES profiles, custom nodes and themes you keep between projects. In a browser the library is kept in the browser's own storage, so there is no folder to choose and the section says so.

### Folder {#library-folder}

The folder on this computer the library is kept in, shown in full; rest the pointer on it to read a long path.

- **Default:** the editor's own library folder, Documents › SST Material Forge › Library.
- **Applies:** at once: the library every window shows changes with it. A project keeps its own copy of everything it uses, wherever the library is.

Under it:

| Button | What it does |
| --- | --- |
| **Change…** | Picks another folder in the system's folder dialog. A folder that already holds files — another library, say — is simply used. When the library has items and the new folder is empty, it asks: **Move them there** (everything in the library goes with it), **Leave them** (use the empty folder; the items stay where they were) or **Cancel**. With one item, the buttons say **Move it there** and **Leave it**. |
| **Use the default** | Goes back to the editor's own library folder. Greyed out while that folder is in use. |
| **Show folder** | Opens the library's folder in the system's file manager. |

A line under the buttons says how the last change went, or why it could not be made.

**When to change it:** keep the library on a larger drive, or in a folder a sync service keeps, to share it between your computers. **Reset page…** never moves it.

### Other libraries {#other-libraries}

Libraries shown beside your own in the Asset Library, such as a studio's on a shared drive (see [Several libraries at once](../../how-to/asset-libraries-on-disk.md#other-libraries)). **Add another library…** asks for the folder; one that is your own library, or is inside another shown already, is refused. Each has:

| Row or button | What it does |
| --- | --- |
| **Other library** | What it is called in the Asset Library: the folder's own name to begin with, up to 60 characters |
| **Folder** | Where it is; rest the pointer on it to read a long path. To move one, remove it from the list and add the new folder |
| **Read-only** | Ticked, its assets are used and copied, and nothing in it is changed from this computer's editor. Untick it to import, rename, tag and delete in it as in your own |
| **Remove from the list** | No longer shows it. Its files stay where they are |

- **Default:** none; one just added is read-only.
- **Applies:** at once, in every window.

**When to change it:** show a studio's library here rather than choosing it as your **Folder** when you want your own assets kept apart from it.

## Export {#export}

A studio's own export presets, kept in one JSON file: the files each preset writes, packed, in their formats, bit depths and color spaces, and the normal map's convention (see [Preset files](../studio-pipeline.md#preset-files)). The desktop app reads a preset file; in a browser the section says so and has nothing to set.

### Preset file {#preset-file}

The preset file in use, or **None**. Under it, the presets it holds are listed by name — or what is wrong with the file.

- **Default:** None.
- **Applies:** the Export dialog offers the file's presets beside the engine presets the next time it opens, and the command line reads the same file.

| Button | What it does |
| --- | --- |
| **Choose…** | Picks the preset file in the system's file dialog. |
| **Clear** | Stops using the preset file. |
| **Read again** | Reads the file again, after it has been changed outside the editor. |

Where the SSTMF_PRESET_FILE environment variable names a file, it wins for every run of the editor and the command line: the section says so, and **Choose…** and **Clear** are greyed out. **Reset page…** leaves the preset file as it is.

**When to change it:** choose a file when your studio packs maps its own way (see [Exporting for an engine](../../how-to/export-for-an-engine.md)); everyone who points at the same file exports the same way.

## Recovery {#recovery}

### Autosave for recovery {#autosave-for-recovery}

While a project has unsaved changes, a copy of it is kept this often, apart from its file. If the editor closes without saving — a crash, a power cut — the copy is offered back the next time you open it (see [Recovering work](../../how-to/recover-work.md)). Your project file is only ever written when you save.

- **Choices:** **Every minute**, **Every 2 minutes**, **Every 5 minutes**, **Every 10 minutes** or **Off**.
- **Default:** Every minute.
- **Applies:** at once; the next copy is kept once that much time has passed with changes unsaved. A copy is let go once the work is saved.

**When to change it:** a longer interval for a very large project, whose copy takes a moment to write; **Off** only when you save often yourself — with it off, a crash loses everything since the last save.
