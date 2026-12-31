---
title: Frame
description: The Frame panel — the passes the 3D View's picture is made of, in order, what each takes on the graphics card, why a pass was left out, and what any of its textures holds.
sidebar_position: 10
---

The Frame panel shows how the 3D View makes its picture: every pass of a frame in the order it is drawn, how long the graphics card takes over each, and the textures it draws in — any of which can be looked at. Use it to find what makes a scene slow, or why an effect does not look as you set it.

## Opening it {#opening-it}

**Window → Frame** opens it, or brings forward the one there is: there is only ever one. The first time, it goes under the graph, as a tab beside the Asset Library, Nodes and Console when one of them is open there.

It follows the 3D View you worked in last. With none open it says **Open a 3D View to see how its picture is made.** Frames are timed only while the panel is shown, so it costs nothing once it is closed. A 3D View with nothing changing in it draws a few frames a second, and the panel follows at that pace.

## Passes {#passes}

Each line is a pass: its name, a bar as long as its share of the slowest one's time, and its time on the graphics card in milliseconds. Point at the time for what the processor took to prepare it. The times are averages of the last few frames, so they settle a moment after a change.

Above the list stand the times of the whole frame, **GPU** and **CPU**. At 60 frames a second there are about 16.6 ms for each. Where the graphics card has no clock that can be read, the time has a **~** before it: it is judged by when the work was done, which is rough.

What a view does around its passes comes first, where it had anything to do:

| Line | What it is |
| --- | --- |
| **Culling** | Finding what the camera cannot see, for it not to be drawn |
| **Probes** | Light probes and reflection probes being made or refreshed |
| **Displaced normals** | The normals of a surface moved by its height |
| **Front faces for shadows** | Depth and normals drawn for the shadows on screen alone, where no pass before had them |
| **Ray tracing** | In the ray-traced view: the picture's next samples |
| **Everything else** | Work of the frame outside every pass, such as the grid and the handles |

**Light for node pictures**, **Exposed light for node pictures** and **Picture for node pictures** are small copies made for the [pictures on the nodes](../shader-language/visual-graphs.md#pictures) of a visual render effect. They are drawn only while such pictures are on screen.

Which passes follow depends on the view, the scene and its [render profile](../properties/render-profile.md). The ray-traced view traces its light in one go and has only the passes after it: depth of field, exposure, bloom, tone mapping and the like.

## Passes that did not draw {#left-out}

Turn on **All passes** to list the others too, each with a word for why. Point at the line for the whole sentence.

| Word | What it means |
| --- | --- |
| **Off** | Nothing in the scene or its render profile asks for it |
| **Not needed** | Nothing that is shown reads what it writes |
| **Waiting** | What it reads is not drawn yet, or its shaders are still compiling |
| **Failed** | It failed and is left out. The [Console](./console.md) says why |

## Textures {#textures}

Under a pass are the textures it drew in: name, size in pixels, format and memory. Click one to see it beside the list, as it stands right after that pass and drawn anew with every frame of the view. Click it again to put it away. Where a change leaves its pass out, the panel says that the view no longer draws it. One that is grayed out is of a kind that cannot be shown.

| Control | What it does | To begin with |
| --- | --- | --- |
| **Show as** | **Color**; one channel in gray — **Red**, **Green**, **Blue**, **Alpha**; or **Direction**, for values from −1 to 1 as normals are | **Color** |
| **Brightness** | How much brighter or darker it is shown than it is, from −10 to 10 stops. It changes only what you see here, not the 3D View | 0 |

Depth is shown black near the camera and white far from it. Light is kept before exposure and tone mapping, so it can look far too dark or too bright until **Brightness** is moved.

A texture is lent from pass to pass once nothing needs what it held, so the memory of the lines does not add up to what the view uses.

## Finding what breaks the picture {#finding-what-breaks}

A pass can give out pixels that hold no number, which every pass after it then spreads. The 3D View's Debug channel **Broken pixels** names the first pass that does, by the names used here (see [Finding broken pixels](./3d-view/shading.md#finding-broken-pixels)); click that pass's textures here to look at them.

## Finding what is slow {#finding-what-is-slow}

1. Turn the view to what is slow, and keep it moving, so frames are drawn at full rate.
2. Look for the longest bar.
3. Change what asks for that pass, and watch its time:

| Longest pass | What to try |
| --- | --- |
| **Shadow maps** | Fewer lights that cast shadows, or a smaller shadow map |
| **Materials** | A smaller material resolution, or fewer lights |
| **Ambient occlusion**, **Indirect light**, **Screen reflections** | A lower quality of that effect in the render profile |
| **Fog** | Linear or height fog in place of volumetric |
| A render effect of your own | Fewer samples in its code (see [Writing your own render effects](../shader-language/render-effects.md)) |
