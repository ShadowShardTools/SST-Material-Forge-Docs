---
title: Menus
description: Every item of the menu bar's File, Edit, Arrange, View, Plugins, Window and Help menus with its key, and the editor's right-click menus.
sidebar_position: 0
---

The menu bar runs along the top of the editor: **File**, **Edit**, **Arrange**, **View**, **Plugins** (in the desktop app), **Window** and **Help** on the left, and **Undo** and **Redo** buttons on the right. A menu item shows beside it the key it is bound to now; the keys below are the defaults, and those of commands can be changed under **Settings → Shortcuts** (see [Shortcuts](./settings/shortcuts.md)). Items that act on a graph act on the one being edited — the graph in the panel you worked in last.

## Using the menu bar {#using-the-menu-bar}

Click a menu's name to open it; with one open, moving the pointer over another opens that one. From the keyboard:

| Keys | What they do |
| --- | --- |
| <kbd>F10</kbd> | Move to the menu bar |
| <kbd>Left</kbd> / <kbd>Right</kbd> | Move between menus |
| <kbd>Down</kbd>, <kbd>Enter</kbd> or <kbd>Space</kbd> | Open the menu, at its first item |
| <kbd>Up</kbd> | Open the menu at its last item |
| <kbd>Up</kbd> / <kbd>Down</kbd>, <kbd>Home</kbd> / <kbd>End</kbd> | Move within an open menu |
| <kbd>Enter</kbd> | Choose the item |
| <kbd>Esc</kbd> | Close the menu and go back to its name |
| <kbd>Tab</kbd> | Close the menu and move on |

## File {#file}

