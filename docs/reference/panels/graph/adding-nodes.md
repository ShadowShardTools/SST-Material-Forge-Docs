---
title: Adding nodes
description: Every way to add a node to a graph — the node menu and its search, a wire let go of over the canvas, the Nodes panel, and what can be dropped on the canvas from the Explorer, the Inputs list and the Asset Library.
sidebar_position: 3
---

A node can be added five ways: from the node menu, from a wire let go of over bare canvas, from the Nodes panel, by dropping a file or graph from the Explorer, or by dragging an input out of the Inputs list. Each is one step of undo, and the node added is selected, so Properties shows its settings at once.

## The node menu {#the-node-menu}

Right-click bare canvas — or a node, a wire or a group: a right-click anywhere in a graph opens it — or press <kbd>Space</kbd> or <kbd>Tab</kbd> with the canvas focused, and the node menu opens at the pointer. The node picked is placed where the menu opened.

![The node menu open over the graph with "noise" typed in its search field: the matching nodes listed flat, each with the category it is filed under](/img/guide/graph/node-menu.png)

- **Browse:** the menu lists the categories, each with how many nodes it holds, in the order a graph is built. Click one to open it; **Math** opens onto its sub-headings, each onto its nodes in alphabetical order. Categories you open stay open the next time the menu opens in that panel.
- **Search:** type in *Search nodes…*, and every node that matches is listed flat, best match first, each with where it is filed — *2D Noise*, or *Math › Arithmetic* for a node under a sub-heading. A match on one of a node's tags rather than its name shows the tag, *#albedo*: search by what you need as well as by name. With nothing matching, the menu says *No nodes match "…"*.
- Point at a node for what it does. <kbd>F1</kbd> over it opens its help.
- Click outside the menu, or press <kbd>Esc</kbd>, to close it without adding anything.

| Keys in the menu | What they do |
| --- | --- |
| Typing | Searches |
| <kbd>Up</kbd> / <kbd>Down</kbd> | Move the highlight |
| <kbd>Home</kbd> / <kbd>End</kbd> | Highlight the first or last row |
| <kbd>Enter</kbd> | Adds the highlighted node, or opens or closes the highlighted category |
| <kbd>Right</kbd> | Opens the highlighted category (while not searching) |
| <kbd>Left</kbd> | Closes the highlighted category, or the one the highlighted node is in (while not searching) |
| <kbd>Esc</kbd> | Closes the menu |
| <kbd>F1</kbd> | Opens the help of the node under the pointer |

The menu floats over the window rather than the panel, so a small Graph panel never cuts it off; the wheel over it scrolls its list.

### What the menu offers {#what-the-menu-offers}

The menu offers what the graph being edited can take, and the Nodes panel offers the same:

- the built-in nodes of every category, and the project's custom nodes under **Custom**;
- the project's subgraphs under **Subgraphs** and its materials under **Material**: a graph used as a node runs inside this one (see [Subgraphs](../../../how-to/subgraphs-and-structures.md#subgraphs));
- custom nodes kept in your asset library. Picking one copies it into the project first; one the project already has a copy of is listed once, as the project's.

A render effect built from nodes, or a shader subgraph, is offered [nodes of its own](../../shader-language/visual-nodes.md) instead, and the project's shader subgraphs under **Subgraphs** (see [Shader subgraphs](../../../how-to/subgraphs-and-structures.md#shader-subgraphs)).

It leaves out what would not work here: a node only a subgraph can hold, while a material is open; and the graph being edited itself, or any graph that uses it, since no graph can run inside itself.

## From a wire {#from-a-wire}

Drag a wire out of a port and let go of it over bare canvas — not over a node — and the node menu opens there. The node you pick arrives already wired: a wire pulled from an output joins the new node's first input that takes what it carries, and a wire pulled from an input is fed by the new node's first output that fits.

- Pulled from an input that had a wire, the wire keeps its source and moves to the new node.
- A wire into a node with nothing to join it to — an Output has no outputs, a noise no inputs — still adds the node, unwired.
- The ports a node's settings are shown as are passed over, unless the wire carries a font, a drawing, text or a model, which only such a port can take.
- Closed without a pick, the menu adds nothing, and a wire that was pulled off an input is let go of.

This is the quickest way to build a chain: drag from the last node's output, type, <kbd>Enter</kbd>, and repeat.

## From the Nodes panel {#from-the-nodes-panel}

**Window → Nodes** lists every node of the menu, by category, as tiles or a list, to browse with pictures. Drag a node onto the canvas to add it where it is dropped, or double-click it (or <kbd>Enter</kbd> on it) to add it in the middle of the view. See [Nodes](../nodes.md).

## Drag and drop {#drag-and-drop}

| Dropped on the canvas | What it adds |
| --- | --- |
| A texture from the Explorer | A **Constant** of type **Texture** reading it |
| A material or subgraph from the Explorer | A node that runs it inside this graph. A graph that would run inside itself, directly or through another, is refused: *That graph cannot go here* |
| A shader subgraph from the Explorer | In a render effect built from nodes, or another shader subgraph: a node of it. In a material or its subgraph it is refused: *A node was not added* |
| A custom node from the Explorer | That node |
| A model from the Explorer | Dropped on a node that has a model setting, sets that setting — the first still empty, where it has several; elsewhere, a **Constant** set to that model, which sets every model setting wired to it |
| An input from the Inputs list | An **Input** node that reads it — as many as you like, for the same input |
| A node from the [Nodes](../nodes.md) panel | That node |
| An asset from the [Asset Library](../asset-library.md) | Copied into the project first, then a texture (an EXR or HDR too) as a **Constant** of type **Texture**, a drawing as an **SVG** node, a font in a **Text** node, a custom node as itself, a model as above. A package, a color LUT or an IES profile is only added to the project |

A node dropped is placed centered across the pointer, its top just above it; a node picked from the node menu has its top left corner where the menu opened.

## Nodes the editor adds for you {#nodes-added-for-you}

- Double-clicking a wire adds a **Reroute** on it (see [Reroutes](../../../how-to/organising-a-graph.md#reroutes)).
- **Add Receive** in a Teleport Send's Properties adds a Receive already linked to it.
- A new material starts with its **Output** node; a new subgraph with an input wired to its Output.
