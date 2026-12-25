---
title: Baking from a model
description: Import a high and a low poly model, bake their normal, occlusion and curvature maps with the Model Bake node, check the bake, and build a material on the maps.
sidebar_position: 3
---

A detailed model is too heavy to use as it is; a simple one looks plain. Baking writes the detail of the detailed model — the *high poly* — into maps laid out on the texture coordinates of the simple one — the *low poly* — so the light model shades like the heavy one. This tutorial bakes a pair and builds a worn material on the maps. It takes about twenty minutes, plus the bake.

You need two model files of the same object, made in the same place and at the same size:

- **a low poly** with texture coordinates (UVs) laid out without overlaps, for example `Crate_low.fbx`;
- **a high poly**, as detailed as you like, with no texture coordinates needed, for example `Crate_high.fbx`.

glTF (`.glb`, `.gltf`), FBX, OBJ and STL files are read.

## Import the models {#import-the-models}

1. Open a project, or start one with **File → New project**.
2. In the Explorer, right-click the package and choose **Import files…**. Pick both files: they are filed in the package's **Resources › Models**.

   *You see:* both models under **Models**. Click one and Properties shows how its file is read; its **Real Size** should match the object's real size. If a model comes in 100 times too large or too small, its file states its units wrongly: set its **Units** and press **Apply** (see [Model import settings](../concepts/scenes/model-import-settings.md)).
3. Drag the low poly from the Explorer onto the 3D View. It is added to the scene beside the sphere and framed.

## Add the Model Bake node {#add-the-model-bake-node}

1. In the Explorer, right-click **Materials**, choose **New** › **Material** and name it `Crate`. It opens in the Graph.
2. Right-click the Graph, type `model bake` and pick **Model Bake** (Surface).

   *You see:* a node with one output and the words *Not baked*. It does nothing until you press Bake: not when a setting changes, not on export, not on save.
3. Select it. At the top of Properties, under **Models and bake**:

   - drag the low poly from the Explorer onto **Low Poly**;
   - leave **Bake From** at **High poly**;
   - drag the high poly onto **High Poly**.

## Choose the maps {#choose-the-maps}

1. Under **Maps**, leave **Preset** at **Default**. It bakes the four maps most materials need:

   | Map | What it holds | Used for |
   | --- | --- | --- |
   | **Normal** | The high poly's surface direction, in the low poly's tangent space | The material's Normal |
   | **ID** | A flat color for each material slot of the high poly | Masks for each part, with Color Key |
   | **Ambient Occlusion** | White where the surface is open, darker in creases | The material's Ambient Occlusion, and dirt |
   | **Curvature** | Mid gray on flat ground, lighter on edges, darker in grooves | Worn edges |

2. Switch **Bake Check** on too, further down the list. It is a diagnostic map that colors whatever went wrong where; you use it once below and can switch it off afterwards.
3. Under **Output**, set **Width** to **2048**, leave **Height** at **Same as width** and **Bit Depth** at **16-bit**. Set **Texture Sets** to **One for the model**, so the node gives all its maps on one output, **Maps**.

   [The baked maps](../how-to/baking-from-models/maps.md#what-is-baked) lists every map the node can bake.

## Set how far the rays reach {#set-the-rays}

For each texel of the low poly, the bake casts a ray at the low surface and records the first point of the high poly it meets. With no cage, the ray starts **Front Distance** outside the low surface and runs to **Back Distance** inside it, both in metres.

1. Open the **Distances** section, folded to begin with. For a crate about half a metre across whose bolts and planks stand up to 2 cm proud of the low poly, set **Front Distance** to **0.03** and **Back Distance** to **0.02**.

    Too short, and detail is missed; too long, and a ray can hit another part of the model first. The defaults, 0.05 each, suit many objects of this size.
2. Press **Check**, under **Bake**. It reads the models as a bake would and lists anything to put right under **Check findings**: overlapping UVs, models that stand apart, hard edges with no UV seam. A clean pair shows nothing.

## Bake {#bake}

1. Press **Bake**.

    *You see:* the node's header and the status bar count up; under Bake, each map has a row with its progress. When it ends, one line says how it went, such as *Baked 5 maps in 6.4 s*, and each map under **Maps** shows a small picture. The bake is one step of undo.
2. Look at **Bake Check**: in the Graph, with the node selected, open the 3D View's **Gizmos** menu (the arrow on the right half of the button) and turn **Model bake** on, with its **Check map** part.

    *You see:* the low poly in the 3D View, clear where the bake is sound. **Red** marks texels whose rays met nothing — lengthen the distances — and **blue** ones whose rays started inside the high poly — raise Front Distance. A few red texels at the edges of UV islands are normal.
3. If you changed a distance, the node says **Out of date**: press **Bake** again, which bakes only the maps that changed.

If the two models do not line up well enough for any one pair of distances, a cage — a copy of the low poly pushed out to wrap the high poly — sets where every ray starts. See [Rays and cages](../how-to/baking-from-models/rays-and-cages.md#where-the-rays-go).

## Use the maps in a material {#use-the-maps}

1. Add a **Structure Split** (Channels) and wire **Model Bake → Structure**.

    *You see:* one output for each map: **Normal**, **ID**, **Ambient Occlusion**, **Curvature** and **Bake Check**.
2. Wire **Normal → Normal (Tangent Space)** and **Ambient Occlusion → Ambient Occlusion** on the Output.
3. Add a **Constant** with **Color** `#6B5A45` (weathered wood) and wire it **→ Base Color**. Add a **Constant** of **Type** Float, **X** **0.7**, **→ Roughness**.
4. Drag **Crate** from the Explorer onto the low poly in the 3D View.

    *You see:* the light model with every bolt, plank edge and crease of the heavy one, in shading alone.
5. Now the wear. Add a **Soft Threshold** and wire **Curvature → In**; set **Position** to **0.6** and **Contrast** to **0.8**, keeping only the brightest, sharpest edges. Add a **Constant** with **Color** `#A38B6D` and a **Blend** (Composite): the wood Constant **→ Background**, the new Constant **→ Foreground**, **Soft Threshold → Mask**. Wire the Blend **→ Base Color**.

    *You see:* the crate's edges worn pale wherever the high poly had an edge.
6. To pick out one part, use the ID map: add a **Color Key** (Adjustments), wire **ID → In** and pick the part's color in the ID map with its **Color**. It gives a mask of that part alone, ready for a Blend.
7. Save the project (<kbd>Ctrl</kbd>+<kbd>S</kbd>). The maps are saved inside it: nothing is baked again when it opens.

To keep the maps without the models, press **Save as Textures** under the node's **Output**: each map becomes a texture in the package (see [Saving the maps as textures](../how-to/baking-from-models/baking-and-checks.md#saving-the-maps-as-textures)).

## What next {#what-next}

- [Baking maps from models](../how-to/baking-from-models/index.md) — every setting of the Model Bake node, baking a model from itself, and pairing parts by name.
- [Baking, checks and saving](../how-to/baking-from-models/baking-and-checks.md#checks) — Check, refused bakes and out-of-date maps.
- [Wear and layering](./wear-and-layering.md) — more ways to build wear from curvature and occlusion.
- [Lighting a scene](./lighting-a-scene.md) — set the crate in a lit scene and render it.
