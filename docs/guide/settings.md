---
title: Settings
sidebar_position: 27
description: Editor, 3D View, appearance, display, shortcuts and backup settings.
---

**Edit → Settings…** (<kbd>Ctrl</kbd>+<kbd>,</kbd>) opens the settings in a window of its own, so it can stay open beside the editor. Its settings are laid out as Properties are, in sections that fold, and a setting changed from its default shows the same reset arrow beside its name. Whatever you change there applies at once in every open window, with one exception noted below. Settings are kept in a file of their own on your computer, shared by every copy of the editor you have running: open a second copy for a second project and it starts with your settings, and a change made in one reaches the others.

The search box at the top of the page list finds any setting, theme color or shortcut on every page; <kbd>Ctrl</kbd>+<kbd>F</kbd> jumps to it. Search for a key, such as Ctrl+Z, to see which command uses it. Pick a result, or press <kbd>Enter</kbd> for the first one, to open its page with the setting highlighted and ready to change. The pages can be stepped through with the arrow keys, and Settings opens again on the page you last used until you close the editor. On the Editor, 3D View and Display pages, **Reset page…** puts every setting on the page back to its default, after asking you to confirm: Settings has no undo.

## Editor

Snapping to the grid, the wire style, how node thumbnails are shown, whether the Inputs panel is shown, and the graph's mini map: **Show mini map**, with **Mini map position** (a corner of the Graph panel) and **Mini map opacity** under it. These are the editor's own, not the material's; each material keeps its own settings and presets. **Autosave for recovery** sets how often a copy of unsaved work is kept for after a crash — every 1, 2, 5 or 10 minutes, or off (see Saving, opening and exporting). **GPU memory for node outputs** sets how much of the graphics card a graph's results may hold, Auto or a fixed amount, and **Lower resolution while dragging** whether a dragged setting renders at half resolution until you let go (see Resolution and GPU memory). **Save evaluated materials in projects**, on to begin with, keeps every material as it was last evaluated in the project's own file, and nowhere else: a project opens with its materials shown at once in the 3D View, on any machine, and only a material that has changed since — itself, a subgraph or image it uses, or its resolution — is evaluated again, as is one you open to edit. Turned off, every material is evaluated as the project opens, and a project saved then is written without them, its file smaller. In the desktop app, **Link imported files**, under **Imported files**, links each file you import to its file on disk rather than keeping it in the project (see *Linked files*).

## 3D View

The gizmos are not here: each 3D View has its own, set from the **Gizmos** button on its bar (see *Gizmos*). **Occlusion culling**, under **Performance** and on to begin with, has the 3D View's Raster view, a camera's render and every reflection probe capture skip the models, and the parts of them, hidden behind others: the picture is the same, and a scene of many models, a room of rooms, draws faster. Shadows still come from everything. What hides what is read from the frames just drawn, so as the camera moves fast, a model coming out from behind another can rarely appear a frame late; turn culling off if that ever shows.

## Appearance

The theme. **Dark** and **Light** ship with the editor and cannot be changed; every color in them can still be edited, and the first edit copies the theme and carries on in the copy, so the original is always there to go back to. A copy of a theme only stores the colors you change, so everything you leave alone keeps following the theme it was built on — **Built on** chooses which of the two that is. **Duplicate**, rename, **Delete**, and **Export theme… / Import theme…** to move one between machines or pass it to someone else. Every open window follows a color as you change it. The **3D View gizmos** colors are what the 3D View draws over its picture: the X, Y and Z of the move, turn and scale handles and of the axes in the corner, what is picked and its outline, the handle under the pointer, the lights, the cameras, the selection's wireframe, the light probe volumes — Detail and No Probes — and the reflection probes. The Light theme keeps the Dark one's, as they are drawn over the picture rather than the panels.

## Display

How the 3D View shows its picture on this machine's display; renders and exports are never changed by it. **HDR output** shows the picture in HDR where the display, the system and the browser can: on an HDR display, the luma preserving tone mapper (and **None**) show highlights brighter than white, up to the display's peak, while the other tone mappers look as they do on any display. **Peak brightness** is the display's HDR rating (HDR400, HDR1000…), and **Standard white** how bright it shows white in ordinary windows — the system's SDR content brightness; the page says how far above standard white the highlights then reach.

## Shortcuts

Every command and the keys that reach it. Click a key, press the combination you want, and it is bound; <kbd>Escape</kbd> stops recording without changing anything. A combination already used by another command is refused and says which one has it, so nothing loses its key without you knowing. The **3D View** commands hold only while the 3D View is the panel you are working in, and there they may share a key with a command of the whole editor — <kbd>F</kbd> frames the graph, and in the 3D View what is picked; <kbd>Delete</kbd> and <kbd>Ctrl</kbd>+<kbd>D</kbd> delete and duplicate nodes, and in the 3D View what is picked there. Binding such a key is not refused: the page says what the key now does in the 3D View and what it does everywhere else. The arrow beside a row puts that command back to its default, **Reset all to defaults** does the lot, and **Export keys… / Import keys…** carry them as a file of their own. The graph's own controls — the node menu, nudging with the arrows, <kbd>Alt</kbd>-click to disconnect a wire — are fixed and are not listed.

## Backup

Every setting as one file: the editor's own, the shortcuts, and your themes. It holds no project and no material — those are saved with the project. Importing one applies the settings it carries and leaves the rest alone.

Settings files say what they hold, so importing the wrong one tells you rather than doing nothing. A file of everything also counts as a file of shortcuts or of a theme: **Import keys…** and **Import theme…** will take the part they are about out of it.
