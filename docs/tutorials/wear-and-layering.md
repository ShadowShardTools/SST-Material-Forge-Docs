---
title: Wear and layering
description: Add worn edges from curvature and dirt from occlusion to a material, settle a second look into its low parts, offer the dirt as a setting, and blend two whole materials.
sidebar_position: 2
---

A clean material looks new. This tutorial ages the brick wall from [A tiling brick material](./tiling-material.md): its edges wear pale, dirt gathers in its joints, sand settles in the mortar, and the amount of dirt becomes a setting anyone can change without opening the graph. The last part blends two whole materials into one.

Every mask here is read from the wall's own height, so the wear follows the bricks exactly. Three nodes do the layering, each suited to a different job:

| Node | Lays one look over another |
| --- | --- |
| **Blend** | Where a mask is white, by its **Opacity** |
| **Height Mix** | Where the new look stands higher than the old one, so it fills the low parts first |
| **Material Blend** | The same, for whole materials: every channel at once |

## Before you start {#before-you-start}

Open the project saved at the end of [A tiling brick material](./tiling-material.md) (**File → Open project…**) and open **Brick Wall** from the Explorer. In this tutorial:

- **the height** is the output of the first **Blend**, the one that multiplies the noise into the bricks;
- **the AO** is the **Height to AO** node;
- **the roughness Levels** is the **Levels** node wired to Roughness.

Give yourself room: drag the **Output** node further right. Several new Blends follow, so place each beside the nodes that feed it, left to right in the order you build them.

## Worn edges from curvature {#edge-wear}

Edges that stand out take the knocks. **Height to Curvature** finds them.

1. Add a **Height to Curvature** (Surface) and wire **the height → Height**. Set:

   | Setting | Value |
   | --- | --- |
   | **Output** | Convex (edges) |
   | **Radius** | 0.006 |
   | **Intensity** | 3 |

   *You see:* in the Node View, thin bright lines along the top edges of the bricks, black on the flat faces and in the joints.
2. Real wear is broken, not even. Add a **2D Fractal Noise** (2D Noise) with **Scale** 24, **Octaves** 4 and **Seed** 21.
3. Add a **Blend** (Composite). Wire **Height to Curvature → Background** and the new noise **→ Foreground**, and set **Blending Mode** to **Multiply**.

   *You see:* the edge lines, broken into patches.
4. Add a **Soft Threshold** (Adjustments) and wire that Blend **→ In**. Set **Position** to **0.2** and **Contrast** to **0.8**.

   *You see:* white chips along the brick edges on black. This is the edge mask. Lower **Position** for more wear, raise it for less.
