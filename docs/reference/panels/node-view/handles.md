---
title: Handles and curves
description: Placing transforms, text, drawings, crops and perspective pins by dragging their handles in the Node View, editing and drawing curves over the image, and every key and snap of them.
sidebar_position: 2
---

A node that places something on the image draws its handles over it in the [Node View](index.md), so it can be placed by hand: drag the handles, or <kbd>Tab</kbd> to one and press the arrow keys. The settings in Properties are the same numbers and stay in step, so use whichever suits — the handles to find a placement, the numbers to say it exactly. What each node does with them is explained in [Placing things by hand](../../../concepts/node-families/placing-by-hand.md) and [Splines](../../../concepts/node-families/splines.md).

## Which nodes have handles {#which-nodes-have-handles}

| Node | Handles |
| --- | --- |
| **UV Transform**, **Normal UV Transform** | A frame where the input lands: drag inside to move, four corners, four edge handles, and a knob to turn it |
| **Text**, **2D Spline Text Outline** | A frame around the text set: inside to move, four corners to size it, a knob to turn it |
| **SVG** | A frame the shape of the drawing: inside to move, four corners to scale it, a knob to turn it |
| **Crop** | A frame over the image it crops from, its corners and edges moving the side they are on |
| **Perspective Pin** | Four free corners, and inside to move all four |
| A curve node — **2D Spline Path**, **2D Spline Paths** and every node with a curve of its own — or a node fed one on its **Spline** input | The curve's points, its line, and on a Bézier curve each point's two handles |

A node shows its handles only where it can be placed:

- A frame is drawn where the thing is, from the same numbers the node draws with — a UV Transform with **Pixel Exact** or **Keep Tiling** on shows its frame where the snapped transform puts it.
- Text with nothing typed has no frame, and an SVG node with no drawing chosen has none.
- A node any of whose placement settings is set by a material input — an Input node wired to the setting — shows no frame: the input decides it, not the handles.
- A node fed its curve on a wire edits the curve of the node at the wire's other end, through any reroutes — select **2D Spline Render** and drag the points of the **2D Spline Path** drawing it; the footer says *Editing 2D Spline Path’s curve*. A curve that passed through a node changing it, such as a transform or a warp, is not where its points are, and is not offered.
- Handles are not drawn on a structure's fields, nor while the Cage Brush paints.

## The frame {#the-frame}

