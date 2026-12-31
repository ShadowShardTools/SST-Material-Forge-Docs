---
title: Recommended settings
description: Settings to start from for a laptop with integrated graphics, a large graphics card, working at 8k, a GPU at the minimum, large scenes, an HDR display, small project files, a studio's machines, and easier reading.
sidebar_position: 13
---

The defaults suit most machines: **Auto** works out GPU memory and the 3D View's map limit from the graphics card it finds. This page suggests where to go from there, situation by situation. Most suggestions are settings of the Settings window (**Edit → Settings…**, <kbd>Ctrl</kbd>+<kbd>,</kbd>), which are this machine's. **Map limit** and **Occlusion culling** are each scene's own, saved with the project: click the scene in the Explorer and set them in Properties (see [Scene](../reference/properties/scene.md)). Each links to its full entry, with what it costs. Change one thing at a time, and keep a copy of your settings first from **Settings → Backup → Export all settings…**, as Settings has no undo.

The editor cannot read how much memory a graphics card has — the browser engine it runs on never tells — so Auto estimates it from the card's family and limits. The list beside **Auto** says what it gives on your machine, as "Auto (2 GB on this GPU)". If you know your card has more, or less, than Auto supposes, a fixed choice is the way to say so.

## A laptop with integrated graphics {#integrated-graphics}

Integrated graphics share the computer's memory with everything else, so the editor asks for less: Auto takes a quarter of what it estimates rather than a third.

