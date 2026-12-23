---
title: Structures and Model Bake
description: The Node View's Structure view of every field of a structure, opening one field alone, and a Model Bake node's maps, tools panel and Cage Brush — over the UVs or on the model in 3D.
sidebar_position: 3
---

A node whose first output is a structure — a set of named maps on one wire, such as a Model Bake's — is shown in the [Node View](index.md) in a view of its own, every map at once. A Model Bake node adds a tools panel down the view's right, with the Cage Brush. What structures are is explained in [Subgraphs and structures](../../../how-to/subgraphs-and-structures.md); what a cage is, in [Rays and cages](../../../how-to/baking-from-models/rays-and-cages.md).

## The Structure view {#the-structure-view}

Every field of the structure is drawn side by side in a near-square grid, named in a band over it, straight from the GPU at its own resolution: a 2048 map is 2048 texels across, and a smaller field keeps its own size in its cell. Zoomed out, each screen pixel shows the mean of the texels under it, so a fine pattern does not shimmer.

![The Structure view of a Model Bake node: each map it baked in a cell of its own, named in a band over it](/img/guide/node-view/structure-view.png)

| To | Do this |
| --- | --- |
| Pan | Drag with the left or the middle button |
| Zoom | Turn the wheel: about the pointer, out to a quarter of the size that frames the whole grid and in to 16 screen pixels a texel |
| Frame the whole grid | **Reset view** in the header |
| See a field's size | Point at it: *Normal · 1024 × 1024 · double-click to open* |
| Open a field alone | Double-click it, or <kbd>Tab</kbd> to it and press <kbd>Enter</kbd> or <kbd>Space</kbd> |
| Go back to every field | **Back to fields** in the footer, or <kbd>Esc</kbd> — to the grid as you left it, the field you came from focused |

The footer says *Double-click a field to open it · drag to pan · wheel zooms*, and at its end how many fields there are and how large a texel is on the screen. The **R**, **G**, **B** and **A** buttons choose the channels shown, as for an image. **Tile 3×3** is for one image, and is off here. Zoomed in far enough, **Grid** in the **Gizmos** list draws the edges between texels. A field nothing made is a striped cell marked *Empty*, with nothing to open; its tooltip says *nothing made*.

### A field opened alone {#a-field-opened-alone}

Opened, a field is shown as any image is — zoomed, tiled, one channel at a time — and the footer names it after the node: *Model Bake · Normal*. It is read back at its own resolution, up to the footer's **Resolution**, which may be more than the material's own. While it is being read the view says *Reading Normal…*; a field that has made nothing since says *Normal: nothing made*. **Save as** saves the field opened; with every field shown, it saves the first.

### Structures through other nodes {#structures-through-other-nodes}

- A **Structure Split** shows the structure wired into it, as the node that makes that structure shows it.
- A **Structure Combine** shows the first image wired into it.
- A node whose handles are drawn over its input, such as a **Crop**, fed one field through a Structure Split, shows that field — never the whole grid. While it is read the view says *Reading its input…*.

## Model Bake {#model-bake}

Select a **Model Bake** node and the Node View shows its maps in the Structure view, with the Model Bake's **tools panel** down the view's right. The panel is folded to begin with, so the maps are seen whole: its handle, a double arrow in the view's top right corner (**Show Model Bake tools**), opens it, and the double arrow in its heading (**Hide tools**) folds it again. The heading names the node, and the material under it. Opened or folded by the keyboard, the focus goes with it.

Opened, the panel stands **beside** the image where the view is wide enough for both — the image laid out in the width left — or **over** the view's right in a narrow one. Each Node View keeps its panel open or folded with the layout.

### The Cage brush section {#the-cage-brush-section}

The panel's **Cage brush** section offers the Cage Brush for a Model Bake node with a low poly and no **Cage** model of its own. Otherwise it says *Nothing to paint: the cage is painted for a bake with a low poly and no cage model of its own.*

