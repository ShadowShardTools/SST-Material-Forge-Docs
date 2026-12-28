---
title: Shortcuts
description: Every command and the key that reaches it — rebinding a key, what happens when a key is taken, the 3D View's own keys, and carrying your keys as a file.
sidebar_position: 7
---

Every command and the key that reaches it. A key you bind applies at once, in every window of the editor; the editor never needs restarting for it.

![The Settings window on its Shortcuts page: the buttons at the top, then each command with its key](/img/guide/settings/shortcuts.png)

## Changing a key {#changing-a-key}

1. Find the command — scroll to its group, or type its name, or the key it has now, in **Search settings…** (see [Searching](index.md#search)).
2. Click its key. The button says **Press keys…** while it records.
3. Press the combination you want. It is bound at once.

<kbd>Escape</kbd> stops recording without changing anything, and so does clicking elsewhere. The arrow beside a row puts that command back to its default key; its name says which, such as *Reset Undo shortcut*.

- **A key already taken is refused**, and the page says which command has it — "Ctrl+Y is already used by Redo" — so nothing loses its key without you knowing. Recording carries on, so another combination can be tried.
- **The 3D View's commands** hold only while the 3D View is the panel you are working in, and there they may share a key with a command of the whole editor: <kbd>F</kbd> frames the graph, and in the 3D View what is picked; <kbd>Delete</kbd> and <kbd>Ctrl</kbd>+<kbd>D</kbd> delete and duplicate nodes, and in the 3D View what is picked there. Binding such a key is not refused: the page says what the key now does in the 3D View and what it does everywhere else.
- **Nudge keys** — the 3D View's arrow keys — take their key with <kbd>Shift</kbd>, <kbd>Ctrl</kbd> or <kbd>Alt</kbd> held too, for larger and finer steps, so those combinations count as taken as well, and a refusal says so.
- **A second key** some commands also answer to is shown after the first, as "or …"; that one is fixed.
- **A plugin's commands** are not listed here: give them keys on the [Plugins](plugins.md#keys) page. A key one of them has counts as taken.
- **Fixed keys:** the graph's own controls — the node menu, nudging nodes with the arrows, <kbd>Alt</kbd>-click to disconnect a wire — cannot be rebound and are not listed.

To see what each command is bound to now from inside the editor, press <kbd>?</kbd> (see [Keyboard and mouse](../keyboard-and-mouse.md)). The tables below list the default keys.

## Buttons {#buttons}

At the top of the page:

| Button | What it does |
| --- | --- |
| **Reset all to defaults** | Puts every command back to its default key, at once and without asking. |
| **Export keys…** | Saves the keys you have changed as a settings file of shortcuts alone, `sst-material-forge-keybinds.json`. |
| **Import keys…** | Reads a file of shortcuts and binds what it holds, saying how many commands it bound; every command the file does not name goes back to its default key. A file of every setting, exported from [Backup](backup.md), works too: only its shortcuts are taken. |

A note under the buttons says how the last export or import went.

## File {#file}

| Command | Default key |
| --- | --- |
| New project | <kbd>Ctrl</kbd>+<kbd>N</kbd> |
| Save project | <kbd>Ctrl</kbd>+<kbd>S</kbd> |
| Save project as | <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>S</kbd> |
| Open project | <kbd>Ctrl</kbd>+<kbd>O</kbd> |
| Open settings | <kbd>Ctrl</kbd>+<kbd>,</kbd> |

## Edit {#edit}

| Command | Default key |
| --- | --- |
| Undo | <kbd>Ctrl</kbd>+<kbd>Z</kbd> |
| Redo | <kbd>Ctrl</kbd>+<kbd>Y</kbd>, or <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>Z</kbd> |
| Delete selection | <kbd>Delete</kbd>, or <kbd>Backspace</kbd> |
| Duplicate selection | <kbd>Ctrl</kbd>+<kbd>D</kbd> |
| Select everything | <kbd>Ctrl</kbd>+<kbd>A</kbd> |

Undo and redo work in a number field too, where typing is already the editor's steps of undo.

## Graph {#graph}

| Command | Default key |
| --- | --- |
| Group the selection | <kbd>Ctrl</kbd>+<kbd>G</kbd> |
| Add a comment | <kbd>Ctrl</kbd>+<kbd>M</kbd> |
| Frame the whole graph | <kbd>F</kbd> |
| Frame the selected nodes | <kbd>Shift</kbd>+<kbd>F</kbd> |

## 3D View {#3d-view}

These hold only while the 3D View is the panel you are working in. The handle commands choose one handle of the tool in use — move, rotate or scale — and the arrow keys then nudge it (see [Gizmos](../../concepts/scenes/shading-and-gizmos.md#gizmos)).

| Command | Default key |
| --- | --- |
| Move tool | <kbd>W</kbd> |
| Rotate tool | <kbd>E</kbd> |
| Scale tool | <kbd>R</kbd> |
| Frame what is picked (everything when nothing is) | <kbd>F</kbd> |
| Frame everything | <kbd>Home</kbd> |
| Cancel nudging a handle, or let go of what is picked | <kbd>Escape</kbd> |
| Delete what is picked | <kbd>Delete</kbd>, or <kbd>Backspace</kbd> |
| Duplicate what is picked | <kbd>Ctrl</kbd>+<kbd>D</kbd> |
| Look from the front (+Z) | <kbd>1</kbd> |
| Look from the back (−Z) | <kbd>Ctrl</kbd>+<kbd>1</kbd> |
| Look from the right (+X) | <kbd>3</kbd> |
| Look from the left (−X) | <kbd>Ctrl</kbd>+<kbd>3</kbd> |
| Look from above (+Y) | <kbd>7</kbd> |
| Look from below (−Y) | <kbd>Ctrl</kbd>+<kbd>7</kbd> |
| Look through the picked camera, or the one in use, and back | <kbd>0</kbd> |
| Lock the camera looked through to the view, or let go of it | <kbd>L</kbd> |
| Move the picked camera, or the one in use, to where the view stands | <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>0</kbd> |
| Switch between Raster and Ray Traced | <kbd>T</kbd> |
| Show or hide the selection wireframe | <kbd>Shift</kbd>+<kbd>W</kbd> |
| Choose the X handle: move along, rotate about or scale along X | <kbd>X</kbd> |
| Choose the Y handle: move along, rotate about or scale along Y | <kbd>Y</kbd> |
| Choose the Z handle: move along, rotate about or scale along Z | <kbd>Z</kbd> |
| Choose the square across Y and Z (Rotate: about X) | <kbd>Shift</kbd>+<kbd>X</kbd> |
| Choose the square across Z and X (Rotate: about Y) | <kbd>Shift</kbd>+<kbd>Y</kbd> |
| Choose the square across X and Y (Rotate: about Z) | <kbd>Shift</kbd>+<kbd>Z</kbd> |
| Choose the middle square: scale on all three axes | <kbd>A</kbd> |
| Nudge the chosen handle forward, or right (Shift: further, Ctrl or Alt: finer) | <kbd>→</kbd> |
| Nudge the chosen handle back, or left (Shift: further, Ctrl or Alt: finer) | <kbd>←</kbd> |
| Nudge the chosen handle forward, or up (Shift: further, Ctrl or Alt: finer) | <kbd>↑</kbd> |
| Nudge the chosen handle back, or down (Shift: further, Ctrl or Alt: finer) | <kbd>↓</kbd> |
| Finish nudging the chosen handle | <kbd>Enter</kbd> |

## Window {#window}

| Command | Default key |
| --- | --- |
| Maximize the panel worked in, or restore the layout | <kbd>Shift</kbd>+<kbd>Space</kbd> |
| Full screen on or off | <kbd>F11</kbd> |

## Help {#help}

<kbd>F1</kbd> shows help about whatever the pointer is over, in a popup beside it — a node in the graph or the node menu, a section of Properties, a panel, a dialog — or, with the pointer over nothing that has one, about what has the keyboard's focus; where nothing says, it opens the user guide. A tooltip that ends in *F1 for more* marks a place it knows. <kbd>Shift</kbd>+<kbd>F1</kbd> always opens the user guide. Both work while you type in a text field.

| Command | Default key |
| --- | --- |
| Show help for what the pointer is over | <kbd>F1</kbd> |
| Open the user guide | <kbd>Shift</kbd>+<kbd>F1</kbd> |
| Show keyboard shortcuts | <kbd>?</kbd>, or <kbd>Shift</kbd>+<kbd>?</kbd> |
