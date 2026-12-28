---
title: Lighting a scene
description: Build a scene of several models wearing your materials, light it with an environment and a light, frame it with a camera and a render profile, trace it and render an image.
sidebar_position: 4
---

A material is judged in the light it will be seen in. This tutorial builds a small scene — a floor and three objects — dresses each in a material, lights it with a sky and a light of its own, frames it with a camera, traces it and saves a finished picture. It takes about twenty minutes.

Any materials will do. The steps use **Brick Wall** from [A tiling brick material](./tiling-material.md) and **Plastered Wall** from [Wear and layering](./wear-and-layering.md); use whichever of yours you have.

A scene holds four kinds of thing, each under its own heading below the scene in the Explorer:

| Under | What it is |
| --- | --- |
| **Models** | What the materials are shown on |
| **Environments** | A surrounding image that lights everything and shows behind it |
| **Lights** | Lights of the scene's own, in light groups |
| **Cameras** | How the scene is looked at: picture size, renderer, look |

## Make a scene {#make-a-scene}

1. In the Explorer, press **+** on the **Scenes** heading (or right-click it and choose **New scene**). Type `Courtyard` and press <kbd>Enter</kbd>.

   The new scene starts with what the 3D View shows now: its model, with the material on it.
2. Double-click **Courtyard** to show it in the 3D View. Its name now stands in the **Scene** list at the left of the view's foot.

## Add the models {#add-the-models}

1. Right-click the scene's **Models** heading and choose **New model → Primitives → Plane**. Name it `Floor`.

   *You see:* a small square lying flat, facing up, like a floor tile.
2. With Floor selected, set its **Scale** under **Transform** in Properties to **10**, **1** and **10**: a floor ten times as wide each way.
3. Add two more: **New model → Primitives → Torus Knot**, and **New model → Primitives → Cube**. To use a model of your own instead, drag it from the Explorer's **Models** (under Resources) onto the 3D View.
4. Place them. Click a model in the 3D View, press <kbd>W</kbd> for the move handles and drag an arrow; or type its **Position** in Properties. Set them side by side on the floor, each resting on it rather than sunk into it. <kbd>E</kbd> gives rotate handles and <kbd>R</kbd> scale handles.

   *You see:* the torus knot and the cube on the floor, beside the model the scene started with.

## Dress the models {#dress-the-models}

1. Drag **Brick Wall** from the Explorer onto the floor in the 3D View. While you drag, the surface under the pointer is marked.
2. The bricks are huge on a floor this size. In the Explorer, open Floor's row, click its mesh, and under **Material slots** set **Tiling** to **8** and **8**.

   *You see:* a brick floor of ordinary-sized bricks.
3. Drag **Plastered Wall** onto the cube, and other materials onto the torus knot and the first model. On an imported model with several parts, the material goes on the part under the pointer; hold <kbd>Shift</kbd> as you drop to put it on every part.

   Only a drop changes what a model wears. Opening or editing another material later leaves the scene as it is.

## Light it with an environment {#light-it-with-an-environment}

1. Open the scene's **Environments** heading and click the environment under it.
2. In Properties, press the round button on the **Map** field. In the window that opens, choose **Asset Library**, then **Day Sky 01**, and press **Use** (or double-click it).

    *You see:* an open sky behind the models, lighting them softly from all round, with sunlight from the sky's sun.
3. Leave **Intensity** at **Exposure** **13**, a daylit sky. Drag **Rotation** to turn the sky about the scene until the sun's shadows fall across the floor the way you want, for example **120**.

    The scene's sun follows: the **Directional Light** a new scene starts with has **Environment Projection** on, so it shines from where the map's sun is and turns with it.

## Add a light {#add-a-light}

A sky lights everything evenly. A light of your own picks out the subject.

1. Right-click the scene's **Lights** heading and choose **New light → Area**. It goes into **Light Group**, the group every scene starts with.
2. In its Properties, under **Emission**, set **Intensity** to **3000** with **Unit** **Lumen**, and **Temperature** to **4500** K, a slightly warm white.
3. Place it with its anchor instead of its position. Under **Anchor**, turn on **Anchored**, choose the torus knot as **Model**, and press the **Front left** preset.

    *You see:* the light swings round to the front left of the torus knot, above it, facing it; its gizmo shows where it stands. Drag **Distance** until it stands a little way off the models: nearer is brighter and casts softer shadows. If you move the torus knot later, the light moves with it.

## Frame it with a camera {#frame-it-with-a-camera}

1. Right-click the scene's **Cameras** heading and choose **New camera**. Name it `Hero`. It stands where the view does.
2. At the foot of the 3D View, choose **Hero** in the **Camera** list, so the view looks through it, and press the lock beside the list — **Lock camera to view** — so that moving the view moves Hero.
3. In Hero's Properties set:

    | Setting | Value | Why |
    | --- | --- | --- |
    | **Size** | Full HD — 1920×1080 | The picture's size in pixels; the view is framed to its shape |
    | **Mode** | Orbit | Turns about the point it looks at, which is easier to frame with |
    | **Render Profile** | Natural | A soft, film-like look; press the field's round button to choose it |
    | **Environment** | the scene's environment | Already chosen for a new camera |
    | **Light Group** | All | Already chosen: both lights light it |

4. Frame the shot in the 3D View: drag with the right mouse button to turn about the models, and roll the wheel to come nearer or go farther. For a set view, open Hero's row in the Explorer and click its **Orbit Point**: under **Angle** in its Properties, **Three-quarter front left** puts the camera there in one click, keeping its distance.

## Trace it {#trace-it}

1. Under **Rendering**, set **Renderer** to **Ray Traced**. Leave **Adaptive Sampling** and **Denoise** ticked.

    *You see:* light followed as it bounces: the models shadow and reflect one another and pick up the brick floor's color. The picture starts grainy and clears over a few seconds while nothing moves, its samples counted at the right of the view's foot. While you turn the view it is drawn raster, and the trace takes over as soon as you stop.
2. Set **Render Samples** to **2048**. The view keeps gathering its **Preview Samples** (1024); a render gathers the Render Samples.

<kbd>T</kbd> in the 3D View switches Hero, while you look through it, between Raster and Ray Traced, for a quick comparison.

## Render an image {#render-an-image}

1. Right-click **Hero** in the Explorer and choose **Render image…** (or press **Render image…** at the foot of its Properties).
2. In the window, choose the file type under **File** — **PNG** at 8 bits for a picture to share, or **OpenEXR** to keep the light's full range for later grading — and press **Render**.

    *You see:* the picture drawn small as it gathers its samples, then denoised. When it is done, a save dialog asks where to put the file, named after the scene and the camera. **Cancel** stops it at any time.
3. Save the project (<kbd>Ctrl</kbd>+<kbd>S</kbd>). The scene, its camera and its light are kept with it.

## What next {#what-next}

- [Scenes](../concepts/scenes/index.md) — scenes, and folders to keep a busy one in order.
- [Environments and fog](../concepts/scenes/environments-and-fog.md), [Lights](../concepts/scenes/lights.md) and [Cameras](../concepts/scenes/cameras.md) — every setting used above, and the rest.
- [Render profiles](../concepts/scenes/render-profiles.md) — make a look of your own: exposure, white balance, grading, bloom.
- [Batch from the command line](./batch-from-the-command-line.md) — render this camera from a script.
