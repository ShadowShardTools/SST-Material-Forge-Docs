---
title: Troubleshooting the graph
description: What to do when a wire will not connect, a node turns red, a thumbnail stays blank or black, the node menu lacks a node, keys or paste do nothing, or the graph is slow — symptom by symptom.
sidebar_position: 8
---

Find the symptom, then the cause. Problems with the editor as a whole — a crash, a lost graphics card — are in [Troubleshooting](../../troubleshooting.md); questions about materials in the [FAQ](../../faq.md).

## A wire will not connect {#wire-will-not-connect}

The wire springs back and nothing is joined, and a message — **That wire cannot be made** — says which rule it broke. The rules a connection must keep:

| Cause | What to do |
| --- | --- |
| The two kinds do not meet: a curve, a matrix, a structure, a material, a subgraph, a gradient, text, a font, a drawing, a model or a button connects only to its own kind | Point at both ports to read their kinds (see [Port colors](./nodes-and-wires.md#port-colors)). A curve becomes an image through a node that draws it; a structure is taken apart by a **Structure Split**, a material by a **Material Extract** |
| Both ends are on one node | Wire through another node |
| The wire would close a loop: the node you are wiring into already feeds, however far round, the node the wire comes from | Follow the wires downstream; a graph flows one way |
| The port is a setting that takes one value — a model, a choice — and the wire varies across the image | Wire a material input into it, or an output made to set such a setting (see [Setting ports](./nodes-and-wires.md#setting-ports)) |
| The port is a teleport's link | A Receive is linked by choosing its **Send** in Properties, not by a wire (see [Teleports](../../../how-to/organising-a-graph.md#teleports)) |
| You let go over the node's body, not on the port | Let go on the port itself, diamond or circle; the pointer is a crosshair there |
| You dragged from an output onto another output | Wires run from an output to an input |

A wire into an input that already had one is not refused: it replaces the old one.

## A node is red {#node-is-red}

A red outline and a red dot in its thumbnail — at the end of its title with the thumbnails on **None** — the node could not be evaluated, and what it feeds is missing its input. Point at the dot for why, or select the node and read the red line in Properties. Common causes:

- a **Missing Subgraph**: the material or subgraph it ran was deleted. Undo the deletion, or delete the node;
- an **Input** node titled *Missing input*: its input was removed from the Inputs list;
- a **Teleport Receive** titled *No Send chosen*: choose its **Send** in Properties;
- a custom node whose code does not compile (see [Errors and how to fix them](../../shader-language/errors.md));
- the GPU ran out of memory: lower the material's Resolution (see [Reading a graph's cost](./performance.md#footer)).

An **amber** dot is a warning, not a failure: the node was drawn, with something to say — an image it could not find, an input it could not read.

## A thumbnail is black, white or flat {#black-thumbnail}

- Thumbnails show the 0–1 range: values below 0 look black and above 1 white, while staying exact for the nodes reading them (see [Values and range](../../../concepts/ports-and-values.md#values-and-range)). Wire it through **Levels** to bring the range into view.
- A 2D SDF's raw distances are tiny and mostly negative inside a shape: its thumbnail reads dark until a node draws it.
- A **Constant** shows its value as a number and a color as a swatch: that is its picture.
- A node fed nothing gives what its unwired inputs default to.

## A node gives out pixels that are no number {#broken-pixels}

A division by an input that can be zero, or a root or a logarithm of one that can be negative, leaves pixels that hold no number, and every node after it carries them on: black specks in the 3D View, a map that will not blur. In the menu bar choose **View → Find broken pixels**. The graph's nodes are evaluated once more and looked through, the node that first puts out such a value is selected and brought into view, and a notice names its output and how many of its pixels are broken. **No broken pixels in** the material means no node puts one out. See [Finding broken pixels](../3d-view/shading.md#broken-pixels-in-a-graph).

## A thumbnail stays empty, or nothing updates {#nothing-updates}

| Symptom | Cause |
| --- | --- |
| No thumbnails at all, no format line | The header's thumbnail button is on **None**: click it for **Plane** |
| No text on the nodes | Zoomed out below 30%: zoom in, or press <kbd>Shift</kbd>+<kbd>F</kbd> on a selection |
| The footer says **Evaluating… (*N*)** for long | A large graph at a large size: see [When a graph is slow](./performance.md#when-slow) |
| The footer says **Materials held** | The editor restarted after a problem and holds materials back: press **Show materials** on the bar across the editor (see [Recovering work](../../../how-to/recover-work.md)) |
| A node's thumbnail is blank but others are drawn | It failed (look for the red dot) or makes no picture: a Structure Split or Combine routes fields and draws nothing |

## The node menu does not offer a node {#node-not-in-menu}

- It is a node only a subgraph can hold, and a material is open.
- It is of the other kind of graph. Materials and their subgraphs have nodes of their own, and render effects built from nodes and shader subgraphs have theirs: a shader subgraph is offered only in those, and a material's subgraph never there. Dropped or pasted in the wrong kind, a node is left out: *A node was not added*.
- It is the graph being edited, or a graph that uses it: no graph can run inside itself.
- It is from your asset library and the project already has a copy: it is listed once, as the project's.
- Search by its name or by what it does: a match on a tag shows the tag, *#albedo*. Browse **Window → Nodes** to see every node with pictures.

## Dropping a material or subgraph says *That graph cannot go here* {#graph-cannot-go-here}

The graph dropped is the one being edited, or uses it somewhere inside: placing it would run a graph inside itself. Build the shared part as a subgraph of its own and use it in both.

## The keys do nothing {#keys-do-nothing}

- The canvas does not have the keyboard: click bare canvas, then press the key.
- A text field has it — a group's title being typed, a setting in Properties: <kbd>Esc</kbd> or a click on the canvas.
- The key was bound to another command under **Settings → Shortcuts**: a bound key does its command, and the canvas's own action not at all. Look there, or press <kbd>?</kbd>.
- <kbd>Delete</kbd>, <kbd>F</kbd> and <kbd>Ctrl</kbd>+<kbd>D</kbd> act in the 3D View while it is the panel you last worked in: click the canvas first.
- <kbd>Shift</kbd>+<kbd>Space</kbd> maximizes the panel rather than opening the node menu: press <kbd>Space</kbd> alone.

## Paste does nothing {#paste-does-nothing}

- Text was selected, or a field had the keyboard, so the key copied or pasted text: click bare canvas and try again.
- The clipboard holds something other than nodes — text copied elsewhere since. Copy the nodes again.
- What was copied was the Output node alone: it is never pasted, as a graph has one.
- **Edit → Paste** pastes into the middle of the view: press <kbd>F</kbd> if it seems to have gone nowhere.

## The Output node will not delete {#output-stays}

Every material and subgraph has exactly one Output node: it cannot be deleted, copied or duplicated. Everything else in a selection with it is deleted.

## Deleting a group left its nodes {#group-left-nodes}

Deleting a group deletes the frame alone, so a graph is never lost with a heading. To delete what is in it too, drag a box round the group — which selects the group and its nodes — and press <kbd>Delete</kbd>.

## An input will not go {#input-will-not-go}

An input a subgraph's profile brings stays while the profile has it. Change the subgraph's **Profile** on its Output node, or remove the input from the profile.

## Undo changed another graph, or nothing {#undo-elsewhere}

Undo takes back the newest step of the graph being edited — the one in the Graph panel you worked in last — or of the Explorer, whichever came last. Click the graph you mean before pressing <kbd>Ctrl</kbd>+<kbd>Z</kbd>. Each graph keeps its own history while the project is open.

## I cannot open a subgraph from its node {#open-a-subgraph}

A subgraph, a material or a shader subgraph used as a node is opened from the Explorer: click it there, and it opens in an empty Graph panel or the one you used last. **Window → New graph panel** first keeps the graph that uses it in sight beside it.

## I am lost in a large graph {#lost}

- <kbd>F</kbd> frames the whole graph; <kbd>Shift</kbd>+<kbd>F</kbd> frames the selection.
- The mini map shows the whole graph small: click where you want to be.
- Group titles and comments are still drawn when zoomed far out, where nodes' text is not: name the parts of a large graph with groups, in colors of their own. See [Organising a graph](../../../how-to/organising-a-graph.md).
- Teleports replace long wires across the graph, and selecting either end outlines the other.

## The graph is slow {#graph-is-slow}

See [Reading a graph's cost](./performance.md): the heatmap shows which nodes take the time, and [When a graph is slow](./performance.md#when-slow) what to change.
