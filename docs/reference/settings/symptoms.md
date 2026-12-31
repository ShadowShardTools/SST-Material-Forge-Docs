---
title: Settings by symptom
description: What you see, and the setting that helps — memory notices, blurry maps, slow opening, large files, late models, HDR, keys, text size and themes that hide part of the editor.
sidebar_position: 9
---

Find what you see, then the setting that helps. Each links to its full entry, with its default and what it costs. For problems no setting fixes — the GPU not found, a driver reset — see [Troubleshooting](../troubleshooting.md).

## Speed and memory {#speed-and-memory}

| What you see | What helps |
| --- | --- |
| Moving around a large graph, nodes you go back to are computed again. | Raise [GPU memory for node outputs](editor.md#gpu-memory-for-node-outputs): Auto never gives more than 4 GB, so on a large card choose **8 GB**. |
| Out-of-memory notices, nodes failing after one, or the editor slowing everything else on the computer. | Lower [GPU memory for node outputs](editor.md#gpu-memory-for-node-outputs) and the scene's [Map limit](../properties/scene.md#map-limit); close materials you are not using. After running out once, the editor already works with half the amount until it restarts. |
| A notice says "Some 3D View maps are shown at 2048 × 2048" (or 4096 × 4096). | The 3D View's large copies did not fit in GPU memory. Nothing is lost — materials keep their resolution, and exports use it. Lower the scene's [Map limit](../properties/scene.md#map-limit) to stop the notice, or free GPU memory. |
| The 3D View shows a material blurrier than its resolution. | Raise the scene's [Map limit](../properties/scene.md#map-limit) — if the card has the memory. To judge one node at full size, use the Node View's own **Resolution** instead. |
| While you drag a setting, the result looks soft or blocky until you let go. | That is [Lower resolution while dragging](editor.md#lower-resolution-while-dragging), keeping the drag fluid. Turn it off to see full detail while you drag. |
| Edits of a 4096 or 8192 material show only after a long wait. | Turn [Lower resolution while dragging](editor.md#lower-resolution-while-dragging) back on: a material too large to evaluate whole is then shown at 2048 at once while you edit it. |
| A scene of many models draws slowly in the Raster view. | Keep the scene's [Occlusion culling](../properties/scene.md#occlusion-culling) on, and try a lower the scene's [Map limit](../properties/scene.md#map-limit). |
| A model appears a frame late from behind another as you orbit fast. | Turn the scene's [Occlusion culling](../properties/scene.md#occlusion-culling) off. |
| A large graph is hard to take in on screen. | [Node thumbnails](editor.md#node-thumbnails) **None** makes every node shorter; [Show mini map](editor.md#show-mini-map) shows the whole graph. |

## Projects and files {#projects-and-files}

| What you see | What helps |
| --- | --- |
| A project takes long to open, evaluating every material. | Turn on [Save evaluated materials in projects](editor.md#save-evaluated-materials-in-projects) and save once: it then opens with its materials shown at once. |
| Project files are too large to share or keep in version control. | Turn off [Save evaluated materials in projects](editor.md#save-evaluated-materials-in-projects) and save; in the desktop app, link large textures and models to their files instead of keeping them in the project (see [Linked files](../../how-to/images-and-resources.md#linked-files)). |
| A texture changed in another application, but the project still shows the old one. | A file kept in the project does not follow its file on disk. In the desktop app, right-click it in the Explorer and choose **Link to file** (see [Linked files](../../how-to/images-and-resources.md#linked-files)). |
| Work was lost when the editor closed unexpectedly. | Keep [Autosave for recovery](editor.md#autosave-for-recovery) on, at a short interval; see [Recovering work](../../how-to/recover-work.md). |
| The Export dialog does not offer your studio's presets. | Choose the [Preset file](editor.md#preset-file); after editing the file, press **Read again**. If the SSTMF_PRESET_FILE environment variable names another file, it wins. |
| The asset library is empty after moving to a new computer. | Point the library's [Folder](editor.md#library-folder) at where the library is; a settings file does not carry it. |

## Display {#display}

| What you see | What helps |
| --- | --- |
| Highlights in the 3D View look clipped at white on an HDR display. | Turn on [HDR output](display.md#hdr-output) and use the **Luma preserving** tone mapper (see [Color](../../concepts/color.md)); set [Peak brightness](display.md#peak-brightness) to the display's rating. |
| The Display page says the display shows the standard range only. | Turn HDR on in the system's display settings; the page follows as soon as it changes. |
| The 3D View's whites look brighter or dimmer than other windows. | Set [Standard white](display.md#standard-white) to the system's SDR content brightness. |
| Bright highlights look flat, or crushed together. | Lower [Peak brightness](display.md#peak-brightness) to the display's true rating; set too high, everything above its peak clips. |

## Keys {#keys}

| What you see | What helps |
| --- | --- |
| A key does one thing in the 3D View and another elsewhere. | The 3D View's commands hold only while it is the panel you are working in; see [Shortcuts](shortcuts.md#changing-a-key). |
| "… is already used by …" when you bind a key. | Bind another combination, or first give the other command a different key. |
| A key you bound stopped working, or you want the defaults back. | Each row's reset arrow on the [Shortcuts](shortcuts.md) page, or **Reset all to defaults**. |

## Looks and reading {#looks-and-reading}

| What you see | What helps |
| --- | --- |
| Text is too small, or too large. | [Text size](appearance.md#text-size); [Density](appearance.md#density) for the height of rows. |
| Panels, rows or wires are hard to tell apart. | [Border width](appearance.md#border-width), [Wire width](appearance.md#wire-width), or the [Light](appearance.md#theme-in-use) theme. |
| Fading and sliding menus are distracting or uncomfortable. | [Motion](appearance.md#motion) **Off**. |
| The mini map covers nodes you are working on. | [Mini map position](editor.md#mini-map-position), [Mini map opacity](editor.md#mini-map-opacity), or turn off [Show mini map](editor.md#show-mini-map). |
| Nodes never quite line up. | [Snap to grid](editor.md#snap-to-grid). |
| A theme hid part of the editor, even the menu. | <kbd>Ctrl</kbd>+<kbd>,</kbd> opens Settings, which never takes a theme's stylesheet: clear the part's **Hidden** row, or choose **Dark**. See [If a theme hides what you need](appearance.md#safe-start). |

## Settings themselves {#settings-themselves}

| What you see | What helps |
| --- | --- |
| Your settings did not come with you to another computer. | Settings belong to the machine: export them from [Backup](backup.md) and import them there. Set the library's folder and the preset file again. |
| A new year's version started without a change you made since in the old one. | A new year's version copies the earlier year's settings once, the first time it starts; after that each year keeps its own (see [Where settings are kept](index.md#this-machine)). Export from the old one and import into the new. |
| You changed many settings and want to start over. | **Reset page…** on the Editor, Display and Import pages, and the **Dark** theme (see [Putting settings back](index.md#reset)). |
