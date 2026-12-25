---
title: Editing a graph
description: Selecting, moving, wiring and rewiring, copying, cutting, pasting, duplicating, deleting, aligning and undoing in the Graph panel, with the mouse and the keyboard.
sidebar_position: 4
---

Everything here acts on the graph being edited: the one in the Graph panel you worked in last. Each change is one step of undo.

## Selecting {#selecting}

| To select | Do this |
| --- | --- |
| One node | Click it. Properties shows its settings |
| More nodes, or fewer | <kbd>Shift</kbd>- or <kbd>Ctrl</kbd>-click a node to add it to the selection or take it out |
| Everything in a box | Drag on bare canvas: every node the box touches, and the groups and comments wholly inside it. With <kbd>Shift</kbd> or <kbd>Ctrl</kbd> held, they are added to what was selected |
| A group or a comment | Click a group's title bar, or anywhere on a comment; <kbd>Shift</kbd>- or <kbd>Ctrl</kbd>-click to add or take out |
| A wire | Click it; <kbd>Shift</kbd>- or <kbd>Ctrl</kbd>-click to add or take out wires |
| Every node, group and comment | <kbd>Ctrl</kbd>+<kbd>A</kbd> (**Edit → Select all**) |
| Nothing | Click bare canvas |

Clicking a node that is already selected keeps the selection as it is — to drag it all — and turns Properties back to that node. Clicking a node or bare canvas also lets go of an input picked in the Inputs list; the input a selected **Input** node reads is highlighted there. <kbd>Esc</kbd> while dragging a box puts the selection back as it was.

## Moving {#moving}

- **Drag a node** to move it with the rest of the selection, and everything inside any selected group.
- **Drag a group's title bar** to move the group with every node, group and comment wholly inside it.
- **Arrow keys**, with the canvas focused, move the selected nodes, groups and comments one grid step; with <kbd>Shift</kbd>, five. Each press is one step of undo.
- With **Arrange → Snap to grid** ticked, whatever you drag or nudge lands on the grid.
- <kbd>Esc</kbd> during a drag puts everything back where it was.

### Aligning and distributing {#aligning}

The **Arrange** menu lines up the selected nodes, groups and comments, each as one step of undo.

| Item | What it does |
| --- | --- |
| **Align left**, **Align center**, **Align right** | Lines up their left edges, centers or right edges, within the selection's own bounds. Two or more selected |
| **Align top**, **Align middle**, **Align bottom** | Lines up their top edges, middles or bottom edges. Two or more selected |
| **Distribute horizontally**, **Distribute vertically** | Spaces them evenly across or down, the first and last staying put. Three or more selected |
| **Snap to grid** | A tick: dragged and nudged items land on the grid |

## Wiring {#wiring}

![A wire being dragged from a node's output across the canvas towards another node's input, drawn dashed in the accent color](/img/guide/graph/wire-drag.png)