| Setting | Suggested | Why |
| --- | --- | --- |
| [GPU memory for node outputs](../reference/settings/editor.md#gpu-memory-for-node-outputs) | Auto, or **1 GB** | Leaves the shared memory to the system and other applications. |
| [Map limit](../reference/properties/scene.md#map-limit), of the scene | **2048 × 2048** | Each 4096 copy in the 3D View holds four times the memory of a 2048 one. |
| [Lower resolution while dragging](../reference/settings/editor.md#lower-resolution-while-dragging) | On | Keeps dragging a setting fluid. |
| [Node thumbnails](../reference/settings/editor.md#node-thumbnails) | **Plane**, or **None** on a large graph | Shorter nodes fit more of the graph on a small screen. |
| [Density](../reference/settings/appearance.md#density) | 0.9 | More rows fit on a small screen. |

Keep each material's own **Resolution** at 1024 or 2048 while you build it, and export at the size you need: exports render at any resolution, in tiles if need be (see [Resolution and GPU memory](../concepts/resolution-and-gpu-memory.md)).

## A large graphics card {#large-graphics-card}

A card with 16 GB or more has room to keep more of a large graph and to show 8k maps.

| Setting | Suggested | Why |
| --- | --- | --- |
| [GPU memory for node outputs](../reference/settings/editor.md#gpu-memory-for-node-outputs) | **8 GB** | Auto never gives more than 4 GB, however large the card; more means fewer nodes computed again as you move around a large graph. |
| [Map limit](../reference/properties/scene.md#map-limit), of the scene | Auto | Gives 8192 × 8192 on cards likely to have 12 GB or more. |
| [Occlusion culling](../reference/properties/scene.md#occlusion-culling), of the scene | On | Large scenes still draw faster with it. |

## Working at 8k {#working-at-8k}

Materials at 8192 × 8192 are edited in tiles where they do not fit GPU memory whole; these settings keep that smooth.

| Setting | Suggested | Why |
| --- | --- | --- |
| [Lower resolution while dragging](../reference/settings/editor.md#lower-resolution-while-dragging) | On | An 8192 material is drafted at a quarter of its size while you drag, and one too large to evaluate whole is shown at 2048 at once while you edit it, then refined in tiles. |
| [GPU memory for node outputs](../reference/settings/editor.md#gpu-memory-for-node-outputs) | **8 GB** on a 16 GB card or larger | An 8192 node output in full float holds 1 GB; more room means fewer tiles and fewer recomputes. |
| [Map limit](../reference/properties/scene.md#map-limit), of the scene | **8192 × 8192** on 12 GB or more, else **4096 × 4096** | To see 8k detail in the 3D View. The material keeps its resolution whatever this says. |
| [Save evaluated materials in projects](../reference/settings/editor.md#save-evaluated-materials-in-projects) | On, or off for version control | On, the project opens at once but carries every map at 8k; off, the file stays small and materials are evaluated as it opens. |
| [Autosave for recovery](../reference/settings/editor.md#autosave-for-recovery) | **Every 5 minutes** | The copy of a very large project takes a moment to write. |

## A GPU at the minimum {#minimum-gpu}

On a card with little memory, one the editor knows nothing about, or a software renderer (the processor imitating a graphics card), Auto already gives the least: 256 MB for node outputs and 2048 × 2048 for the 3D View. Keep both at **Auto**, keep [Lower resolution while dragging](../reference/settings/editor.md#lower-resolution-while-dragging) on, set [Node thumbnails](../reference/settings/editor.md#node-thumbnails) to **None** on large graphs, and keep materials at 512 or 1024 while you build them. Every feature still works; it takes longer. If the start screen says your graphics card is not being used, fixing its driver is the real cure (see [Troubleshooting](../reference/troubleshooting.md)).

## Large scenes {#large-scenes}

For scenes of many models and materials — a building, a street:

- Keep the scene's [Occlusion culling](../reference/properties/scene.md#occlusion-culling) on: the Raster view skips what is hidden behind other models.
- Lower the scene's [Map limit](../reference/properties/scene.md#map-limit) to **2048 × 2048** while you lay the scene out, and raise it again to judge close-ups.
- Keep [Save evaluated materials in projects](../reference/settings/editor.md#save-evaluated-materials-in-projects) on, so the scene opens with every material shown at once.

## An HDR display {#hdr-display}

1. Turn HDR on in the system's display settings. The [Display](../reference/settings/display.md) page says when the display it is on shows HDR.
2. Leave [HDR output](../reference/settings/display.md#hdr-output) on.
3. Set [Peak brightness](../reference/settings/display.md#peak-brightness) to the display's HDR rating — HDR1000 is **1000 nits**.
4. Set [Standard white](../reference/settings/display.md#standard-white) to the system's SDR content brightness.
5. Use the **Luma preserving** tone mapper in the camera's render profile: only it, and **None**, show highlights past white (see [Color](../concepts/color.md)).

Renders and exports are the same whatever these say.

## Small project files {#small-project-files}

To share projects by mail or keep them in version control:

- Turn off [Save evaluated materials in projects](../reference/settings/editor.md#save-evaluated-materials-in-projects), then save: the file is written without its materials' maps, at the cost of evaluating them as it opens.
- In the desktop app, bring large textures and models in with **Link files…** rather than **Import files…**: the project keeps where they are rather than the files (see [Linked files](images-and-resources.md#linked-files)). Everyone who opens it then needs the same files at the same places.

## A studio's machines {#studio-machines}

To give every artist the same setup:

1. Set up one machine, then export its settings from **Settings → Backup → Export all settings…**, and import the file on each of the others (see [Backup](../reference/settings/backup.md)). Shortcuts and themes come with it.
2. Point each machine's [Preset file](../reference/settings/editor.md#preset-file) at the studio's shared preset file — or name it in the SSTMF_PRESET_FILE environment variable, which wins on every run of the editor and the command line.
3. Set the asset library's [Folder](../reference/settings/editor.md#library-folder) on each machine; a settings file does not carry it.

## Easier to read {#easier-to-read}

For larger text, clearer edges and less movement, change the theme's [style](../reference/settings/appearance.md#style). The first change copies the Dark or Light theme, so the original stays as it was; name your copy and keep it, or export it to use elsewhere.

| Setting | Suggested | Why |
| --- | --- | --- |
| [Theme](../reference/settings/appearance.md#theme-in-use) | **Light**, or **Dark** | Whichever reads better for you, as a starting point. |
| [Text size](../reference/settings/appearance.md#text-size) | 1.2 to 1.5 | Every text of the editor, larger; the graph zooms instead. |
| [Density](../reference/settings/appearance.md#density) | 1.2 | Taller rows and larger targets for the pointer. |
| [Border width](../reference/settings/appearance.md#border-width) | 2 px | Panels, rows and fields stand apart. |
| [Icon size](../reference/settings/appearance.md#icon-size) | 1.25 | Larger icons. |
| [Wire width](../reference/settings/appearance.md#wire-width) | 2 | Wires easier to follow across the graph. |
| [Scrollbar width](../reference/settings/appearance.md#scrollbar-width) | 14 px | Easier to grab. |
| [Motion](../reference/settings/appearance.md#motion) | **Off** | Menus and highlights change at once, without fading or sliding. |

For stronger contrast, change the colors under **Text** and **Surfaces** on the Appearance page — **Text, emphasised** and **Text** lighter on Dark, for instance — and the **Accent**, which marks focus and what is chosen. Every key can also be moved to one easier to reach on the [Shortcuts](../reference/settings/shortcuts.md) page.