| Item | Key | What it does |
| --- | --- | --- |
| **New project** | <kbd>Ctrl</kbd>+<kbd>N</kbd> | Closes the project, asking first about unsaved changes, and starts a new one |
| **Open project…** | <kbd>Ctrl</kbd>+<kbd>O</kbd> | Opens a project file in place of the one open; a package file chosen here is imported instead |
| **Open recent** | | The last ten projects opened or saved, newest first, with the folder each is in, and **Clear recent**. Desktop only |
| **Save project** | <kbd>Ctrl</kbd>+<kbd>S</kbd> | Saves the project to its own file; one never saved asks where |
| **Save project as…** | <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>S</kbd> | Saves it to a new file, which becomes its own |
| **Start screen…** | | Goes back to the start screen, asking first about unsaved changes |
| **Recover discarded work…** | | Work discarded at the restore prompt, kept for 7 days (see [Recover discarded work](./dialogs/others.md#recover-discarded-work)). Desktop only |
| **New package** | | Adds an empty package to the project |
| **Import package…** | | Adds a package file to the project, beside what is there |

Saving and opening are described in [Saving, opening and exporting](../how-to/saving-and-exporting.md).

## Edit {#edit}

| Item | Key | What it does |
| --- | --- | --- |
| **Undo** | <kbd>Ctrl</kbd>+<kbd>Z</kbd> | Undoes the last change — in the graph, the Explorer or a scene |
| **Redo** | <kbd>Ctrl</kbd>+<kbd>Y</kbd> or <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>Z</kbd> | Does it again |
| **Cut** | <kbd>Ctrl</kbd>+<kbd>X</kbd> | Copies the selected nodes, the wires between them, groups and comments, and deletes them |
| **Copy** | <kbd>Ctrl</kbd>+<kbd>C</kbd> | Copies them, to paste into any material or subgraph |
| **Paste** | <kbd>Ctrl</kbd>+<kbd>V</kbd> | Pastes them — from the menu into the middle of the view, from the keyboard under the pointer |
| **Duplicate** | <kbd>Ctrl</kbd>+<kbd>D</kbd> | Copies the selected nodes beside themselves |
| **Delete** | <kbd>Delete</kbd> or <kbd>Backspace</kbd> | Deletes the selected nodes, wires, groups and comments; the Output node stays |
| **Select all** | <kbd>Ctrl</kbd>+<kbd>A</kbd> | Selects every node, group and comment of the graph |
| **Group selection** | <kbd>Ctrl</kbd>+<kbd>G</kbd> | Draws a group around the selection, or an empty one in the middle of the view, and opens its title to type |
| **Add comment** | <kbd>Ctrl</kbd>+<kbd>M</kbd> | Adds a comment in the middle of the view, open to type |
| **Settings…** | <kbd>Ctrl</kbd>+<kbd>,</kbd> | Opens the Settings window (see [Settings](./settings/index.md)) |

While the 3D View is the panel you work in, <kbd>Delete</kbd> and <kbd>Ctrl</kbd>+<kbd>D</kbd> act on what is picked in it instead. While the Explorer is the panel you work in, <kbd>Delete</kbd> acts on the rows picked, and the graph's other keys — <kbd>Backspace</kbd>, <kbd>Ctrl</kbd>+<kbd>D</kbd> and the rest — do nothing, so they never change nodes out of sight (see [Explorer keys](./panels/explorer/keyboard-and-mouse.md#editor-keys)).

## Arrange {#arrange}

These act on the selected nodes, groups and comments of the graph, each as one step of undo.

| Item | What it does |
| --- | --- |
| **Align left**, **Align center**, **Align right** | Lines up their left edges, centers or right edges. Two or more selected |
| **Align top**, **Align middle**, **Align bottom** | Lines up their top edges, middles or bottom edges. Two or more selected |
| **Distribute horizontally**, **Distribute vertically** | Spaces them evenly across or down. Three or more selected |
| **Snap to grid** | A tick: dragged and nudged nodes, groups and comments land on the grid |

## View {#view}

| Item | Key | What it does |
| --- | --- | --- |
| **Frame all** | <kbd>F</kbd> | Fits the whole graph in its panel |
| **Frame selection** | <kbd>Shift</kbd>+<kbd>F</kbd> | Fits the selected nodes |
| **Find broken pixels** | | Looks through the open graph's nodes for values that are no number or infinite, and selects the node that first puts one out (see [Finding broken pixels](./panels/3d-view/shading.md#broken-pixels-in-a-graph)) |

In the 3D View <kbd>F</kbd> frames what is picked there instead (see [3D View keys](./panels/3d-view/keys-and-mouse.md#keys)).

## Plugins {#plugins}

In the desktop app only. The commands of the plugins that run come first, each with its plugin's name beside it.

| Item | What it does |
| --- | --- |
| A plugin's command | Runs it. Dimmed while the plugin is not answering |
| **Manage plugins…** | Opens the [Plugins page of Settings](./settings/plugins.md) |

## Window {#window}

| Item | Key | What it does |
| --- | --- | --- |
| **New Node View** | | Opens another Node View |
| **New 3D View** | | Opens another 3D View |
| **New graph panel** | | Opens another graph panel |
| **New Properties** | | Opens another Properties panel |
| **Explorer**, **Asset Library**, **Nodes**, **Console**, **Frame** | | Opens the panel, or brings forward the one there is |
| **Plugins** | | The same, in the desktop app only |
| **Code** | | Opens a Code panel showing the custom node picked in the Explorer |
| **Maximize panel** | <kbd>Shift</kbd>+<kbd>Space</kbd> | Lets the panel you are working in fill the window, the others hidden; again to put the layout back. Ticked while maximized; not for a floating panel or one in a window of its own |
| **Full screen** | <kbd>F11</kbd> | Puts the window into full screen, or out of it; <kbd>Esc</kbd> leaves it too |
| **Move panel to new window** | | Puts the panel you are working in into a window of its own |
| **Reset layout** | | Puts every panel back where a new installation has it |

Arranging panels is described in [Arranging the workspace](../get-started/the-interface.md#arranging-the-workspace).

## Help {#help}

| Item | Key | What it does |
| --- | --- | --- |
| **Getting started** | | Opens the welcome tour |
| **Keyboard shortcuts** | <kbd>?</kbd> | Lists every key and what it does now |
| **User guide** | <kbd>Shift</kbd>+<kbd>F1</kbd> | Opens this guide in a window of its own; it comes with the editor and needs no connection |
| **Online documentation** | | Opens the documentation site in your browser |
| **Privacy & diagnostics…** | | What leaves your computer, and the problems recorded this session |
| **Report a problem…** | | The problems recorded, and how to report one |
| **Issues & feature requests** | | Opens the issue tracker in your browser |
| **Terms, privacy and refunds…** | | The terms this copy was installed under |
| **About SST Material Forge** | | The version and the graphics card in use, to copy for a report |

<kbd>F1</kbd> is not on the menu: it shows help about whatever the pointer is over — a node, a panel, a section of Properties, a setting — in a popup beside it, or opens the user guide where nothing more particular is under it. The dialogs are described in [Other dialogs](./dialogs/others.md#help-dialogs).

## Right-click menus {#right-click-menus}

<kbd>Shift</kbd>+<kbd>F10</kbd> or the menu key opens the right-click menu of the row or tile with focus, where it has one.

### Graph {#graph}

A right-click anywhere in a graph — on bare canvas, on a node, on a wire or on a group — opens the **node menu** at the pointer, to add a node there: type to search, or open a category. A right-drag pans the view instead. Nodes and wires have no menu of their own: select them and use the **Edit** and **Arrange** menus or their keys. See [The node menu](./panels/graph/adding-nodes.md#the-node-menu).

In the graph's **Inputs** list, right-click an input for **Duplicate** and **Remove**.

### Explorer {#explorer}

Each row's menu offers what can be made where it is, and renaming, duplicating and deleting it.

| Right-clicked | Main entries |
| --- | --- |
| **Scenes** heading | **New scene** |
| A scene | **Open** / **Stop using in 3D View**, **New camera**, **New environment**, **New model**, **New light**, **Rename**, **Duplicate**, **Reset**, **Delete** |
| A camera | **Look through**, **Move to view**, **Render image…**, **Rename**, **Duplicate**, **Delete** |
| A light | **New light**, **Move to** a light group, **Rename**, **Duplicate**, **Delete** |
| Light Probes, Reflection Probes | A new volume or probe, **Bake light probes** / **Bake reflection probes** |
| **Packages** heading | **New package**, **Import package…** |
| A package | **New** with what its folders hold (**Material**, **Subgraph**, **Material profile**, **Subgraph profile**, **Custom node**, **Render effect**, **Material shader**, **Shared code**); **Import files…**, and on the desktop **Link files…**; **Export package…**, **Import package…**, **Save to Asset Library**; **Rename**, **Delete** |
| Materials, Subgraphs | **New** › **Material** / **Subgraph**, or **Folder** |
| A material | The same, and **Create variant**, then **Save to Asset Library** and **Make picture**, **Rename**, **Delete** |
| What came from the Asset Library | Its own, with **Update in Asset Library**, **Save to Asset Library as new**, and **Update from Asset Library** where the library has a newer version |
| Custom Nodes, Render Effects, Material Shaders, Shared Code, Resources and its folders | **Import files…** — files of every kind, each filed in its kind's folder — and on the desktop **Link files…** |
| A custom node | **New** › **Custom node** or **Folder**, **Edit source**, **Export node…**, **Save to Asset Library** |
| A render effect | **New** › **Render effect** or **Folder**, **Edit source**, **Export effect…**, **Save to Asset Library** |
| A material shader | **New** › **Material shader** (from a [start](./shader-language/material-shaders.md) of your choice) or **Folder**, **Edit source**, **Export shader…**, **Save to Asset Library** |
| Several rows picked | **Delete *N* items** |

Every row's menu is listed in [Right-click menus](./panels/explorer/menus.md).

### 3D View {#3d-view}

The 3D View has no right-click menu: the right button moves the camera. Its scene's things are made from the Explorer's menus, and a camera's picture is rendered from the camera's menu there.

### Tabs {#tabs}

Right-click a panel's tab:

| Entry | What it does |
| --- | --- |
| **Pin to this node** / **Unpin** | For a Node View or Properties: keep it on the node it shows, or follow the selection again |
| **Move to new window** / **Return to the main window** | Puts the panel in a window of its own, or brings it back |
| **Float** | Lifts the panel out over the others |
| **Maximize** / **Restore** | Lets it fill the editor's window, or puts the layout back |
| **Close** | Closes the panel |
| **Close others** | Closes the other panels of its group |

The middle button, or <kbd>Delete</kbd> on a focused tab, closes it too.

### Asset Library and Nodes {#asset-library-and-nodes}

In the Asset Library, an asset of yours offers **Add to project** (an EXR or HDR: **Add to project as texture** and **Add to project as environment map**; a theme: **Use theme**), **Rename**, **Show in folder** and **Delete**, and a built-in one the same way of using it and **Copy to My Library**; a folder of yours **Open**, **New folder inside**, **Rename**, **Folder color…**, **Show in folder** and **Delete**; empty space **New folder**, **Import files…** and **Show in folder**. **Show in folder** is the desktop app's only (see [Asset Library](./panels/asset-library.md#right-click-menus)). In the Nodes panel, a node offers **Add to graph** and **Show help** (see [Nodes](./panels/nodes.md#nodes)).
