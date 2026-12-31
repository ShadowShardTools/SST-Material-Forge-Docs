---
title: 3D View
description: The 3D View panel at a glance — a two-minute start, every control of its bar, picture and footer, drops, several views and where each setting is kept.
sidebar_position: 0
---

The 3D View shows a scene — its models wearing their materials, lit by its environment and lights — through the view's own camera, or through one of the scene's, framed to that camera's picture. Each 3D View has its own scene and its own camera; **Window → New 3D View** opens another. What scenes, cameras, lights and probes are is explained under [Scenes](../../../concepts/scenes/index.md); this part of the guide is about the view itself.

| Page | What it covers |
| --- | --- |
| This page | A two-minute start, the bar, the picture and the footer, drag and drop, several views, where each setting is kept |
| [Moving around](./navigation.md) | Free and Orbit cameras, the mouse, a trackpad, flying, framing, the views along the axes |
| [Shading](./shading.md) | Wireframe, Solid wireframe, Solid, Rendered and Debug, every debug channel, and what each mode costs |
| [Raster and Ray Traced](./rendering.md) | How the picture is drawn, samples and denoising, exposure and the look, performance and quality |
| [Picking, gizmos and handles](./gizmos-and-handles.md) | Picking in the view, the Gizmos menu, the grid and overlays, moving, rotating and scaling, the keyboard handles |
| [Keys and mouse](./keys-and-mouse.md) | Every key and gesture of the 3D View in one place |
| [Troubleshooting](./troubleshooting.md) | What to do when the view is black, slow, noisy, or does not do what you expect |

## Look around in two minutes {#quick-start}

1. **Turn the view.** Hold the right mouse button in the view and drag. A Free camera — as the view's own starts — looks about from where it stands; an Orbit camera turns about the point it looks at. The left button never moves the view.
2. **Come nearer.** Turn the mouse wheel. With a Free camera, hold the right button and press <kbd>W</kbd> <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd> to fly, <kbd>E</kbd> and <kbd>Q</kbd> to rise and sink; the wheel, turned while the button is held, sets how fast.
3. **Find what you lost.** Press <kbd>Home</kbd> to frame everything, or click a model and press <kbd>F</kbd> to frame it. <kbd>1</kbd>, <kbd>3</kbd> and <kbd>7</kbd> look from the front, the right and above.
4. **Pick and move.** Click a model: it is outlined and handles appear on it. Drag an arrow to move it; <kbd>E</kbd> turns the handles into rings to rotate it, <kbd>R</kbd> into squares to scale it, <kbd>W</kbd> back to arrows. Hold <kbd>Ctrl</kbd> to snap. <kbd>Ctrl</kbd>+<kbd>Z</kbd> undoes a drag.
5. **Change how it is drawn.** The five buttons at the left of the bar shade the scene as **Wireframe**, **Solid wireframe**, **Solid**, **Rendered** or **Debug**. <kbd>T</kbd> switches the view between **Raster** and **Ray Traced**.
6. **See through a camera.** Press <kbd>0</kbd> to look through the scene's camera, and again to come back. Turning the view never moves it, unless you lock it to the view with <kbd>L</kbd>.
7. **Put a material on a model.** Drag a material from the Explorer onto the model: the part under the pointer lights up, and the material goes on it when you let go.

The keys work while the 3D View is the panel you are working in: click in it first.

## The panel at a glance {#at-a-glance}

