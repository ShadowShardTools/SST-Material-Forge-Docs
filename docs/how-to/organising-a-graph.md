---
title: Organising a graph
description: Keeping a graph readable as it grows — groups, comments, reroutes, teleports, alignment, the mini map, wire styles and thumbnails.
sidebar_position: 4
---

A graph of a dozen nodes reads itself; one of two hundred needs help. Name its parts with groups, route its wires so they can be followed, carry the long ones out of sight, and move about it with the mini map. Every control and key named here is listed in the [Graph panel reference](../reference/panels/graph/index.md).

![Part of a graph organised: a colored group titled Height round three nodes, a comment beside it, and a wire bent round a node through two reroutes](/img/guide/graph/organised-graph.png)

## Groups and comments {#groups-and-comments}

A **group** is a titled, colored frame behind a part of the graph: *Height*, *Wear*, *Base color*. A **comment** is a note on the canvas.

- <kbd>Ctrl</kbd>+<kbd>G</kbd> (**Edit → Group selection**, or the header's **Group selection**) draws a group round the selected nodes, groups and comments — or an empty one in the middle of the view — and opens its title to type. <kbd>Enter</kbd> keeps it.
- <kbd>Ctrl</kbd>+<kbd>M</kbd> (**Edit → Add comment**, or the header's **Add comment**) adds a comment in the middle of the view, open to type. <kbd>Ctrl</kbd>+<kbd>Enter</kbd> keeps it; <kbd>Enter</kbd> starts a new line. An empty comment says *Double-click to write*.
- Double-click a group's title or a comment to edit it again; <kbd>Esc</kbd> cancels, and clicking away keeps what was typed.
- Click the color dot to move to the next color: slate, blue, green, yellow, orange, red, purple.
- Drag the bottom right corner to resize it.
- Drag a group by its title bar to move it **with everything wholly inside it** — nodes, comments and groups within it, which carry their own contents. A node half in, half out stays where it is. Drag a comment anywhere on it.
- Groups and comments are selected, copied, pasted, aligned and deleted with the nodes. Deleting a group deletes the frame alone; its nodes stay.

Group titles and comments are still drawn when the graph is zoomed far out, where the nodes' own text is not — so a large graph zoomed out reads by its groups.

## Reroutes {#reroutes}

A **reroute** is a bend in a wire: a small pill that carries whatever runs through it, in that wire's color.

- Double-click a wire to add one there, then drag it to route the wire round other nodes. Add as many as a wire needs.
- A reroute's output can feed several inputs, so one source can branch out from a point of your choosing.
- <kbd>Delete</kbd> removes a reroute and keeps the wire: what fed it is wired straight to what it fed, through any chain of reroutes deleted with it.
- A reroute is made only on a wire: the node menu does not list one.

A reroute costs nothing: it renders nothing and holds no memory.

## Teleports {#teleports}

A **teleport** carries a wire across a large graph without drawing it. Add a **Teleport Send** (Routing), wire into it what you want to carry, and name it in Properties. Then add a **Teleport Receive** where you need it: it gives exactly what the Send is fed, as if a wire ran from there, with nothing evaluated twice.

- A new Receive is linked to the graph's Send when there is only one; otherwise choose its **Send** in Properties — type to narrow the list by name — or press **Add Receive** in the Send's Properties for one already linked.
- Both ends are titled with the Send's name, so renaming the Send renames its Receives. A Receive with no Send says *No Send chosen*.
- Selecting either end outlines the other and shows the link dashed; **Go to Send** and **Select Receives** take you there.
- A Receive copied, pasted or duplicated without its Send stays linked to the Send of that name in the graph it lands in, and a pasted Send whose name is taken gets a new one.
- A teleport cannot make a loop, as no wire can, and is linked only by choosing its Send: no wire reaches a Send's link or a Receive's.

## Lining things up {#lining-up}

- The **Arrange** menu aligns the selection's edges or centers (two or more items) and distributes three or more evenly, the outermost two staying put. See [Aligning and distributing](../reference/panels/graph/editing.md#aligning).
- **Arrange → Snap to grid** makes dragged and nudged items land on the grid.
- The arrow keys nudge the selection one grid step, five with <kbd>Shift</kbd>.

## Moving about: the mini map {#mini-map}

The **mini map** in a corner of the Graph panel shows the whole graph small: groups and comments in their colors, nodes in their categories' colors (the selected ones outlined), and the part in view as a frame.

- Click it to move the view there; drag in it to pan, the frame following the pointer; turn the wheel over it to zoom about the middle of the view.
- The **Mini map** button in the graph's header, beside **Frame all**, shows or hides it, in every Graph panel.
- **Settings → Editor** chooses its corner — bottom right to begin with — and how opaque it is (see [Editor settings](../reference/settings/editor.md#graph)).

<kbd>F</kbd> frames the whole graph and <kbd>Shift</kbd>+<kbd>F</kbd> the selection.

## Wire styles {#wire-styles}

The wire button in the graph's header switches how wires are drawn; each click moves to the next style: **Curved**, **Straight**, **Angled** (a diagonal between short straight ends) and **Orthogonal** (right angles with rounded corners). The choice applies to every Graph panel, is kept with your settings, and is under **Settings → Editor** too.

## Thumbnails {#thumbnails}

The thumbnail button beside it sets how nodes show their output: **None** (no thumbnail, and shorter nodes for a large graph), **Plane** (the texture flat), **Sphere** or **Cube** (the texture wrapped on a small shape lit from the upper left, which shows how a surface reads in light). Under the thumbnail, a node says what its output is held as: its resolution and its bit depth, *2048 × 2048 · 16-bit* — as it was last evaluated, so it is lower for a moment while a draft is shown as you edit, and says *8-bit* or *32-bit* for a node whose **Bit Depth** is set apart. A node whose output is one value everywhere says *Uniform*, as it is held in a single texel; a curve, a string or a drawing says nothing. Curves are always shown flat. The choice is kept with your settings, and is also under **Settings → Editor**.

## Copying parts between graphs {#copying}

<kbd>Ctrl</kbd>+<kbd>C</kbd>, <kbd>Ctrl</kbd>+<kbd>X</kbd> and <kbd>Ctrl</kbd>+<kbd>V</kbd> copy, cut and paste a selection — nodes, the wires between them, groups and comments — into any material or subgraph, even in another window or project. Pasted items land under the pointer. An input node pasted into another graph brings its input along — or reads that graph's input of the same name and type, where it has one; one of a type the graph cannot take (a Color input into a subgraph) is left out. A part used in several materials is better made a subgraph: see [Subgraphs](./subgraphs-and-structures.md#subgraphs).
