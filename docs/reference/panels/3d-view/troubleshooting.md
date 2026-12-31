---
title: Troubleshooting the 3D View
description: What to do when the 3D View is black, grey, slow, noisy or blurry, when keys or clicks do nothing, and when what you see is not what you expected.
sidebar_position: 6
---

Find what you see; each entry says why it happens and what to do.

## The picture {#the-picture}

### The view is black or empty {#black}

- **Nothing is in front of the camera.** The footer's counts say whether the scene has anything: 0 triangles is an empty scene — drop a model on the view. Otherwise press <kbd>Home</kbd> to frame everything.
- **The camera is inside a model, or too close.** Press <kbd>Home</kbd>. A model nearer than the camera's **Near Clip** is not drawn: lower it in the camera's Properties.
- **The background is near black.** A camera's **Background** is a near-black **Color** to begin with: what you see may be the background, with the models elsewhere. Set it to **Environment** to see the environment behind them.
- **There is no light.** A camera with its **Lights** set to **None** and an environment set very low shows black models. Check the camera's **Environment** and **Lights**, and the environment's intensity.
- **The exposure is far off.** With a render profile set to **Manual** exposure, a high **EV100** makes a dim scene black. Try **Automatic**, or the **Default** look (see [Exposure](../../properties/render-profile.md#exposure)).
- **A debug channel is black.** **Emission**, **Height** and the OpenPBR channels are black where the material has none of them: that is the value, not a fault.
- **The editor has no graphics card to draw with.** It needs WebGPU; see [Requirements](../../../get-started/requirements.md).

### Everything is plain grey {#plain-grey}

- **The shading is Solid, Solid wireframe or Wireframe.** Press **Rendered** on the bar. The shading is shared by every 3D View, so switching it in one switches them all.
- **The materials are held after a recovery.** A bar across the editor says so: press **Show materials** (see [Recover work](../../../how-to/recover-work.md)).
- **The materials are still coming in.** As a scene opens, a surface wears a plain material until its shaders are built; it fills in by itself within moments (see [When surfaces show plain](./rendering.md#materials-coming-in)).

### The model wears the wrong material {#wrong-material}

Only dropping a material on a model changes what it wears: opening or picking another material in the Explorer does not. Drag the material from the Explorer onto the model. On a model of several parts it goes on the part under the pointer; hold <kbd>Shift</kbd> for every part of that mesh. See [Drag and drop](./index.md#drag-and-drop).

### The view does not look like my exported maps {#differs-from-maps}

The view shows light through the camera's render profile — exposure, grading, tone mapping, a LUT — and may show maps smaller than they are, up to the **Map limit**. None of it goes into exported maps. Use **Debug** to see a channel's values as they are. See [Raster and Ray Traced](./rendering.md#the-look).

### The maps look blurry {#blurry}

The view shows a material's maps at most at the **Map limit** of the scene it shows, and steps them down while the graphics card is short of memory. Click the scene in the Explorer and raise its limit in Properties if the card has room (see [Scene](../../properties/scene.md#map-limit)). The material, its exports and its bakes keep their own resolution.

### A model appears a moment late from behind another {#late-from-behind}

That is **Occlusion culling** guessing from the frames just drawn, as the camera moves fast. Click the scene in the Explorer and turn it off in Properties if it bothers you (see [Scene](../../properties/scene.md#occlusion-culling)).

## Ray Traced {#ray-traced}

### Black dots or squares that do not go away {#broken-pixels}

A pixel that holds no number shows black, and bloom or anti-aliasing can spread it into a square. Choose **Debug**, then **Broken pixels**, to mark every such pixel and see which pass they come from (see [Finding broken pixels](./shading.md#finding-broken-pixels)). The notice **The Ray Traced picture drops broken samples** is about the same fault, seen by Ray Traced.

### The picture is noisy {#noisy}

- **It is still gathering.** The footer counts its samples; it clears as they add up, and denoises as it settles. Hold still: it traces only while the view rests.
- **It stops too soon.** Raise the camera's **Preview Samples**, or set **Adaptive Sampling**'s **Quality** to **High**.
- **Denoise is off.** Turn it on in the camera's Properties (see [Camera](../../properties/camera.md#rendering)).

### It shows Raster while I move {#raster-while-moving}

By design: a traced picture moving would start again every frame. The footer says **Ray traced when still**; the traced picture comes back a moment after you stop. Dragging a material over a model also shows Raster until you let go.

### It stays on Preparing… {#preparing}

The tracer builds its shaders for the scene and its materials the first time, and after some changes: it can take a minute. The Raster picture stands in meanwhile.

### It says Could not be ray traced {#untraceable}

The scene's shape is more than this graphics card lets a shader read at once. Remove models, choose lighter shapes or lower tessellation; the Raster picture stands in meanwhile.

### The footer shows samples but the picture is not traced {#samples-in-plain-shading}

The shading is not Rendered: every other mode is drawn by Raster. Press **Rendered**.

## Speed {#speed}

### The view is slow {#slow}

- **Too many triangles.** The footer counts them, subdivision included: lower tessellation, give heavy models levels of detail, or remove what you do not need.
- **The look is heavy.** The render profile's realtime lighting at **High**, **Supersampling**, and many lights casting shadows cost the most. Lower them while you work.
- **Ray Traced uses the whole graphics card** while it gathers. Switch to Raster with <kbd>T</kbd> while you arrange.
- **Several 3D Views are drawing.** Close the ones you do not need.
- **Arranging a heavy scene?** Use **Solid**: no lights, shadows or effects.

See [Performance and quality](./rendering.md#performance-and-quality).

### The view stopped moving while an image renders {#frozen-while-rendering}

The 3D Views keep their last frame while **Render image** works, so it has the graphics card to itself; they draw again when it is done.

## Keys and clicks {#keys-and-clicks}

### The 3D View's keys do nothing, or do something else {#keys-do-nothing}

- **Another panel is the one worked in.** Click in the view first: in the graph, <kbd>F</kbd>, <kbd>Delete</kbd> and <kbd>Ctrl</kbd>+<kbd>D</kbd> are the graph's own.
- **A text field has focus.** Click in the view.
- **The key was changed.** Check **Settings → Shortcuts**, or press <kbd>?</kbd> for what each key does now.
- **With several 3D Views,** the keys go to the one last worked in.

### W, A, S and D change the tool instead of flying {#wasd}

The fly keys work only while the right or middle button is held, and only for a Free camera. Hold the right button in the view, then press them.

### Right-clicking shows no menu {#no-right-click-menu}

The 3D View has none: the right button moves the camera. Make cameras, lights and models from the scene's menu in the Explorer, and render from a camera's menu there.

### Clicking a probe does not pick it {#cannot-pick-probe}

Only models, and the icons of lights and other cameras, are picked by clicking in the view. Pick a probe volume, a reflection probe or an orbit point from its row in the Explorer; its handles then work in the view.

### No handles show on what I picked {#no-handles}

- **The Scale tool on something with no scale.** Lights, cameras and probe volumes have none: press <kbd>W</kbd> or <kbd>E</kbd>.
- **The camera you look through** has no handles: turn on **Lock camera to view** and turn the view instead, or press <kbd>0</kbd> to go back to the view's own camera and drag it from there.
- **A probe volume with Rotate**, or **Light probes** hidden: a volume only moves, and only while its gizmo is shown. Reflection probes need **Reflection probes** shown.
- **It is behind the camera.** Press <kbd>F</kbd> to frame it.

### The grid is missing {#no-grid}

The **Gizmos** button's left half hides every gizmo at once, and the **Grid** toggle in its menu hides the grid alone. Each 3D View has its own. Seen from below the ground, the grid is half as strong.

### Delete removed the whole model {#delete-whole-model}

With a mesh of a model picked (by a double-click), <kbd>Delete</kbd> and <kbd>Ctrl</kbd>+<kbd>D</kbd> act on the whole model. <kbd>Ctrl</kbd>+<kbd>Z</kbd> brings it back.

## Still stuck {#still-stuck}

See [Troubleshooting](../../troubleshooting.md) for reporting a problem, and the [FAQ](../../faq.md#scenes-and-the-3d-view) for more about scenes and the view.