![The 3D View with its parts numbered: 1 the shading buttons, 2 the Gizmos button, 3 the Move, Rotate and Scale tools, 4 the axes, 5 the camera's frame, 6 the Scene list, 7 the Camera list, 8 the vertex and triangle counts](/img/guide/3d-view/view-tour.png)

| | Part | What it does |
| --- | --- | --- |
| 1 | Shading | How the scene is drawn: Wireframe, Solid wireframe, Solid, Rendered or Debug ([Shading](./shading.md)) |
| 2 | **Gizmos** | Shows or hides what is drawn over the picture; its arrow chooses each ([Gizmos](./gizmos-and-handles.md#the-gizmos-menu)) |
| 3 | **Move**, **Rotate**, **Scale** | The handles drawn on what is picked ([Handles](./gizmos-and-handles.md#move-rotate-and-scale)) |
| 4 | Axes | X, Y and Z as the view sees them: click an end to look from that way |
| 5 | The frame | Looking through a scene's camera, its picture at its shape, as large as the panel holds |
| 6 | **Scene** | The scene this view shows |
| 7 | **Camera** | The camera it is shown through: the view's own, or one of the scene's |
| 8 | Counts | The scene's vertices and triangles as drawn; for a ray traced camera, its samples beside them |

## Header {#header}

The controls sit on the panel's tab. When the panel is too narrow for them they fold behind **⋯** (*More of this panel's controls*), which drops them down below the header; they come back out as soon as there is room.

| Control | What it does |
| --- | --- |
| Shading (five buttons) | **Wireframe**, **Solid wireframe**, **Solid**, **Rendered** (the default) and **Debug**. The shading is shared by every 3D View and remembered on this machine. See [Shading](./shading.md) |
| **Debug channel** | Shown while Debug is on: the channel of the materials to show, unlit. See [Debug channels](./shading.md#debug-channels) |
| **View camera** | The view's own camera: its **Renderer** (*View renderer*), **Mode** (*View mode*), **Field of view** (*View field of view*), **Lit as** — the scene's camera whose light, background and render profile the view shows the scene with — and **Lock camera to view**. See [The view's own camera](../../../concepts/scenes/cameras.md#view-camera) |
| **Gizmos** | Two halves. The left, *Show gizmos*, shows or hides everything drawn over the picture at once — dark teal while shown; the arrow opens the menu of each: **Axes**, **Grid**, **Selection outline**, **Selection wireframe**, **Cameras** (with their **Range**), **Lights**, **Light probes** (with **Probe points**), and **Reflection probes**. A Model Bake node's diagnostics are drawn in the Node View instead (see [The bake overlay](../../../how-to/baking-from-models/baking-and-checks.md#the-bake-overlay)). See [The Gizmos menu](./gizmos-and-handles.md#the-gizmos-menu) |
| **Move**, **Rotate**, **Scale** | The *Transform tool*: arrows and squares to move what is picked, rings to rotate it, squares along a model's own axes to scale it. Their tooltips name their keys, <kbd>W</kbd>, <kbd>E</kbd> and <kbd>R</kbd> to begin with. See [Move, rotate and scale](./gizmos-and-handles.md#move-rotate-and-scale) |
| Plugins' tools | A button for each tool your [plugins](../../settings/plugins.md) add, after Scale. See [Plugins' tools](./gizmos-and-handles.md#plugin-tools) |

Each 3D View keeps its own gizmos and tool with the layout; a view opened next starts with those of the view last worked in.

## The picture {#the-picture}

Through the view's own camera, the picture fills the panel; through one of the scene's, it is that camera's, at its picture's shape, as large as the panel holds, with a darker margin around it. It is drawn at the size it takes on the screen, and **Render image** draws it at the camera's own size. A see-through background shows checks behind the models. While the gizmos are shown, the **Axes** sit in a corner: click an end — or <kbd>Tab</kbd> to it and press <kbd>Enter</kbd> or <kbd>Space</kbd> — to look at what the camera looks at from that way. A line in the top corner says what the view is doing for a moment:

| It says | When |
| --- | --- |
| **Fly speed 2.0×** | A Free camera's new flying speed, for a moment after the wheel sets it while a button is held |
| **Loading** *environment*… | The environment map lighting the view is being read |

Gizmos — the handles, the grid, the outlines, the icons of lights and cameras — are drawn over the picture, never in it: a render, a capture or a project's thumbnail shows none of them.

## Footer {#footer}

| Control | What it does |
| --- | --- |
| **Scene** | The scene this view shows: click for the project's scenes, type to narrow them, pick one with a click or the arrow keys and <kbd>Enter</kbd>. **No scene** while it shows none |
| **Camera** | The camera this view is shown through: **View camera**, its own, or one of that scene's, chosen the same way. Choosing one changes this view alone |
| **Lock camera to view** | Shown while the view looks through a scene's camera: on, moving the view moves that camera; off, it leaves the camera where it is |
| *N* vertices, *N* triangles | What the scene comes to as drawn, subdivision included |
| Samples | While the view traces — a ray traced camera, shaded **Rendered**: **Ray traced when still** while the view moves, **Preparing…** while its shaders are built, then the samples gathered — *· denoised* once a denoised picture is shown — or **Could not be ray traced**, where the raster picture stands in. Empty otherwise — a Raster camera, or another shading — and tracing again starts from **Preparing…**. See [Raster and Ray Traced](./rendering.md#samples-and-denoising) |

## Mouse {#mouse}

The left button picks and drags handles; it never moves the view. The right button turns the view, the wheel moves it nearer or farther, and the middle button slides a Free camera or brings an Orbit camera nearer. There is no right-click menu: the right button is the camera's. Every gesture is on [Moving around](./navigation.md) and [Keys and mouse](./keys-and-mouse.md#mouse).

## Keys {#keys}

The 3D View's keys — <kbd>W</kbd>, <kbd>E</kbd> and <kbd>R</kbd> for the tools, <kbd>F</kbd> and <kbd>Home</kbd> to frame, <kbd>1</kbd>, <kbd>3</kbd> and <kbd>7</kbd> for the views along the axes, <kbd>T</kbd> for Raster or Ray Traced, <kbd>0</kbd> and <kbd>L</kbd> for the scene's cameras, <kbd>Delete</kbd> and <kbd>Ctrl</kbd>+<kbd>D</kbd> for what is picked, and the keyboard handles — work while it is the panel you are working in, and can be changed under **Settings → Shortcuts**. In the graph the same keys do what they do there. The full list is on [Keys and mouse](./keys-and-mouse.md#keys); <kbd>F1</kbd> over the view opens this page.

## Drag and drop {#drag-and-drop}

| Dropped on the view | What happens |
| --- | --- |
| A material from the Explorer | Goes on the part of the model under the pointer — its polygons light up as you drag, and the view draws Raster while you do. With <kbd>Shift</kbd> held, on every part of the mesh under the pointer. Let go beside every model, it goes on every mesh of the model last picked or dropped on |
| A material from the [Asset Library](../asset-library.md) | Copied into the project, then put on the model as one from the Explorer is |
| A model from the Explorer's Resources | Added to the scene at its real size, picked, and framed once its shape is in, with its file's cameras and lights where its import settings bring them |
| A model from the [Asset Library](../asset-library.md) | Copied into the project, then added as above |
| A prefab from the Explorer | Placed in the scene, picked and framed (see [Prefabs](../../../concepts/scenes/index.md#prefabs)) |
| A prefab from the [Asset Library](../asset-library.md) | Copied into the project with all it uses, then placed as above |
| Model files from your system | Imported into the project; the first of them is then added as above |
| A scene from the Explorer | This view shows it |

Dropping makes this the view worked in, so what is dropped goes into the scene it shows. A material only ever changes on a model by being dropped on it: opening or picking another material leaves the models as they are.

## Rendering an image {#rendering-an-image}

To save the camera's picture as a file, right-click the camera in the Explorer, or use the button at the foot of its Properties, and choose **Render image…** (see [Render image](../../dialogs/render-image.md)). The 3D Views keep their last frame while it renders, so the render has the graphics card to itself.

## Several 3D Views {#several-3d-views}

**Window → New 3D View** opens another. Each view has its own scene and camera, chosen at its foot, and its own gizmos and tool; everything in a scene — models, materials, lights, environments — is the scene's, the same in every view that shows it. Two views can show one scene two ways, say one through the scene's camera, for the shot, and one free, to work in.

- The view last worked in — clicked in, dragged onto, or its tab pressed — is the one the 3D View's keys reach, and its scene is the one in use, which the Explorer and the scene's actions act on. Opening a scene from the Explorer shows it there.
- A view opened next starts on the scene in use, through its own camera, and the gizmos and tool of the view last worked in.
- The cameras the open views look through, and their scenes, are marked in the Explorer.
- Of the views showing one scene, one bakes its light and reflection probes; the others show what it bakes.
- Right-click a view's tab and choose **Move to new window** (or **Window → Move panel to new window**) to put it on another monitor. It goes on drawing while the main window is minimised, and stops while its own is. <kbd>Shift</kbd>+<kbd>Space</kbd> lets the view fill the editor's window, and again puts the layout back. See [Arranging the workspace](../../../get-started/the-interface.md#arranging-the-workspace).
- Every open view costs graphics card time each frame it draws: close the views you are not looking at when a scene is heavy (see [Performance and quality](./rendering.md#performance-and-quality)).

## Where each setting is kept {#where-settings-are-kept}

| Kept | What |
| --- | --- |
| By the camera, with the project | Where it stands, its **Mode** (Free or Orbit), its **Renderer** (Raster or Ray Traced) and samples, its render profile, environment, light group, background, picture size, field of view and clip planes. Every view looking through the camera follows them |
| By the view, with the layout | Its scene, its own camera — where it stands in each scene, its renderer, mode and field of view — and the scene's camera it looks through, locked or not, its gizmos and their settings, and its tool |
| By the scene, with the project | How every view showing it draws it: its map limit, streaming and compression of maps, its shadow, cookie and reflection probe atlases, and occlusion culling. Click the scene in the Explorer to set them (see [Scene](../../properties/scene.md)) |
| On this machine, for every 3D View | The shading and debug channel; **Settings → Display** (HDR output — see [Display](../../settings/display.md)) |
| While the view is open | A Free camera's flying speed |
