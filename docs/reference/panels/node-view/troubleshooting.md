---
title: Node View troubleshooting
description: What to do when the Node View is empty, blurry, slow, shows the wrong thing, or shows no handles, no Draw button or no Cage Brush.
sidebar_position: 4
---

Find what you see, then what to try. The [Node View](index.md) page explains each control.

## The view is empty {#the-view-is-empty}

| It says | Why, and what to do |
| --- | --- |
| *Select a node to preview its output* | Nothing is selected in the graph being worked on. Click a node — or pin the view to one, so it stays (see [Pinning](index.md#pinning)) |
| *This node has no picture: pick another, or none for the whole effect* | The node only passes on what it is given, in a graph of a visual render effect. Select the node before it, or click the empty canvas to see the whole effect (see [The pictures on the nodes](../../shader-language/visual-graphs.md#pictures)) |
| Nothing, for a node of a visual render effect | The node has an error, so it cannot be drawn: point at its red dot in the graph for what is wrong |
| *Materials are held: nothing is evaluated until Show materials* | The project was restored with its materials held, after a crash. Lower the heavy material's resolution or remove what brought the editor down, then **Show materials** in the bar across the editor (see [Recovering work](../../../how-to/recover-work.md)) |
| *The node this view was pinned to is no longer in the project.* | The pinned node was deleted. Undo brings it back; **Unpin and follow the selection** lets the view follow the selection again |
| A message in red | The node failed, and this is why: the same as its red badge in the graph and its Properties. A node *made by a newer version* — or *fed by* one — cannot be evaluated in this version: open the project in the version that made it (see [Nodes made by a newer version](../../troubleshooting.md#nodes-made-by-a-newer-version)) |
| *Reading its input…* | A crop's input, a structure's field, is being read. It shows in a moment |
| *Reading Normal…*, or *Normal: nothing made* | A field opened alone is being read, or has made nothing. Go **Back to fields** and look at its cell: *Empty* means nothing made it — check what is wired to it |
| *Preparing the low poly for painting…* | The Cage Brush is reading the low poly. A message in its place says why it cannot be painted |

The image is black: the node made black, or values at or below 0 — the view shows 0 to 1 only. Turn the channels on with **R**, **G**, **B** and **A**: with only **A** shown, an opaque image is all white; with **A** off, the color under transparent parts shows. A node with a red badge could not be evaluated: select it and read the reason in Properties.

A **Structure Split** shows the structure wired into it, and a **Structure Combine** the first image wired into it: select the node that makes the structure to see its fields.

## It looks blurry or blocky {#it-looks-blurry-or-blocky}

- **Blocky when zoomed in.** Each pixel is drawn as a square. Choose a larger **Resolution** in the footer — up to the material's own (see [Resolution](index.md#resolution)).
- **Resolution changes nothing past a size.** The view never shows more than the material's resolution: the list's tooltip says *Larger than the material*. Raise the material's **Resolution** in its Properties.
- **Fine detail missing even at a large Resolution.** At 800% the image is 1760 screen points across, so past 2048 more resolution shows only on a high-density display. Open the map as a structure's field and zoom in, or **Save as** it and look at the file.

## Handles don't appear {#handles-dont-appear}

- **Not a node with handles.** Only UV Transform, Normal UV Transform, Text, 2D Spline Text Outline, SVG, Crop, Perspective Pin and curve nodes have them (see [Which nodes have handles](handles.md#which-nodes-have-handles)).
- **A material input sets the placement.** An Input node wired to one of the node's placement settings decides it, so no frame is offered: disconnect it, or set the input's value instead.
- **Nothing to frame.** A Text node with no text, or an SVG node with no drawing, has no frame.
- **The curve comes from elsewhere.** A node fed its curve through a transform or warp has no points to drag; select the node that keeps the curve.
- **On a structure's fields.** Handles are drawn on one image: open the field alone, or select the node itself.
- **While the Cage Brush paints.** Press **Stop painting** in the Model Bake tools.

## A button is missing {#a-button-is-missing}

- **Draw, Gizmos or Reset view.** The view is narrow and its header buttons are folded behind **More of this panel's controls**. **Draw** is offered only for a node with a curve.
- **Resolution and the channel buttons.** Put away while the Cage Brush paints, and the channels while there is no image.
- **Tile 3×3 is gray.** It is off on a structure's fields and while the Cage Brush paints: open a field alone to tile it.
- **Save as is gray.** There is nothing to save: no node, or a field opened that made nothing.
- **No Cage Brush.** It is offered for a Model Bake node with a low poly and no **Cage** model of its own; open the tools panel with the double arrow in the view's top right corner.

## Dragging does the wrong thing {#dragging-does-the-wrong-thing}

- **The view pans instead of placing.** The press missed the handle: they keep their size at any zoom, so zoom in to separate them, or <kbd>Tab</kbd> to one and use the arrow keys.
- **The left button draws instead of panning.** **Draw** is on: turn it off, or pan with the middle button.
- **The left button paints.** The Cage Brush is on: pan with the middle button, or press **Stop painting**.
- **A dragged point jumps.** It landed on a nearby point (within 8 screen pixels), or <kbd>Shift</kbd> is held and it snapped to the grid.
- **The edit went to another graph.** Handles edit the node they belong to: in a view pinned to a node of another graph, that graph becomes the one being edited (see [Which graph is edited](handles.md#which-graph-is-edited)).
- **An edit went too far.** <kbd>Esc</kbd> during a drag puts it back where the drag began; <kbd>Ctrl</kbd>+<kbd>Z</kbd> undoes a finished one.

## It is slow {#it-is-slow}

- **A large Resolution.** 4096 and 8192 read 64 MB and 256 MB each time the node changes, and the GPU waits for each copy. Work at 512 or 1024 (see [Performance](index.md#performance)).
- **Several views at large resolutions.** Each Node View reads its own node at its own Resolution.
- **Some channels shown, or Tile 3×3, at a large Resolution.** Each makes a further copy of the picture; turn them off, or choose a smaller Resolution while you use them.
- **The material itself is slow.** The view only shows what the material makes; see [Resolution and GPU memory](../../../concepts/resolution-and-gpu-memory.md).
