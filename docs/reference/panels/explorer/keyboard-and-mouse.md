---
title: Keyboard and mouse
description: Every mouse gesture and key the Explorer's tree answers — picking, opening, renaming, deleting, moving, picking several rows and opening menus — and the keys it leaves to the rest of the editor.
sidebar_position: 6
---

The Explorer can be used wholly from the keyboard. <kbd>Tab</kbd> into either section's list, and focus lands on the row picked (or the first); the arrow keys then walk the rows shown. Each section is a list of its own, and <kbd>Tab</kbd> moves on from one to the next.

## Mouse {#mouse}

| Gesture | In Scenes | In Packages |
| --- | --- | --- |
| Click | Picks the row: its settings in Properties. A scene, its Cameras, Environments, Models or Lights heading, or a folder picks the scene; the 3D Views go on showing what they show. The **Render Profiles** heading shows every look and the cameras shown through each | Picks the row. A material, a subgraph, a render effect built from nodes or a shader subgraph also opens in the graph panel you are working in |
| Click the arrow | Opens or folds the row | The same |
| Double-click | Opens a scene in the 3D View last worked in; renames anything else that has a name | Renames the row (a package's own folders keep their names) |
| <kbd>Ctrl</kbd>-click | Adds the row to the rows picked, or takes it out | The same |
| <kbd>Shift</kbd>-click | Picks every row from the one last clicked to this one | The same |
| Right-click | The row's menu (see [Right-click menus](./menus.md)) | The same |
| Drag | Files a thing in a folder, moves a light, or drops a scene, environment, model, light group or render profile on a view or a field (see [Drag and drop](./drag-and-drop.md)) | Moves a row within its kind's folder, or drops it on the graph, the 3D View or a field |
| Click a section's heading | Folds the section, or opens it | The same |
| Drag the divider between the sections | Shares the height between them | — |

## Keys {#keys}

These work while a row has focus.

| Keys | What they do |
| --- | --- |
| <kbd>Up</kbd> / <kbd>Down</kbd> | Move to the row above or below |
| <kbd>Right</kbd> | Open the row; on an open row, move to the first row inside it |
| <kbd>Left</kbd> | Fold the row; on a folded row or one with nothing under it, move to the row it is in |
| <kbd>Home</kbd> / <kbd>End</kbd> | Move to the first or last row shown |
| <kbd>Enter</kbd> / <kbd>Space</kbd> | Pick the row, as a click does. A scene is picked, not opened: use its menu's **Open** |
| <kbd>F2</kbd> | Rename the row, where it can be renamed |
| <kbd>Delete</kbd> | Delete the row — or every row picked, when it is one of several |
| <kbd>Shift</kbd>+<kbd>Up</kbd> / <kbd>Shift</kbd>+<kbd>Down</kbd> | Pick the rows from the one last picked to the next one up or down |
| <kbd>Ctrl</kbd>+<kbd>A</kbd> | Pick every row shown in this section |
| <kbd>Alt</kbd>+<kbd>Up</kbd> / <kbd>Alt</kbd>+<kbd>Down</kbd> | Move the row past the one above or below it: any movable row in Packages, a light in Scenes |
| The menu key, or <kbd>Shift</kbd>+<kbd>F10</kbd> | Open the row's right-click menu, at the row |

While a name is open to type:

| Keys | What they do |
| --- | --- |
| <kbd>Enter</kbd> | Keep the new name (clicking elsewhere does too) |
| <kbd>Esc</kbd> | Put the old name back |

In a right-click menu, <kbd>Up</kbd> and <kbd>Down</kbd> move between entries, <kbd>Right</kbd> or <kbd>Enter</kbd> opens a submenu, <kbd>Enter</kbd> runs an entry and <kbd>Esc</kbd> closes the menu. On the divider between the sections, the arrow keys move it.

## Keys the Explorer leaves to the editor {#editor-keys}

Keys the tree does not answer go on to the editor's own shortcuts (see [Keyboard and mouse reference](../../keyboard-and-mouse.md)). <kbd>Ctrl</kbd>+<kbd>Z</kbd> and <kbd>Ctrl</kbd>+<kbd>Y</kbd> undo and redo whatever was done last, in the Explorer or elsewhere; <kbd>Ctrl</kbd>+<kbd>S</kbd> saves; <kbd>F10</kbd> goes to the menu bar.

The graph's own keys do nothing while the Explorer is the panel you are working in, so they never change nodes you cannot see: <kbd>Backspace</kbd>, <kbd>Ctrl</kbd>+<kbd>D</kbd>, <kbd>Ctrl</kbd>+<kbd>A</kbd>, <kbd>Ctrl</kbd>+<kbd>G</kbd>, <kbd>Ctrl</kbd>+<kbd>M</kbd>, <kbd>F</kbd> and <kbd>Shift</kbd>+<kbd>F</kbd>. Delete rows with <kbd>Delete</kbd>, and duplicate them with **Duplicate** in their menu. Click in the graph and its keys are the graph's again.