| To | Do this |
| --- | --- |
| Connect two ports | Drag from an output to an input, or from an input to an output, and let go anywhere on the port |
| Add a node already wired | Let go of the wire over bare canvas: the node menu opens, and the node you pick arrives joined to it (see [From a wire](./adding-nodes.md#from-a-wire)) |
| Feed one output to several inputs | Drag from the output again: an output keeps every wire it has |
| Replace what feeds an input | Drop a new wire on it: the old wire goes, in the same step |
| Move a wire to another input | Drag from the end of it, at the input it feeds: the wire comes away with its source, to drop on another input |
| Disconnect a wire | <kbd>Alt</kbd>-click it; or select it and press <kbd>Delete</kbd>; or drag it off its input and let go over a node's body or an output port |
| Bend a wire | Double-click it to add a reroute there, then drag the reroute |

A wire let go of over a node's body, or on a port of the same side as its fixed end — an output onto an output — connects nothing, and one picked up from an input is let go of. A wire picked up from an input and dropped on an input it cannot feed stays where it was. Let go over bare canvas, the node menu opens instead, and closing it without a pick lets the wire go. <kbd>Esc</kbd> during the drag puts the wire back as it was.

A connection the rules refuse is not made, and the wire simply ends where it began: two ports of the same node, a wire that would close a loop, kinds that do not meet — a curve into an image port, a font into a text port — or a setting that takes one value from a wire that varies across the image. [Port colors](./nodes-and-wires.md#port-colors) says what connects to what, and [Troubleshooting](./troubleshooting.md#wire-will-not-connect) goes through each case.

Changing a setting that decides which ports a node has — an Output's **Profile**, say — takes off the wires into the ports that go, in the same step: one <kbd>Ctrl</kbd>+<kbd>Z</kbd> brings both back. On other nodes a port hidden by a setting keeps its wire, ready for when the setting shows it again.

## Copy, cut and paste {#clipboard}

| Keys | Menu | What it does |
| --- | --- | --- |
| <kbd>Ctrl</kbd>+<kbd>C</kbd> | **Edit → Copy** | Copies the selected nodes, the wires between them, and the selected groups and comments |
| <kbd>Ctrl</kbd>+<kbd>X</kbd> | **Edit → Cut** | Copies them, then deletes them |
| <kbd>Ctrl</kbd>+<kbd>V</kbd> | **Edit → Paste** | Pastes them, selected, as one step of undo |
| <kbd>Ctrl</kbd>+<kbd>D</kbd> | **Edit → Duplicate** | Copies the selected nodes beside themselves, 40 units right and down, with the wires between them |

- Pasted from the keyboard, what was copied lands with its top left corner under the pointer — or in the middle of the view, with the pointer off the canvas. **Edit → Paste** puts it in the middle of the view.
- What is copied goes onto the system clipboard as text, so it pastes into any material or subgraph: in another Graph panel, another window of the editor, another project, or another copy of the editor. A node that keeps a file of its own — a Model Bake node's painted cage — takes the file with it. Copied from an older version of the editor, it is brought up to date as it pastes. Where the clipboard cannot be read, **Paste** uses the last copy made in this editor.
- Only wires between copied nodes come along: a pasted node's other inputs are unwired. **Duplicate** copies nodes only, not groups or comments.
- The **Output** node is never copied, cut, duplicated or pasted: there is one per graph.
- A **Teleport Receive** copied without its Send is linked, where it lands, to the Send of the same name in that graph. A **Teleport Send** pasted into a graph that already has a Send of its name is given a new name.
- The keys copy text instead while text is selected or a field has the keyboard: click the canvas first. **Cut** and **Copy** in the menu are greyed out while nothing is selected.

## Deleting {#deleting}

<kbd>Delete</kbd> or <kbd>Backspace</kbd> (**Edit → Delete**) deletes the selected nodes, wires, groups and comments, as one step of undo.

- The **Output** node stays.
- A deleted **reroute** keeps its wire: what fed it is wired straight to what it fed, through any chain of reroutes deleted with it.
- Deleting a group deletes only the frame: the nodes inside it stay, unless they were selected too.
- Deleting an **Input** node removes only that node. Removing the input itself, in the Inputs list, removes every node that reads it.

## Undo and redo {#undo}

<kbd>Ctrl</kbd>+<kbd>Z</kbd> undoes, <kbd>Ctrl</kbd>+<kbd>Y</kbd> or <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>Z</kbd> redoes — or **Edit → Undo** and **Redo**, or the arrows at the right of the menu bar, whose hints name the key.

Each graph keeps its own history, so undoing in one material never reaches into another. Undo takes back the newest step of the graph being edited and of the Explorer — packages, folders, scenes — whichever came last. A drag, a nudge, a paste, a duplicate and a delete are one step each, however many nodes they moved.

Panning, zooming, selecting, the wire style, thumbnails, the heatmap and the mini map are not steps of undo.

## Settings on the node {#settings-on-the-node}

Settings are changed in [Properties](../../properties/node.md), with the node selected. A few are on the node itself:

- the **Output** node's lists — **Profile**, **Surface Type** and the others — and **Add output**;
- a **Model Bake** node's **Bake** button.

A press on these is not the start of a drag, nor a pick of the node.

## Groups and comments {#groups-and-comments}

<kbd>Ctrl</kbd>+<kbd>G</kbd> (**Edit → Group selection**) draws a group round the selection and <kbd>Ctrl</kbd>+<kbd>M</kbd> (**Edit → Add comment**) adds a comment; both open their text to type; an empty comment says *Double-click to write*. Double-click a group's title or a comment to edit it — <kbd>Enter</kbd> keeps a title, <kbd>Ctrl</kbd>+<kbd>Enter</kbd> a comment, <kbd>Esc</kbd> cancels — click its color dot for the next color, and drag its corner to resize it. See [Groups and comments](../../../how-to/organising-a-graph.md#groups-and-comments).
