---
title: Backup
description: Every setting as one file — exporting and importing it to keep a copy or move to another machine — and putting every shortcut back.
sidebar_position: 9
---

Every setting as one file: the editor's own, the display's, the import defaults, the shortcuts and your themes. It holds no project, no material and no scene's settings — those are saved with the project. Importing one applies the settings it carries and leaves the rest as they are.

![The Settings window on its Backup page: Export all settings… and Import all settings… under Settings file, and Reset all shortcuts under Start again](/img/guide/settings/backup.png)

The page has no **Reset page…**: it holds files and a button, not settings of its own.

## Settings file {#file}

Use it to keep a copy of your settings before you experiment, or to take them to another machine (settings belong to the machine, see [Where settings are kept](index.md#this-machine)).

| Button | What it does |
| --- | --- |
| **Export all settings…** | Saves every setting as one settings file, `sst-material-forge-settings.json`. The desktop app asks where; a browser saves it as a download. |
| **Import all settings…** | Reads a settings file of everything and applies every setting it carries at once, in every window; what it does not carry keeps its value. Settings has no undo, so export your own first if you may want them back. |

**What the file carries:** the settings of every page, the theme in use and every theme of your own, the shortcuts you changed, the 3D View's shading, the map presets you saved in a Model Bake node, which sections are folded, and the sizes of the panes you dragged.

**What it does not carry:** the asset library's folder and the studio preset file, which the desktop app keeps apart (set them again on the [Editor](editor.md) page), and anything of a project.

Settings files say what they hold, so importing the wrong one tells you rather than doing nothing. A note under the buttons says how the last export or import went:

| Note | What it means |
| --- | --- |
| Saved as sst-material-forge-settings.json. | The export was written. |
| Every setting in that file has been applied. | The import worked. |
| That file holds only the shortcuts or a theme, not every setting. | A file exported from the Shortcuts page or a theme: import it there instead. |
| That file is a theme, a project or a package, not a settings file. | A zip file was picked: open a theme on the [Appearance](appearance.md) page, and a project from **File → Open project…**. |
| That file was not exported by SST Material Forge. | A JSON file of something else. |
| That file is not readable as JSON. / That file does not say what it holds. | The file is damaged, or not a settings file. |

A file of everything also counts as a file of shortcuts or of a theme: **Import keys…** on the [Shortcuts](shortcuts.md) page and **Import theme…** on the [Appearance](appearance.md) page take the part they are about out of it.

## Start again {#reset}

| Button | What it does |
| --- | --- |
| **Reset all shortcuts** | Puts every command back to its default key, at once and without asking — the same as **Reset all to defaults** on the [Shortcuts](shortcuts.md) page. |

To put the other settings back, use **Reset page…** on the Editor, Display and Import pages, and choose the **Dark** or **Light** theme on the Appearance page (see [Putting settings back](index.md#reset)).