![The Model Bake tools open beside the image, the Cage Brush on: its UV and 3D choice, Mode, Radius, Strength and Show, and the low poly's UVs painted in the Node View](/img/guide/node-view/model-bake-tools.png)

| Control | What it does |
| --- | --- |
| **Paint the cage** / **Stop painting** | Turns the Cage Brush on or off in this view — its tooltip: *Cage brush — paint where the bake's rays start, over the low poly's UVs or on it in 3D*. On, the view shows the painted cage in place of the maps — *Preparing the low poly for painting…* while it is read — and the footer's **Resolution** and channel buttons are put away |
| **UV** / **3D** | Where the brush paints: **UV**, over the low poly's UVs, texel by texel; **3D**, on the low poly itself, a stroke carrying on across the UV seams. Each Node View keeps its own choice with the layout |
| **Page** | Over the UVs, where there are several: the page painted — a square of the UVs, a texture set where the low poly has several, or islands lying over others (a mirrored half), each painted apart |
| **Mode** | **Push** starts the rays farther out (<kbd>Alt</kbd>: nearer in); **Pull** nearer in (<kbd>Alt</kbd>: farther out); **Smooth** evens the reach and lean out with their neighbours on the island, where nothing is protected; **Skew** leans the rays toward the surface's own normal (<kbd>Alt</kbd>: back toward the averaged normals); **Erase** takes the paint back toward nothing painted; **Protect** keeps places as painted when Smooth or Estimate Cage smooths (<kbd>Alt</kbd>: takes the protection away) |
| **Radius** | How far a dab reaches, 1 to 256: in texels of the painted image over the UVs, in pixels of the view where it lands in 3D. 24 to begin with |
| **Strength** | How much a stroke changes where it is strongest, 1% to 100%. 50% to begin with |
| **Show** | The channel of the paint shown: **Reach**, how far out the rays start — gray as unpainted, orange farther, blue nearer; **Lean**, how far the rays lean toward the surface's own normal; **Protection**, where smoothing leaves the paint as it is |
| **Cage** | In 3D: shows the cage shell, where the bake's rays start, over the model, as the paint was last kept |
| **Rebake While Painting** | The node's own setting, as in Properties: each stroke's end rebakes the maps it touched, in the region it painted alone. Changing it is one step of undo |

Mode, Radius, Strength, Show and Cage are your brush, not the node's: shared by every Node View, kept until the editor closes, never saved with a project or part of a bake. See [Painting the cage](../../../how-to/baking-from-models/rays-and-cages.md#painting-the-cage) for how to paint a good cage.

### Painting over the UVs {#painting-over-the-uvs}

With **UV** chosen, the view shows the page of the low poly's UVs being painted, its layout's lines over it and the brush's ring about the pointer. Drag with the left button to paint a stroke — with <kbd>Alt</kbd> held, the other way; lifting it keeps the stroke, one step of undo. The wheel zooms and the middle button pans the view, as anywhere in it; **Reset view** puts it back. The grid, on, lies over the page, down to its texels once zoomed in.

### Painting on the model {#painting-on-the-model}

With **3D** chosen, the view shows the low poly in plain clay with the painted cage's colors on it, and the brush paints on its surface — into the same pages, each texel where the bake reads it on the model.

![The Cage Brush on the model in 3D: the low poly in clay with its painted reach, the axes in the corner and the ground grid under it](/img/guide/node-view/cage-brush-3d.png)

| To | Do this |
| --- | --- |
| Paint | Drag with the left button; with <kbd>Alt</kbd> held, the other way |
| Turn about the model | Drag with the right button |
| Move across | Drag with the middle button |
| Go nearer or farther | Turn the wheel |
| Frame the model | <kbd>F</kbd>, or **Reset view** in the header |
| Look along an axis | Click its end in the axes in the corner |

The header's **Gizmos** list is this mode's own while it shows, kept apart from the 3D View's so one view's choices never turn the other's off:

| Gizmo | What it draws | To begin with |
| --- | --- | --- |
| **Axes** | X, Y and Z in the corner: press one to look from it | On |
| **Grid** | The ground at height 0 of the low poly's space, in metres, the X and Z axes in their colors, hidden behind the low poly | On |
| **Wireframe** | The low poly's edges facing the view | Off |
| **Model bake** | Over the low poly, what of the node's bake is chosen below (see [The bake overlay](../../../how-to/baking-from-models/baking-and-checks.md#the-bake-overlay)) | Off |
| **Check map** | Under Model bake: where the kept Bake Check map says something went wrong: red no hit, blue outside the cage, orange a back face met, magenta overlapping UVs. Bake it first. | On |
| **Problem edges** | Under Model bake: the edges the last checks found: hard edges with no UV seam in yellow, the edges round mirrored islands in cyan. Press Check first. | On |
| **Texel density** | Under Model bake: how many texels a metre each triangle gets: green the low poly's middle, blue fewer, red more | Off |

The cage shell is the brush's own **Cage** choice, among its choices in the Model Bake tools.

### Cage brush keys {#cage-brush-keys}

The brush takes the keyboard while it has focus — a press on the picture gives it focus. The keys it takes go no further, so the graph's shortcuts do not take them too.

| Keys | What they do |
| --- | --- |
| `[` / `]` | A smaller or larger brush, a quarter at a time |
| <kbd>Ctrl</kbd> or <kbd>Alt</kbd> with `[` / `]` | A texel smaller or larger at a time — in 3D, a pixel |
| <kbd>Shift</kbd> with `[` / `]` | A weaker or stronger brush, ten percent at a time |
| <kbd>Shift</kbd> with <kbd>Ctrl</kbd> or <kbd>Alt</kbd> and `[` / `]` | Weaker or stronger a hundredth at a time |
| <kbd>Esc</kbd> | Abandon the stroke being painted |
| <kbd>F</kbd> | In 3D, frame the model |

The brackets are read by where they are on the keyboard as well as by what they type, so a keyboard whose brackets are elsewhere still has them. Each change is said for screen readers — *Radius 30 texels*, *Strength 60%*.
