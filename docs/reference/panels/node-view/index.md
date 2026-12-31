---
title: Node View
description: The Node View panel, which shows one node's output large — navigating it, what it shows for each kind of node, every button of its header and footer, its grid, pinning, several views and what its resolution costs.
sidebar_position: 1
---

The Node View shows the output of one node, large: the node selected in the graph being worked on — or, pinned, one node whatever is selected. Use it to look closely at a node, one channel at a time or repeated to check that it tiles, to place things on the image by dragging their handles, to draw curves, to look through every map a structure carries, to paint a Model Bake's cage, and to save what a node makes as a file.

![The Node View showing a Gradient Map: its header buttons above the image, and along its foot the node's name, Resolution, the R, G, B and A buttons, Tile 3×3, Save as and the zoom](/img/guide/node-view/node-view.png)

This page is the panel's reference. The pages under it go further:

- [Handles and curves](handles.md) — placing transforms, text, drawings, crops and perspective pins by hand, editing and drawing curves, and every key of them.
- [Structures and Model Bake](structures-and-bakes.md) — the Structure view, and a Model Bake node's maps, tools panel and Cage Brush.
- [Troubleshooting](troubleshooting.md) — what to do when the view is empty, blurry, slow, or shows no handles.

## Quick start {#quick-start}

1. **Click a node** in the graph. The Node View shows its output; its name is at the left of the footer.
2. **Turn the wheel** over the image to zoom, and **drag** with the left or middle button to move it. **Reset view** (the frame button in the header) puts it back at 100%, centered.
3. **Press Tile 3×3** in the footer to see the image repeated three by three: a seam shows as a line or a jump between copies.
4. **Alt-click R, G, B or A** to see one channel alone, in gray; Alt-click it again for all four.
5. **Select a UV Transform, Crop, Text, SVG or Perspective Pin** and drag the handles over the image to place it; select a curve node and drag its points (see [Handles and curves](handles.md)).
6. **Pin the tab** (the pin beside its close button) to keep the view on this node while you select others — and open a second Node View with **Window → New Node View** to watch two nodes at once.

## Navigating {#navigating}

| To | Do this |
| --- | --- |
| Move the image | Drag with the left or the middle button anywhere a handle is not. The middle button pans even where the left one places, draws or paints |
| Zoom | Turn the wheel over the view: from 10% to 800%, about the middle of the image |
| Go back to 100%, centered | **Reset view** in the header. On a structure's fields, it frames the whole grid instead; while the Cage Brush paints on the model in 3D, it frames the model, as <kbd>F</kbd> does |
| See the zoom | The number at the right end of the footer; none while the Cage Brush paints on the model in 3D, whose camera goes nearer and farther instead |

At 100% the image is drawn 220 screen points across, whatever its resolution, and its pixels are drawn as sharp squares when zoomed in rather than blurred. The zoom, the pan, the channels shown and Tile 3×3 belong to the view and stay as they are while you select other nodes; they start afresh when the view is opened again.

The Structure view, the Model Bake's 3D painting and the Cage Brush have controls of their own, described on [Structures and Model Bake](structures-and-bakes.md).

## The image {#the-image}

What the view shows depends on the node it shows:

| The node | What is shown |
| --- | --- |
| An image (most nodes) | The node's output, read back from the GPU at the footer's **Resolution** |
| A node whose handles choose part of its input — a **Crop** | That input, with the handles on it, and the footer starts *Showing its input*. With nothing wired to its input, the crop's own output |
| A curve node, or a node fed by one | Its output, with the curve over it to edit — the curve of the node feeding it where the curve comes in on a wire: the footer says *Editing …’s curve* |
| A **structure** (a node whose first output is a structure) | The **Structure view**: every field side by side, each at its own resolution, to open one at a time (see [The Structure view](structures-and-bakes.md#the-structure-view)) |
| A **Structure Split** | The structure wired into it, as the node that makes that structure shows it |
| A **Structure Combine** | The first image wired into it |
| A **Model Bake** node | Its maps, as a structure, with its tools panel down the right (see [Model Bake](structures-and-bakes.md#model-bake)) |
| A node that failed, with nothing drawn before | Why it failed, in red, as its badge in the graph says |
| A node made by a newer version, or one it feeds | *Made by a newer version of SST Material Forge: open the project there to use it*, or *Fed by a node made by a newer version…* (see [Node made by a newer version](../../properties/newer-node.md)) |
| A node of a [visual render effect](../../shader-language/visual-graphs.md), or of a [shader subgraph](../../../how-to/subgraphs-and-structures.md#shader-subgraphs) | What it gives, drawn live over the 3D View's picture, with no resolution to choose and nothing to save. With no node selected, the whole effect, or a shader subgraph's first output. A node without a picture, such as a reroute, says *This node has no picture: pick another, or none for the whole effect* |
| Nothing selected | *Select a node to preview its output*, and the footer says **No selection** |
| A node of a graph whose materials are held | *Materials are held: nothing is evaluated until Show materials* — after a recovery that held them (see [Recovering work](../../../how-to/recover-work.md)) |
| A pinned node since deleted | *The node this view was pinned to is no longer in the project.*, with **Unpin and follow the selection** |

While a new image is read — after an edit, or a new Resolution — the one before stays up until it lands, so the view never flashes empty. The image shows values from 0 to 1, as the node thumbnails do: a value past 1 looks white and one below 0 black, while the node keeps it exactly (see [Color](../../../concepts/color.md)).

## Header {#header}

The header holds the view's own buttons, on the tab's row. Where the panel is too narrow for them, they fold behind one button, **More of this panel's controls**, which drops them down below the header.

| Button | What it does |
| --- | --- |
| **Draw** (a pen) | Shown for a node with a curve. On, the left button draws a stroke freehand over the image, which becomes the curve — or a new path, for a node that holds several. Off, the left button pans. Its tooltip: *Draw a curve freehand*. See [Drawing a curve freehand](handles.md#drawing-a-curve-freehand) |
| **Gizmos** — left half | Shows or hides at once everything drawn over the image to work by: lit while they are shown, gray while hidden. Each gizmo keeps its own setting while they are hidden |
| **Gizmos** — the arrow | Opens the list of gizmos, each with its checkbox: **Grid** (see [The grid](#the-grid)), **Pixel values** and **Histogram** (see [Pixel values and histogram](#pixel-values-and-histogram)), and **Plugin drawings**, what your plugins draw over the image. While the Cage Brush paints on the model in 3D, the list is that mode's own: **Axes**, **Grid** and **Wireframe** (see [Painting on the model](structures-and-bakes.md#painting-on-the-model)). A press outside the list, or <kbd>Esc</kbd>, puts it away |
| **Reset view** (a frame) | Back to 100%, centered; on a structure's fields, the whole grid framed; painting on the model in 3D, the model framed |

![The Gizmos list open under the Node View's header, with Grid checked](/img/guide/node-view/gizmos-menu.png)

## Footer {#footer}

The bar along the foot of the view, from left to right:

| Control | What it does |
| --- | --- |
| Node name | The node shown — and, after a dot, the field of a structure opened alone. **No selection** when there is none |
| Hints | What the handles, the pen, the brush or the Structure view do with the pointer, as listed under [What the footer says](#what-the-footer-says) |
| Pixel values | The pixel under the pointer: where it is, and its red, green, blue and alpha — or its gray — read exactly from the node (see [Pixel values and histogram](#pixel-values-and-histogram)) |
| **Back to fields** | Shown while a field of a structure is open alone: back to every field (<kbd>Esc</kbd> does the same). Its tooltip: *Back to every field of the structure (Esc)* |
| **Resolution** | How large the node is read back to be shown, from 64 × 64 to 8192 × 8192 (see [Resolution](#resolution)). Hidden while the Cage Brush paints |
| **R**, **G**, **B**, **A** | The channels shown (see [Channels](#channels)). Shown while there is an image or a structure |
| **Tile 3×3** | The image repeated three by three (see [Tile 3×3](#tile-3x3)). Off and disabled on a structure's fields and while the Cage Brush paints |
| **Save as** (a download arrow) | Renders the node shown at a resolution of its own, to a file, the asset library or a package (see [Save as](#save-as)) |
| Zoom | The zoom, 10% to 800%. On a structure's fields, how many fields there are and how large a texel is on the screen: *9 fields · 250%* means each texel is two and a half screen pixels across |

### Resolution {#resolution}

**Resolution** is how large the Node View reads the node back from the GPU to show it — the longer side of the picture, in pixels, so a material that is not square is read in its own shape. Its tooltip: *The resolution the Node View shows the node at, at most the material's. Larger shows more detail and takes longer to read from the GPU*. Click it for the list, type to narrow it, and choose with the arrow keys and <kbd>Enter</kbd> or a click; <kbd>Esc</kbd> or a press outside puts the list away. Each choice is shown as **Max: 1024** and so on; its tooltip says *Show the node at up to 1024 pixels along its longer side*, or that it is larger than the material.

| Choice | Note |
| --- | --- |
| Max: 64, Max: 128, Max: 256 | Quick to read; enough to judge shapes and values. Zoomed in, each pixel is large, and the grid shows the edges between them |
| Max: 512 | Where every Node View starts |
| Max: 1024, Max: 2048 | Fine detail; at 800% a 2048 image is about a pixel per screen point |
| Max: 4096, Max: 8192 | For a high-density display, or to check that detail is there at all. Each read holds 64 MB (4096) or 256 MB (8192) on the computer's side, and stalls the GPU while it is copied — every time the node changes |

![The Resolution list open above the footer, Max: 64 to Max: 8192, Max: 512 chosen](/img/guide/node-view/resolution-list.png)

The view never shows a node larger than its material: a choice past the material's own resolution shows the material's, and says so in its tooltip — *Larger than the material: shown at its own 2048*. Raise the material's resolution in its Properties to see more (see [Resolution and GPU memory](../../../concepts/resolution-and-gpu-memory.md)). The choice only changes what this view reads: the material is evaluated, exported and baked at its own resolution whatever the Node View shows. A field of a structure opened alone is read at its own resolution, up to the one chosen here.

Each Node View has its own Resolution, kept with the layout: keep a quick one on the material's output and a detailed one pinned on the node you are tuning.

### Channels {#channels}

**R**, **G**, **B** and **A** choose the channels shown; each button's tooltip names it — *Red channel · Alt-click to show it alone*.

| Do | And the view shows |
| --- | --- |
| Click a button | That channel hidden, or shown again. A channel left out is black; with **A** off the image is opaque, so the color under transparent parts shows |
| <kbd>Alt</kbd>-click a button | That channel alone, in gray, opaque — alpha too, which then shows the coverage itself |
| <kbd>Alt</kbd>-click the button shown alone | All four channels again |

![The Node View showing only the red channel of a Gradient Map, in gray, after an Alt-click on R](/img/guide/node-view/channel-alone.png)

The channels apply to a structure's fields too. They change only what is shown: Save as always writes every channel.

### Tile 3×3 {#tile-3x3}

**Tile 3×3** draws the image three times across and three times down, in the same space, so a seam between copies shows as a line or a jump. Turn it on for the material's final maps and for any node you suspect (see [Making a texture tile](../../../how-to/make-a-texture-tile.md)). With the grid on, each copy's edges are drawn.

![The Node View with Tile 3×3 on: a Gradient Map repeated three by three, the grid marking each copy's edges](/img/guide/node-view/tile-3x3.png)

Handles and curves stay on the middle copy, with the curve's copies drawn faintly in the eight around it, so something meant to tile can be placed where it meets its own repeats.

Nine copies of a large image would make a picture larger than a browser can draw. Past 4096 a side, each copy is drawn at 4096 — the 3×3 of an 8192 image is 12288 pixels across, not 24576 — so zoomed far in, a tiled 8192 image looks a little softer than the same image untiled. Turn **Tile 3×3** off to see every pixel.

### Save as {#save-as}

**Save as** renders the node the view shows on its own, at any resolution from 64 to 8192, in any of the export formats, with every channel whatever the view shows — and saves it to a file, into your Asset Library, or into a package as a texture. The tooltip says what it saves: *render this node at a resolution of its own, to a file, the asset library or a package*. On a structure it saves the field opened alone, or the first field while all of them are shown: *render the first field at a resolution of its own; open a field to save another*. A node whose handles show its input — a crop — saves its own output, not the input. The button is disabled when there is nothing to save. See [Save as](../../dialogs/save-as.md).

## What the footer says {#what-the-footer-says}

The hints in the footer change with what the view shows:

| Showing | The footer says |
| --- | --- |
| A transform, Text or SVG | *Drag to move · corner to scale · knob to rotate · Shift snaps*. A node that could not turn would say *corner to resize*, with no knob |
| A Crop | *Showing its input · Drag to move · corner to resize · knob to rotate · Shift snaps*: a corner dragged moves, the one across from it stays |
| A Perspective Pin | *Drag a corner to pin it · drag inside to move · double-click to reset · Shift snaps* |
| A curve | *Drag a point · click the line to add · Alt-click to remove · Shift snaps to the grid*, then *drop an end on the other to close* — or, on a node of several paths, *drop an end on an end to join or close* |
| A curve kept by the node feeding this one | *Editing 2D Spline Path’s curve*, naming that node |
| A curve, with **Draw** on | *Draw a stroke to replace the curve* — or *Draw a stroke to add a path* — *· Esc cancels* |
| A gradient field waiting for a pick | *Drag a line across the image for Gradient’s colors · Esc cancels*, naming the field (see [Picking a gradient from the image](#picking-a-gradient)) |
| A structure's fields | *Double-click a field to open it · drag to pan · wheel zooms* |
| The Cage Brush, over the UVs | *Drag to paint · Alt paints the other way · [ ] radius · Shift+[ ] strength · Esc abandons a stroke · middle button pans* |
| The Cage Brush, on the model in 3D | *Drag to paint · Alt paints the other way · right button turns · middle button pans · wheel zooms · F frames · [ ] radius · Shift+[ ] strength · Esc abandons a stroke* |

Every gesture is explained, with its keys, on [Handles and curves](handles.md) and [Structures and Model Bake](structures-and-bakes.md).

## The grid {#the-grid}

**Grid**, in the **Gizmos** list and on to begin with, lays a faint grid over the image:

- **The image's edges**, the strongest lines — and each copy's edges while it is tiled 3×3.
- **A tenth of the image apart**, from about 100%; **a hundredth apart**, fading in as you zoom toward 800%. Each set of lines fades in as it grows far enough apart to read, and out as it crowds, so no line ever appears or vanishes at once.
- **The edges between pixels**, once each pixel is six or more screen points across: zoomed in on a small Resolution (at 800%, 128 × 128 shows them clearly), on a structure's fields zoomed in, and over the UVs the Cage Brush paints.

![The grid zoomed in to 800% on a 128 × 128 image: the image's tenths, and the edges between its pixels](/img/guide/node-view/grid-texels.png)

The grid lies over the handles but never in their way: a press goes through it to the handles, the curve points and the brush. It is only drawn on the screen — never in the image, a thumbnail, a capture or what Save as writes — and it is put away while a color is picked from the screen. Hide it with its checkbox, or every gizmo at once with the left half of **Gizmos**. Each Node View keeps its own choice with the layout.

## Pixel values and histogram {#pixel-values-and-histogram}

**Pixel values**, in the **Gizmos** list and on to begin with, shows the pixel under the pointer in the footer: its place, counted from the top left of the node's own image — *120, 45* — and its values, three decimals each: **R**, **G**, **B** and **A** for a color, **Gray** for a grayscale node (with **A** where it has an alpha). They are read exactly from the node on the GPU, at the node's own resolution, whatever the footer's Resolution — a height of 1.25 or a normal of −0.3 reads as just that, where the picture shows white and black. They are read again as the node changes under a pointer at rest. On a structure's field opened alone they are read from the picture as shown, 8 bits a channel.

**Histogram**, off to begin with, draws how the image's values spread over the view's bottom left corner: brightness filled, with red, green and blue drawn over it — or, with one channel shown alone, that channel. It follows the R, G, B and A buttons. It counts the picture as the view shows it, so values past 0 or 1 sit at its ends; past 512 a side, an even grid of its pixels. Levels and Curves have a histogram of their own in their Properties (see [Histogram](../../properties/node.md#histogram)).

Both belong to each Node View, kept with the layout, and the left half of **Gizmos** hides the histogram with everything else drawn over the image.

## Picking a gradient from the image {#picking-a-gradient}

A gradient field in Properties — Gradient Map's, a profile's — has a pipette beside its interpolation button. Press it, then drag a line across the image in any Node View: the colors along the line become the gradient, its left end where the line starts. The view takes 128 colors along the line, each the average of the 3 × 3 pixels about its point, and gives the gradient as few stops as keep it within about 1.5 % of every one of them, sixteen at most, blended **Linear**. It is one step of undo. Press the pipette again, or <kbd>Esc</kbd>, to call it off; a press that does not drag picks nothing.

The colors are the picture as the view shows it, 8 bits a channel. To pick from a photo while the gradient's node is selected, pin a second Node View to the photo's node (see [Pinning](#pinning)) and drag across that one.

## Handles {#handles}

Select a **UV Transform**, **Normal UV Transform**, **Text**, **2D Spline Text Outline**, **SVG**, **Crop** or **Perspective Pin** and its handles are drawn over the image, to place it by dragging; select a curve node and its points are. Dragging a handle edits the node — one step of undo a drag — and makes its graph the one being edited. Every handle works from the keyboard too: <kbd>Tab</kbd> to it and press the arrow keys. All of it is on [Handles and curves](handles.md).

## Cage brush keys {#cage-brush-keys}

A Model Bake node with no cage model of its own offers the **Cage Brush** in its tools panel, to paint where the bake's rays start — over its low poly's UVs, or on the model in 3D. Its controls and keys are on [Structures and Model Bake](structures-and-bakes.md#cage-brush-keys).

## Pinning {#pinning}

The pin on the tab, beside its close button, keeps the view on the node it shows: pin one Node View on the material's output and edit a noise far upstream in another, and both stay in sight. The tab then reads **Node View — *node***, and its pin stays lit. Its tooltip says what a click does: *Pin to this node*, *Unpin: follow the selection again*, or — with nothing selected — *Nothing to pin to: select a node*. The tab's right-click menu has **Pin to this node** or **Unpin** too, for the keyboard.

A pinned view keeps its node whichever graph you work in. Dragging its handles, or tabbing to one, makes the pinned node's graph the one being edited, so undo acts on it; panning and zooming do not. A pinned node that is deleted leaves the view saying so, with **Unpin and follow the selection**; undo brings the node back and the view with it. Opening another project lets go of every pin. See [Pinning](../../../get-started/the-interface.md#pinning).

## Several Node Views {#several-node-views}

**Window → New Node View** opens another, beside the last — as many as there is room for. Each has its own pin, zoom, channels, tiling, Resolution, gizmos, tools panel open or folded, and Cage Brush view, the last four kept with the layout. Right-click a tab and choose **Move to new window** to put a Node View in a window of its own, on a second monitor say: it shares every evaluated node with the main window, and its keys, lists and menus work there (see [Separate windows](../../../get-started/the-interface.md#separate-windows)). <kbd>Shift</kbd>+<kbd>Space</kbd> lets the view you are working in fill the window, and again puts the layout back.

## Performance {#performance}

- **The view evaluates nothing of its own.** It reads what the material's evaluation made for the node it shows, so showing a node costs a copy from the GPU, not a render. A node nobody looks at is not read.
- **Resolution is the cost you choose.** Each read is the Resolution squared, four bytes a pixel: 1 MB at 512, 16 MB at 2048, 256 MB at 8192 — read again every time the node changes, while the GPU waits for the copy. Keep a working view at 512 or 1024 and choose more only to inspect.
- **More resolution than the screen shows adds nothing.** At 800% the image is 1760 screen points across; past 2048, a higher Resolution shows more only on a high-density display. To see a map at its full size, open it as a structure's field, where you can zoom in to many screen pixels a texel, or save it with **Save as**.
- **Channels and tiling are cheap but not free.** Showing some channels makes a copy of the picture on the computer's side, and Tile 3×3 draws nine; at the largest resolutions use them at a smaller one.
- **Several views multiply.** Every Node View reads its own node at its own Resolution, and a pinned one keeps reading as its node changes.

See [Resolution and GPU memory](../../../concepts/resolution-and-gpu-memory.md) for what the material's own resolution costs.