![A UV Transform's frame over the Node View: the rectangle where its input lands, turned, with corner and edge handles and the knob inside its top edge](/img/guide/node-view/transform-handles.png)

| Gesture | UV Transform | Text, SVG | Crop |
| --- | --- | --- | --- |
| Drag inside | Moves it, its **Offset** kept within a whole image either way | Moves it | Slides it without resizing, stopping at the image's edges |
| Drag a corner | Resizes both ways about the centre: the corner follows the pointer | Sizes the text (**Size**) or drawing (**Scale**) about the centre | Moves that corner; the opposite corner stays where it is |
| Drag an edge handle | Stretches the one axis it faces | — | Moves that side; the opposite side stays |
| Drag the knob | Turns it about its centre | Turns it | Turns the crop about its own centre |
| Double-click inside | Puts back the node's own starting placement: no scale, turn or offset | Puts back its starting size, place and turn | Puts back the starting crop, a tenth in from each side |
| <kbd>Shift</kbd> while dragging | Moves by eighths of the image, sizes by quarters, turns by 15° | Moves by eighths, sizes in steps of 0.05, turns by 15° | Moves and sets sides by eighths, turns by 15° |
| <kbd>Esc</kbd> while dragging | Puts it back where the drag began | | |

The knob sits inside the frame's top edge, on the line from the centre, so it stays in reach however large the frame grows. The handles keep their size on the screen at any zoom, and the frame reaches past the image's edges: an enlarged frame's corners can be grabbed outside the picture. Drag anywhere outside the frame to pan.

A **Crop** is drawn over the image arriving at its input, not over its own output — a stretched crop fills its frame however it is set, so a frame over its result would always look the same. The footer starts *Showing its input*. Its edges are its **Left**, **Right**, **Top** and **Bottom**, so a corner or edge moves the side it is on, the way a crop tool does.

![A Crop's frame drawn over the bricks it crops from, turned a little, the footer saying Showing its input](/img/guide/node-view/crop-handles.png)

## Perspective Pin {#perspective-pin}

| Gesture | What it does |
| --- | --- |
| Drag a corner | Pins that corner where you let go |
| Drag inside | Moves all four corners together |
| Double-click inside | Puts the corners back on the image's corners |
| <kbd>Shift</kbd> while dragging | Puts a corner on eighths of the image; moving, snaps the top left corner so the shape is kept |
| <kbd>Esc</kbd> while dragging | Puts it back where the drag began |

![A Perspective Pin's four corners over the Node View, pinning the bricks into a slanted quad](/img/guide/node-view/perspective-pin.png)

## Curves {#curves}

Select a curve node and its curve is drawn over the image, with a handle on each point. There are no modes to switch between:

| Gesture | What it does |
| --- | --- |
| Drag a point | Moves it. Pressing a point picks it, so Properties shows that point's own settings, such as its thickness |
| Drag a point near another | It lands exactly on it, within 8 screen pixels — another point of the same path or of the node's other paths |
| <kbd>Shift</kbd> while dragging a point | Puts it on a grid of sixteenths of the image instead |
| Click the line | Adds a point there, and goes on dragging it, so one gesture adds and places it |
| <kbd>Alt</kbd>-click a point | Takes it away — never below two points |
| Drop an end of an open curve on its other end | Closes the curve, dropping the doubled point; the curve and its **Closed** change as one step of undo. Needs three points or more |
| Drop an end on another path's end (2D Spline Paths) | Joins the two paths into one, end to end |
| Drag a Bézier handle | Shapes the curve through its point; the handle opposite turns to face it, keeping the curve smooth |
| <kbd>Alt</kbd> while dragging a Bézier handle | Breaks the pair, for a corner |
| Click a faint path (2D Spline Paths) | Works on that path instead; its points take the handles |
| <kbd>Esc</kbd> while dragging | Puts the curve back where the drag began |

![A 2D Spline Render with the Bézier curve of the 2D Spline Path drawing it laid over it: its points, its handles and the picked point](/img/guide/node-view/curve-editing.png)

Each point's two handles are shown only on a curve whose **Interpolation** is **Bézier**. A curve holds at most 64 points: at 64 the line adds no more, and pointing at it says *64 points, the most a curve holds: remove one to add another*. Two paths that would hold more than 64 together are left apart when one's end is dropped on the other's, and that is said. **New path**, **Delete path** and each path's **Closed** are in Properties.

With **Tile 3×3** on, the curve is edited in the middle copy and drawn faintly in the eight around it, so a curve meant to repeat is shaped where it meets its own copies.

## Drawing a curve freehand {#drawing-a-curve-freehand}

Turn on **Draw** — the pen in the header, shown for a node with a curve — and draw a stroke over the image with the left button. When you let go it becomes a curve of a few points, following the stroke to within two screen pixels and at most 64 points, ready to edit like any other:

- on a node of one curve, such as **2D Spline Path**, it **replaces** the curve — the footer says *Draw a stroke to replace the curve*;
- on **2D Spline Paths**, it **adds a path** — *Draw a stroke to add a path* — closed if you finish where you began.

A pen tablet's pressure becomes each point's thickness, so pressing harder draws thicker. <kbd>Esc</kbd> abandons the stroke being drawn. Each stroke is one step of undo. While **Draw** is on the left button draws over the image, so pan with the middle button — anywhere over the image too — or turn **Draw** off; the curve's handles come back when it is off.

## Keyboard {#keyboard}

Every handle, curve point and Bézier handle can be reached and moved from the keyboard. Press <kbd>Tab</kbd> in the Node View to go through them; a handle that has focus is drawn highlighted, and a curve point that gets focus is picked, as a press picks it.

| Keys | What they do |
| --- | --- |
| <kbd>Tab</kbd> / <kbd>Shift</kbd>+<kbd>Tab</kbd> | Go to the next or the previous handle, curve point or Bézier handle |
| Arrow keys | Move it a hundredth of the image a press — on the knob, turn it 1° (right or up clockwise, left or down back) |
| <kbd>Shift</kbd> with the arrow keys | A tenth of the image, or 15° |
| <kbd>Ctrl</kbd> or <kbd>Alt</kbd> with the arrow keys | A thousandth of the image, or 0.1° |
| <kbd>Enter</kbd> | Finish nudging the handle. On a curve's line, add a point after the picked one, halfway to the next |
| <kbd>Space</kbd> | On a curve's line, add a point after the picked one, as <kbd>Enter</kbd> does |
| <kbd>Enter</kbd> or <kbd>Space</kbd> on a faint path | Work on that path (2D Spline Paths) |
| <kbd>Esc</kbd> | Put the handle back where its nudges began |
| <kbd>Delete</kbd> / <kbd>Backspace</kbd> | Take the curve point that has focus away (never below two); focus moves to the point now in its place |

A run of nudges on one handle is one step of undo, however slowly it is pressed; moving the handle any other way — a drag, a value typed, <kbd>Ctrl</kbd>+<kbd>Z</kbd> — begins a new run from where it then stands. A key a handle takes goes no further, so the graph's own shortcuts do not take it too; <kbd>Ctrl</kbd>+<kbd>Z</kbd> and the other editor shortcuts go on working.

Each handle is named for screen readers, and each nudge is said — where the frame's centre is, how large it is and how far it is turned, or where a point stands:

| Handle | Its name |
| --- | --- |
| Inside a frame or a pin | Move |
| A frame's corners | Scale from the top left, Scale from the top right, Scale from the bottom right, Scale from the bottom left |
| A frame's edge handles | Scale height from the top edge, Scale width from the right edge, Scale height from the bottom edge, Scale width from the left edge |
| A frame's knob | Rotate |
| A Perspective Pin's corners | Move the top left corner, and so on round |
| A curve's points | Point 1, Point 2… |
| A Bézier point's handles | Point *n* handle in, Point *n* handle out |
| A curve's line | Add a point |
| Another path of 2D Spline Paths | Path 1, Path 2… |
| The pen's drawing area | Draw a curve |

## Which graph is edited {#which-graph-is-edited}

Dragging a handle, or tabbing to one, edits the node it belongs to and makes that node's graph the one being edited, so <kbd>Ctrl</kbd>+<kbd>Z</kbd> undoes it there. In a Node View pinned to a node of another graph, the handles switch the editor to that graph as you use them; panning and zooming never do.