5. Add a **Constant** (Inputs). Its **Type** is **Color** to begin with; set **Color** to `#C4906E`, a pale, dusty brick.
6. Add another **Blend** and wire:

   - **Gradient Map → Background** (the wall's color so far),
   - **Constant → Foreground** (the worn color),
   - **Soft Threshold → Mask**.

   Leave **Blending Mode** at **Normal** and set **Opacity** to **0.8**.
7. Wire this Blend **→ Base Color** on the Output. The new wire replaces the one from the Gradient Map.

   *You see:* in the 3D View, the bricks' edges chipped pale.

## Dirt in the cavities from occlusion {#dirt-in-cavities}

Dirt collects where the light does not reach: exactly what the AO already measures.

1. Add a **One Minus** (Math) and wire **the AO → A**.

   *You see:* the AO turned over: bright joints, black brick faces.
2. Add a **Levels** (Adjustments) and wire **One Minus → In**. Set **Input Low** to **0.1** and **Input High** to **0.5**, so the deepest joints reach full white and the faces stay black.
3. Add a **2D Fractal Noise** with **Scale** 6, **Octaves** 5 and **Seed** 42: large, soft patches, so the dirt is heavier in some places than others.
4. Add a **Blend**, wire **Levels → Background** and the noise **→ Foreground**, and set **Blending Mode** to **Multiply**.

   *You see:* the joints, bright in patches. This is the dirt mask.
5. Add a **Constant** and set its **Color** to `#3B3129`, a dark soil brown.
6. Add a **Blend** and wire:

   - the edge-wear Blend (the one wired to Base Color) **→ Background**,
   - the soil **Constant → Foreground**,
   - the dirt mask **→ Mask**.

   Set **Opacity** to **0.75** and wire this Blend **→ Base Color** on the Output.

   *You see:* dark grime in the joints, patchy along the wall.
7. Dirt is duller than brick. Add a **Constant**, set its **Type** to **Float** and **X** to **1**: a roughness of 1, fully matte.
8. Add a **Blend** and wire **the roughness Levels → Background**, the float **Constant → Foreground** and the dirt mask **→ Mask**. Set **Opacity** to **0.75**, and wire this Blend **→ Roughness** on the Output.

   *You see:* the grime in the 3D View stops catching the light.

## Sand settling into the mortar {#height-mix}

**Height Mix** blends two maps by which is higher, so a new layer settles into the low parts of the one under it instead of fading over it.

1. Add a **Constant** with **Color** `#B9A37E`, a pale sand.
2. Add a **2D Fractal Noise** with **Scale** 4, **Octaves** 3 and **Seed** 5. It is the sand's own height: uneven, so it lies thicker in some joints than others.
3. Add a **Height Mix** (Composite) and wire:

   | Input | From |
   | --- | --- |
   | **A** | The dirt Blend wired to Base Color |
   | **B** | The sand **Constant** |
   | **Height A** | The height |
   | **Height B** | The new noise |

   Set **Opacity** to **0.35** and **Transition** to **0.05**.
4. Wire **Height Mix → Base Color** on the Output (its first output, **Output**).

   *You see:* sand in the mortar, in some joints and not others, never on the brick faces. Raise **Opacity** and the sand rises until it spills over the lower bricks; **Transition** softens the line where sand meets brick.
5. The sand should be matte too. The **Mask** output of Height Mix is where it put the sand. Add a **Blend** and wire the roughness Blend from the last section **→ Background**, the float **Constant** (roughness 1) **→ Foreground**, and **Height Mix's Mask → Mask**. Wire this Blend **→ Roughness**.

   One output can feed as many inputs as you like: the same float Constant now serves two Blends.

## Offer the dirt as a setting {#expose-a-setting}

So far, changing the amount of dirt means finding two Blends in the graph. A material input puts it in the material's Settings instead.

1. In the **Inputs** panel down the left of the graph, press **+** and choose **Float**.
2. Select the new input and set, in Properties:

   | Setting | Value |
   | --- | --- |
   | **Name** | Dirt |
   | **Mode** | Slider |
   | **Min** | 0 |
   | **Max** | 1 |
   | **Default** | 0.75 |

3. Drag **Dirt** from the Inputs panel onto the graph twice, beside the two dirt Blends: two **Input** nodes, both reading the same setting.
4. Select the Blend that lays the soil color over Base Color. In Properties, click the plug button beside **Opacity**: an **Opacity** input appears on the node. Wire one **Dirt** Input node to it.

   Properties now shows that Opacity is set by the wired input.
5. Do the same for the Blend that lays roughness 1 over the dirt, with the other Input node.
6. Click **Brick Wall** in the Explorer. Properties shows its **Presets** and, under **Settings**, a **Dirt** slider.

   *You see:* drag Dirt from 0 to 1 and the grime and its dullness come and go together in the 3D View.
7. Set **Dirt** to **1**, choose **Save current settings as a preset** and name it `Dirty`. Set Dirt to **0.2** and save another, `Clean`. Choose **Default** to go back to the input's default.

   A preset holds settings only, so one material now carries three looks. [Material settings and presets](../how-to/material-settings-and-presets.md) explains inputs and presets in full.
8. Save the project (<kbd>Ctrl</kbd>+<kbd>S</kbd>).

## Blend two whole materials {#material-blend}

Blend and Height Mix lay one map over another. **Material Blend** lays a whole material over another, every channel by the same mask, so color, roughness, normal and height stay in step. Here a thin plaster is laid over the brick wall.

### A plaster to lay {#a-plaster-to-lay}

1. In the Explorer, right-click **Materials** and choose **New** › **Material**. Rename it `Plaster`. It opens in the Graph with its Output node.
2. Build it from four nodes:

   | Node | Settings | Wire to |
   | --- | --- | --- |
   | **2D Fractal Noise** | **Scale** 8, **Octaves** 6 | **Height** |
   | **Height to Normal**, fed by the noise | **Depth** 0.02 | **Normal (Tangent Space)** |
   | **Constant** | **Color** `#D8D2C4` | **Base Color** |
   | **Constant** | **Type** Float, **X** 0.85 | **Roughness** |

### A material that takes both {#a-material-that-takes-both}

1. Create another material and name it `Plastered Wall`.
2. In its **Inputs** panel, press **+** and choose **Material**, at the foot of the menu. Name it `Base`, leave **Profile** at **Simple PBR**, and drag **Brick Wall** from the Explorer onto its **Default** field.
3. Add a second **Material** input, `Top`, and drop **Plaster** on its Default.
4. Drag **Base** and **Top** onto the graph. Add a **Material Blend** (Material) and wire **Base → Background** and **Top → Foreground**.
5. Select the Material Blend and turn **Height Blend** on. Set **Opacity** to **0.45** and **Transition** to **0.05**.

   With Height Blend on, the two materials' heights decide where the plaster shows: it settles first into the mortar and the lowest bricks, and rises over more of the wall as Opacity goes up. Wire a mask into **Mask** to keep it to some parts of the wall only.
6. A material wire carries the whole material; the Output takes channels. Add a **Material Extract** (Material) and wire **Material Blend → Material**. Then wire its **Base Color**, **Normal (Tangent Space)**, **Roughness**, **Height** and **Ambient Occlusion** to the Output slots of the same names.
7. Drag **Plastered Wall** from the Explorer onto the sphere in the 3D View.

   *You see:* the brick wall with plaster in its joints and low places, lit as one surface. The model keeps wearing it while you open and edit other materials.

Because Base and Top are inputs, Plastered Wall's Settings let anyone swap either material for another of the same profile. See [Materials on one wire](../how-to/subgraphs-and-structures.md#materials-on-one-wire).

## What next {#what-next}

- [Masks from height](../concepts/node-families/masks-from-height.md) — more masks read from a height.
- [Driving settings with images](../how-to/driving-settings-with-images.md) — a setting that varies across the texture, such as an Opacity painted by a mask.
- [Baking from a model](./baking-from-a-model.md) — curvature and occlusion baked from a model, for wear that follows its shape.
- [Batch from the command line](./batch-from-the-command-line.md) — export the Dirty and Clean presets without opening the editor.
