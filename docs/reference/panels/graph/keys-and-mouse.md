---
title: Keys and mouse
description: Every key and mouse gesture of the Graph panel — navigating, selecting, wiring and editing — which keys can be rebound, and the keys of the node menu, the Inputs list, groups and comments.
sidebar_position: 7
---

The Graph panel's keys work with the canvas focused: click it first. Keys listed with a command name can be rebound under **Settings → Shortcuts**, where the command has that name; the rest are the canvas's own and the mouse's, and cannot. Press <kbd>?</kbd> in the editor, or open **Help → Keyboard shortcuts**, for every command and what it is bound to now. The editor's other keys are in [Keyboard and mouse reference](../../keyboard-and-mouse.md).

## Navigating {#navigating}

| Keys or gesture | What it does |
| --- | --- |
| Wheel | Zooms about the pointer, 15% to 300%. Over a node's scrolling list of ports, scrolls the list |
| Middle-drag, right-drag or <kbd>Alt</kbd>-drag | Pans the view |
| <kbd>F</kbd> | Frames the whole graph, groups and comments included |
| <kbd>Shift</kbd>+<kbd>F</kbd> | Frames the selected nodes, groups and comments — the whole graph when nothing is selected |
| Click or drag in the mini map | Moves the view there; a drag that starts on the frame drags the frame |
| Wheel over the mini map | Zooms about the middle of the view |
| <kbd>Shift</kbd>+<kbd>Space</kbd> | Maximizes the panel you are working in; again to put the layout back |

## Commands {#keys}

