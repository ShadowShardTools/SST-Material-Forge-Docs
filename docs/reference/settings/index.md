---
title: Settings
description: The Settings window — its pages, every setting at a glance with its default, searching, when changes apply, putting settings back, and where settings are kept.
sidebar_position: 1
---

**Edit → Settings…** (<kbd>Ctrl</kbd>+<kbd>,</kbd>) opens the settings in a window of their own, so it can stay open beside the editor; the start screen has a **Settings** button too, so settings can be changed before a project is open. Settings are laid out as Properties are, in sections that fold, and a setting changed from its default shows a reset arrow beside its name.

![The Settings window: the search box and the list of pages on the left, the Editor page open on the right](/img/guide/settings/window.png)

Settings are the editor's, not a project's: they belong to this machine, and apply to every project you open on it. Whatever you change applies at once, in every open window — there is nothing to save and nothing to restart. To find your way:

- **Looking for one setting?** Type a word from its name, or what it is about, in **Search settings…** (<kbd>Ctrl</kbd>+<kbd>F</kbd>): see [Searching](#search). [All settings at a glance](#at-a-glance) lists them all.
- **Setting up a machine?** [Recommended settings](../../how-to/settings-for-your-machine.md) suggests settings for a laptop, a large card, 8k work, or easier reading.
- **Something looks or runs wrong?** [Settings by symptom](symptoms.md) points from what you see to the setting that helps.

## The pages {#pages}

The list down the left of the window holds eight pages, in this order. Click one to open it; with the list focused, <kbd>↑</kbd> and <kbd>↓</kbd> step from page to page, and <kbd>Home</kbd> and <kbd>End</kbd> go to the first and the last. Settings opens again on the page you last used, until you close the editor.

| Page | What it holds |
| --- | --- |
| [Editor](editor.md) | The graph's look and behavior, GPU memory, saving evaluated materials, imported files, the asset library's folder, the studio preset file and recovery autosave. |
| [3D View](3d-view.md) | The largest size the 3D View shows maps at, and occlusion culling. |
| [Appearance](appearance.md) | The theme: its colors, style, icons, fonts and stylesheet, and theme files. |
| [Display](display.md) | HDR output, and how bright this machine's display is. |
| [Import](import.md) | The import settings each kind of file starts with as it is imported. |
| [Shortcuts](shortcuts.md) | Every command and its key. |
| [Plugins](plugins.md) | The plugins installed: adding one, what each may do, turning it on and off, and keys for its commands (desktop app). |
| [Backup](backup.md) | Every setting as one file, to export and import, and resetting all shortcuts. |

## All settings at a glance {#at-a-glance}

Every setting the window holds apart from the theme's colors, style and parts (see [Appearance](appearance.md)) and the keys (see [Shortcuts](shortcuts.md)). Each applies at once unless the last column says otherwise.

| Setting | Page › section | Default | Applies |
| --- | --- | --- | --- |
| [Snap to grid](editor.md#snap-to-grid) | Editor › Graph | Off | To nodes moved from then on |
| [Wire style](editor.md#wire-style) | Editor › Graph | Curved | At once |
| [Node thumbnails](editor.md#node-thumbnails) | Editor › Graph | Plane | At once |
| [Show the Inputs panel](editor.md#show-the-inputs-panel) | Editor › Graph | Off | At once |
| [Show mini map](editor.md#show-mini-map) | Editor › Graph | On | At once |
| [Mini map position](editor.md#mini-map-position) | Editor › Graph | Bottom right | At once |
| [Mini map opacity](editor.md#mini-map-opacity) | Editor › Graph | 0.95 | At once |
| [GPU memory for node outputs](editor.md#gpu-memory-for-node-outputs) | Editor › Performance | Auto | At once |
| [Lower resolution while dragging](editor.md#lower-resolution-while-dragging) | Editor › Performance | On | At once |
| [Save evaluated materials in projects](editor.md#save-evaluated-materials-in-projects) | Editor › Performance | On | At the next save and the next project opened |
| [Link imported files](editor.md#link-imported-files) | Editor › Imported files | Off | To files imported from then on (desktop app) |
| [Folder](editor.md#library-folder) | Editor › Asset Library | The editor's own library folder | At once (desktop app) |
| [Preset file](editor.md#preset-file) | Editor › Export | None | When the Export dialog next opens (desktop app) |
| [Autosave for recovery](editor.md#autosave-for-recovery) | Editor › Recovery | Every minute | At once |
| [Map limit](3d-view.md#map-limit) | 3D View › Maps | Auto | At once |
| [Occlusion culling](3d-view.md#occlusion-culling) | 3D View › Performance | On | At once |
| [Theme](appearance.md#theme-in-use) | Appearance › Theme | Dark | At once, in every window |
| [HDR output](display.md#hdr-output) | Display › HDR | On | At once, on an HDR display |
| [Peak brightness](display.md#peak-brightness) | Display › HDR | 1000 nits | At once |
| [Standard white](display.md#standard-white) | Display › HDR | 200 nits | At once |
| [Color space](import.md#color-space) | Import › Images | Auto | To files imported from then on |
| [Max size](import.md#max-size) | Import › Images | Its own | To files imported from then on |
| [Alpha is premultiplied](import.md#alpha-is-premultiplied) | Import › Images | Off | To files imported from then on |
| [Fill under clear pixels](import.md#fill-under-clear-pixels) | Import › Images | Off | To files imported from then on |
| [Units](import.md#units) | Import › Models | From the file | To files imported from then on |
| [Up axis](import.md#up-axis) | Import › Models | As in the file | To files imported from then on |
| [Import cameras](import.md#import-cameras) | Import › Models | Off | To files imported from then on |
| [Import lights](import.md#import-lights) | Import › Models | Off | To files imported from then on |
| [Bounds](import.md#bounds) | Import › Vector images | Its page | To files imported from then on |
| [Padding](import.md#padding) | Import › Vector images | 0 | To files imported from then on |
| [Colors](import.md#colors) | Import › Vector images | As drawn | To files imported from then on |
| [Brightness](import.md#brightness) | Import › IES profiles | Light's intensity | To files imported from then on |

## Searching {#search}

**Search settings…**, at the top of the page list, searches every page at once: the rows of every page, every theme color and style, and every command on the Shortcuts page, which can also be found by the key it is bound to — search for Ctrl+Z to see which command uses it. Each word you type must be found somewhere in a result — its name, its section, its page, or other words it is known by: searching *vram* finds **GPU memory for node outputs**, *cache* finds **Save evaluated materials in projects**, *crash* finds **Autosave for recovery**. Results whose name starts with what you typed come first, then those whose name holds it, then the rest, each group in the order of the pages.

![Searching the Settings window for memory: the results listed with their page and section, the typed word marked in each name](/img/guide/settings/search.png)

While you search, the results take the place of the page: each with its page and section, a command with its key, and the words you typed marked in its name. A result opened shows its page scrolled to it, its section opened if it was folded, the row marked for a moment and its control focused, ready to change.

| Key | In the search box |
| --- | --- |
| <kbd>Ctrl</kbd>+<kbd>F</kbd> | Goes to the search box from anywhere in the window, its text selected. |
| <kbd>Enter</kbd> | Opens the first result. |
| <kbd>↓</kbd> | Moves into the results; <kbd>↑</kbd>, <kbd>↓</kbd>, <kbd>Home</kbd> and <kbd>End</kbd> then step through them, and <kbd>Enter</kbd> opens one. |
| <kbd>Escape</kbd> | Clears the search and shows the page again. |

## When changes apply {#when-changes-apply}

Nothing in Settings asks for a restart. Every change is kept the moment it is made and reaches every open window of the editor — and every other copy of the editor running — at once. A few apply to what happens next rather than to what is already there:

- **Save evaluated materials in projects** changes what the next save writes, and how the next project opened is shown.
- **Link imported files** applies to files imported from then on; files already imported keep their own choice, set in their Properties.
- The **Import** page's settings apply to files imported from then on; files already imported keep their own import settings.
- **Snap to grid** places nodes moved from then on; nodes already placed stay put.
- **Preset file** is read when the Export dialog next opens; **Read again** reads a file changed outside the editor.
- **Autosave for recovery** keeps its next copy once that much time has passed with changes unsaved.
- **HDR output**, **Peak brightness** and **Standard white** show only on a display that shows HDR.

One thing lasts until a restart: when the GPU runs out of memory, the editor halves **GPU memory for node outputs** for the rest of the session (see [GPU memory for node outputs](editor.md#gpu-memory-for-node-outputs)).

## Putting settings back {#reset}

Settings has no undo. Each way back to a default says what it puts back:

| Control | Where | What it does |
| --- | --- | --- |
| Reset arrow beside a row's name | Every page | Shown while that row is away from its default; puts back just that row. On the Appearance page it takes the theme's own value away, so the row follows the palette or the editor's own style again. On the Shortcuts page it puts back that command's default key. |
| **Reset page…** | The head of the Editor, 3D View and Display pages | Puts back every setting on the page, after asking — "Put the 3 changed settings on this page back to their defaults?" — with **Reset them** (**Reset it** for one) and **Cancel**. Greyed out while every setting on the page is at its default. It leaves the asset library's folder and the studio preset file alone, as they have no default of their own here. |
| **Reset all to defaults** | The head of the Shortcuts page | Puts every command back to its default key, at once. |
| **Reset all shortcuts** | Backup, under **Start again** | The same, from the Backup page. |

![Reset page… on the Editor page, asking whether to put the changed settings back](/img/guide/settings/reset-page.png)

The Appearance, Plugins and Backup pages have no **Reset page…**: themes and files have no default to go back to. To go back to the editor's own look, choose the **Dark** or **Light** theme. To keep a way back before you change much, export your settings from [Backup](backup.md) first.

## Help in the window {#help}

Each page's title has a question mark beside it, which shows what this reference says about that page in a popup (with **Open in user guide** for the same place in the user guide), and so does each section's heading, at its end, showing that section's part. <kbd>F1</kbd> shows help about whatever the pointer is over — here, the section under it, or this page of the window — and in the editor's own windows <kbd>Shift</kbd>+<kbd>F1</kbd> opens the user guide (see [Help](shortcuts.md#help)).

Rest the pointer on a row's name, or on a button, and its tooltip says what it does; once one has shown, moving along the rows shows the next at once.

## Where settings are kept {#this-machine}

Settings belong to this machine, not to a project: a project carries none of them, and opening a project on another computer shows it with that computer's settings.

- **In the desktop app** they are kept in one settings file in the system's application data folder (on Windows, %APPDATA%), in a folder named for the year of your version — `SST Material Forge 2027`, say. Every copy of the editor running reads and writes the same file: open a second copy for a second project and it starts with your settings, and a change made in one reaches the others. Each year's version keeps a folder of its own, so two years can be installed side by side; the first time a new year's version starts, its folder is made from the newest earlier year's, bringing your settings, shortcuts, themes, the asset library's place, the studio preset file and your recent projects with it.
- **In a browser** they are kept in the browser's storage for the editor's site; a private window keeps none of them past the session.

Which sections are folded is remembered there too, as are the sizes of the panes you drag. The asset library's folder and the studio preset file are kept by the desktop app apart from these settings, so a settings file does not carry them. To take your settings to another machine, or to keep a copy, export them from [Backup](backup.md).

The one exception to every window following at once is the theme's stylesheet: every editor window takes it, but the Settings window never does, so a rule that hides part of the editor can always be undone from it (see [If a theme hides what you need](appearance.md#safe-start)).
