---
title: Graph
description: The Graph panel at a glance — its header buttons, canvas, Inputs list, mini map and footer, several graph panels and windows — and where each part is explained in full.
sidebar_position: 1
---

The Graph panel is where a material or a subgraph is built — and a [render effect made of nodes](../../shader-language/visual-graphs.md), or a [shader subgraph](../../../how-to/subgraphs-and-structures.md#shader-subgraphs) for such effects: nodes, the wires between them, and the groups and comments that keep a large graph readable. Each Graph panel shows one graph, its tab titled by what it is: **Material — *name***, **Subgraph — *name***, **Visual render effect — *name*** or **Shader subgraph — *name***. Working in a panel makes its graph the one being edited, so the menus, keys and undo act on it.

![A Graph panel showing a brick material: the Inputs list down the left, nodes with thumbnails wired into the Output node, the mini map in the bottom right corner and the footer along the foot](/img/guide/graph/graph-panel.png)

New to node graphs? [Your first graph](../../../tutorials/your-first-graph.md) builds a material in five minutes. What each node does is in the [node reference](https://shadowshardtools.github.io/SST-Material-Forge-Docs/nodes/) and in its own help (<kbd>F1</kbd> over it); how nodes are evaluated is explained in [Graphs and evaluation](../../../concepts/graphs-and-evaluation.md).

## The pages of this part {#pages}

| Page | What it covers |
| --- | --- |
| [Nodes, ports and wires](./nodes-and-wires.md) | What a node shows, what each port color carries, what connects to what, and how wires are drawn |
| [Adding nodes](./adding-nodes.md) | The node menu and its search, a wire let go of over the canvas, the Nodes panel, and everything that can be dropped on the canvas |
| [Editing a graph](./editing.md) | Selecting, moving, wiring and rewiring, copying, pasting, duplicating, deleting, aligning and undoing |
| [The Inputs list](./inputs.md) | A material's settings and a subgraph's ports, declared down the left of the canvas |
| [Reading a graph's cost](./performance.md) | The footer's readouts, the GPU cost heatmap and what to do about a slow graph |
| [Keys and mouse](./keys-and-mouse.md) | Every key and gesture of the panel in one place |
| [Troubleshooting](./troubleshooting.md) | A wire that will not connect, a red node, a blank thumbnail, a slow graph, and more |

Groups, comments, reroutes, teleports and the mini map — keeping a graph tidy — are in [Organising a graph](../../../how-to/organising-a-graph.md); subgraphs, structures and whole materials on one wire in [Subgraphs, structures and materials on one wire](../../../how-to/subgraphs-and-structures.md).

## Header {#header}

The panel's buttons sit on its tab, between the title and the close button. When the panel is too narrow for them, they fold behind **⋯**.

| Control | What it does |
| --- | --- |
| Zoom | The view's zoom, as a percentage (— while no graph is shown) |
| **Group selection** | Draws a group around the selected nodes, groups and comments — or an empty one in the middle of the view — and opens its title to type (<kbd>Ctrl</kbd>+<kbd>G</kbd>) |
| **Add comment** | Adds a comment in the middle of the view and opens it to type (<kbd>Ctrl</kbd>+<kbd>M</kbd>) |
| **GPU cost heatmap** | Shows on each node how long it took on the graphics card, with a key in the corner of the canvas (see [Reading a graph's cost](./performance.md#heatmap)). Lit while on; it is on in every Graph panel at once |
| Wire style | Each click moves to the next way of drawing wires: **Curved**, **Straight**, **Angled**, **Orthogonal**. Its hint names the style shown and the next one |
| Thumbnails | Each click moves to the next way nodes show their output: **None**, **Plane**, **Sphere**, **Cube**. Its hint names the mode shown and the next one |
| **Mini map** | Shows or hides the mini map (its hint says **Show the mini map** or **Hide the mini map**); lit while shown |
| **Frame all** | Fits the whole graph in the view (<kbd>F</kbd>) |

The hints of **Group selection**, **Add comment** and **Frame all** name the keys as they are bound now, so a key changed under **Settings → Shortcuts** shows there. The wire style, the thumbnails and the mini map apply to every Graph panel and are kept with your settings, where **Settings → Editor** sets them too (see [Editor settings](../../settings/editor.md#graph)).

## The canvas {#canvas}

The canvas is the graph's surface: a dotted grid that pans and zooms without end. Zoom runs from 15% to 300%; **Frame all** and **Frame selection** zoom in no further than 125%, so a single node is not blown up to fill the panel. Below 30% the nodes' text — titles, setting names, formats — is not drawn, and the graph reads by its thumbnails and the colors of its categories.

Click the canvas to give it the keyboard. How to move about it — wheel, pan, frame, the mini map — is in [Keys and mouse](./keys-and-mouse.md#navigating).

Over the canvas, in its corners:

- the **mini map**, bottom right to begin with — the whole graph small, the part in view as a frame. Click or drag in it to move the view, and turn the wheel over it to zoom about the middle of the view. Its corner and opacity are under **Settings → Editor** (see [Organising a graph](../../../how-to/organising-a-graph.md#mini-map));
- the heatmap's key, **GPU µs**, while the heatmap is on, bottom right — above the mini map when the map is there too.

## Nodes {#nodes}

A node shows its title, its ports — inputs on the left, outputs on the right, colored by what they carry — the names of the settings shown as ports, and a thumbnail of its output with the size and bit depth it is held at under it. A red outline and a red dot say the node failed; an amber dot that it warned. [Nodes, ports and wires](./nodes-and-wires.md) goes through every part, and through the nodes drawn differently: the Output node, reroutes and teleports.

## Inputs {#inputs}

Down the left of the canvas, the **Inputs** list holds the graph's own inputs: a material's settings, or a subgraph's ports. The double arrow by the graph's name hides it, and the handle it leaves at the edge, **Show inputs**, brings it back; it is shown or hidden in every Graph panel at once. See [The Inputs list](./inputs.md).

## Footer {#footer}

| Readout | What it says |
| --- | --- |
| Path | Where the graph is: its package and folders |
| *N* selected | How many nodes are selected, while any are |
| *N* nodes | How many nodes the graph has, reroutes and teleports included |
| Size | The resolution the graph is shown at, *2048 × 2048* |
| **Live at *N*** | The material needs more GPU memory at once than node outputs may hold: edits show at *N*, and the full size is rendered in tiles once they settle |
| **Not enough GPU memory for *N*** | Shown smaller for now; its Resolution, exports and bakes are unchanged |
| **Held in 16-bit float** | Its outputs are held at half precision for now; its Precision, exports and bakes are unchanged |
| Memory | The GPU memory evaluated node outputs hold, in every graph |
| Time | How long the graph last took to evaluate, *12.4 ms* — or **Evaluating… (*N*)** while *N* nodes are waiting, or **Materials held** while materials are held after a recovery |

Point at a readout for the numbers behind it. [Reading a graph's cost](./performance.md#footer) explains each, and what to do about it.

## Several graph panels and windows {#several-graph-panels}

**Window → New graph panel** opens another Graph panel; each shows a graph of its own, and a graph is open in only one panel at a time. Opening a material or subgraph from the Explorer puts it in an empty Graph panel, or else in the one you worked in last; opening one that is already showing brings its panel forward. Working in any panel — a click on its canvas, its tab, its Inputs list — makes its graph the one being edited, so with two graphs side by side, <kbd>Ctrl</kbd>+<kbd>Z</kbd>, <kbd>Delete</kbd> and **Edit → Paste** act on the one you touched last.

An empty Graph panel says *Open a graph here* over the graphs not open in another panel: click one to open it there. With every graph open elsewhere, it says *Every graph is open in another panel* — *Create a material or subgraph in the Explorer, and it opens here.* An editor with no graph open at all says *No material open* — *Create a material or subgraph in the Explorer, or click one to open it.*

A Graph panel can be moved to a window of its own — right-click its tab and choose **Move to new window**, or **Window → Move panel to new window** — to keep a second graph on another monitor. Its keys, menus, node menu, copy and paste work there as in the main window. See [Arranging the workspace](../../../get-started/the-interface.md#arranging-the-workspace).

<kbd>Shift</kbd>+<kbd>Space</kbd> maximizes the Graph panel you are working in, the others hidden, and again puts the layout back (see [Maximize and full screen](../../../get-started/the-interface.md#maximize-and-full-screen)).