These are commands: they act on the graph being edited from anywhere in the editor but a text field, and each can be bound to another key. While the 3D View is the panel you work in, its own <kbd>F</kbd>, <kbd>Delete</kbd> and <kbd>Ctrl</kbd>+<kbd>D</kbd> act there instead (see [3D View keys](../3d-view/keys-and-mouse.md#keys)); in the Explorer, <kbd>Delete</kbd> deletes its rows.

| Keys | Command, as Settings → Shortcuts names it | What it does in the graph |
| --- | --- | --- |
| <kbd>Ctrl</kbd>+<kbd>Z</kbd> | Undo | Undoes the last change |
| <kbd>Ctrl</kbd>+<kbd>Y</kbd> or <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>Z</kbd> | Redo | Does it again |
| <kbd>Delete</kbd> or <kbd>Backspace</kbd> | Delete selection | Deletes the selected nodes, wires, groups and comments; the Output node stays |
| <kbd>Ctrl</kbd>+<kbd>D</kbd> | Duplicate selection | Copies the selected nodes beside themselves, with the wires between them |
| <kbd>Ctrl</kbd>+<kbd>A</kbd> | Select everything | Selects every node, group and comment |
| <kbd>Ctrl</kbd>+<kbd>G</kbd> | Group the selection | Draws a group round the selection, or an empty one in the middle of the view, open to type its title |
| <kbd>Ctrl</kbd>+<kbd>M</kbd> | Add a comment | Adds a comment in the middle of the view, open to type |
| <kbd>F</kbd> | Frame the whole graph | Fits everything in the view |
| <kbd>Shift</kbd>+<kbd>F</kbd> | Frame the selected nodes | Fits the selection in the view |
| <kbd>F1</kbd> | Show help for what the pointer is over | Over a node, its help; over the canvas, this part of the guide |
| <kbd>?</kbd> | Show keyboard shortcuts | Lists every command and its key |

The second keys — <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>Z</kbd> for Redo, <kbd>Backspace</kbd> for Delete — always work besides the one a command is bound to. The hints of the panel's **Group selection**, **Add comment** and **Frame all** buttons, and of the **Edit** and **View** menus, name the keys as they are bound now.

## The canvas's own keys {#canvas-keys}

| Keys | What they do |
| --- | --- |
| <kbd>Space</kbd> / <kbd>Tab</kbd> | Open the node menu at the pointer |
| Arrow keys | Move the selected nodes, groups and comments one grid step |
| <kbd>Shift</kbd> with an arrow key | Move them five grid steps |
| <kbd>Ctrl</kbd>+<kbd>C</kbd> / <kbd>Ctrl</kbd>+<kbd>X</kbd> / <kbd>Ctrl</kbd>+<kbd>V</kbd> | Copy, cut and paste — pasted under the pointer, or in the middle of the view with the pointer off the canvas |
| <kbd>Esc</kbd> | During a drag — of nodes, a wire, a box, a group's corner — puts things back as they were |

A key bound to a command under **Settings → Shortcuts** does that command rather than the canvas's own action: bind <kbd>Tab</kbd> to a command and it no longer opens the node menu. <kbd>Shift</kbd>+<kbd>Space</kbd> is the editor's, so <kbd>Space</kbd> with <kbd>Shift</kbd> never opens the menu.

## Mouse {#mouse}

| Gesture | What it does |
| --- | --- |
| Click a node | Selects it alone; Properties shows it |
| <kbd>Shift</kbd>- or <kbd>Ctrl</kbd>-click a node | Adds it to the selection, or takes it out |
| Drag a node | Moves it with the rest of the selection, onto the grid while **Arrange → Snap to grid** is ticked |
| Drag on bare canvas | Selects the nodes the box touches, and the groups and comments wholly inside it; with <kbd>Shift</kbd> or <kbd>Ctrl</kbd>, adds them |
| Click bare canvas | Clears the selection |
| Drag from a port | Draws a wire: let go on a port to connect, over bare canvas for the node menu |
| Drag from a connected input | Picks up its wire, to move it to another input or let it go |
| Click a wire | Selects it; <kbd>Shift</kbd> or <kbd>Ctrl</kbd> adds it |
| <kbd>Alt</kbd>-click a wire | Disconnects it |
| Double-click a wire | Bends it through a new reroute |
| Drag a reroute | Moves it |
| Drag a group's title bar, or a comment | Moves it, and everything wholly inside a group |
| Double-click a group's title or a comment | Edits its text |
| A group's or comment's color dot, *Change color* | Changes its color to the next |
| A group's or comment's bottom right corner | Resizes it |
| Right-click a wire, without dragging | Opens its menu: which channel of its output it reads, and Delete wire (see [Wires](./nodes-and-wires.md#wires)) |
| Right-click elsewhere, without dragging | Opens the node menu at the pointer — over a node or a group as over bare canvas |
| Right-drag, middle-drag or <kbd>Alt</kbd>-drag | Pans the view |
| Wheel | Zooms at the pointer |
| Drop a file, graph, input, node or asset | Adds a node for it (see [Drag and drop](./adding-nodes.md#drag-and-drop)) |

Nodes and wires have no right-click menu of their own: select them and use the **Edit** and **Arrange** menus or their keys.

## In the node menu {#node-menu-keys}

| Keys | What they do |
| --- | --- |
| Typing | Searches every node |
| <kbd>Up</kbd> / <kbd>Down</kbd>, <kbd>Home</kbd> / <kbd>End</kbd> | Move the highlight |
| <kbd>Enter</kbd> | Adds the highlighted node, or opens or closes the highlighted category |
| <kbd>Right</kbd> / <kbd>Left</kbd> | Open or close a category, while not searching |
| <kbd>Esc</kbd> | Closes the menu |
| <kbd>F1</kbd> | Opens the help of the node under the pointer |

## In groups and comments {#annotation-keys}

| Keys | What they do |
| --- | --- |
| <kbd>Enter</kbd> | Keeps a group's title |
| <kbd>Ctrl</kbd>+<kbd>Enter</kbd> | Keeps a comment's text (<kbd>Enter</kbd> starts a new line) |
| <kbd>Esc</kbd> | Cancels the edit |

Clicking away keeps what was typed.

## In the Inputs list {#inputs-keys}

| Keys | What they do |
| --- | --- |
| <kbd>Alt</kbd>+<kbd>Up</kbd> / <kbd>Alt</kbd>+<kbd>Down</kbd> | Move the focused input, or the focused group, up or down |
| <kbd>Ctrl</kbd>+<kbd>D</kbd> | Duplicate the focused input (whatever key **Duplicate selection** is bound to) |
| <kbd>Shift</kbd>+<kbd>F10</kbd> or the menu key | Open the focused input's menu: **Duplicate**, **Remove** |
