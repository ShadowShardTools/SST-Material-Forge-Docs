---
title: Shading
description: The 3D View's five shading modes — Wireframe, Solid wireframe, Solid, Rendered and Debug — every debug channel and how to read it, finding broken pixels and the pass or node they come from, and what each mode costs.
sidebar_position: 2
---

**Shading** is how the 3D View draws the scene, picked with the five buttons at the left of its bar. **Rendered**, the default, is the picture as the camera renders it; the other four show the shapes and the values of the materials plainly, to check them. The shading is shared by every 3D View and remembered on this machine: switch to Solid in one view and every view is Solid. A render, a capture or a project's thumbnail is always as rendered, whatever the view shows.

## The five modes {#modes}

| Mode | What it shows | Use it to |
| --- | --- | --- |
| **Wireframe** | Every edge of the scene, seen through: no surfaces | See how a model is built, its density, hidden parts |
| **Solid wireframe** | Plain grey surfaces with their edges over them | Judge the shape and its triangles together |
| **Solid** | Plain grey surfaces, lit from the view — from over your left shoulder with a soft sky from above, by the mesh's own normals, with no normal map | See the shapes alone: silhouettes, smoothing, displacement |
| **Rendered** | As the camera renders it: its renderer, lights, environment and render profile | Judge the material and the scene as they will look |
| **Debug** | One channel of the materials, unlit, its values as they are, chosen in the **Debug channel** list beside the buttons — or the picture with its [broken pixels](#finding-broken-pixels) marked | Check a value: is the roughness what you meant, does the normal map point the right way, are the UVs stretched |

![Wireframe: every edge of the scene, seen through, over a plain grey](/img/guide/3d-view/shading-wireframe.png)

![Solid wireframe: plain grey surfaces with their edges drawn over them](/img/guide/3d-view/shading-solid-wireframe.png)

![Solid: plain grey surfaces lit from the view, the shape alone](/img/guide/3d-view/shading-solid.png)

![Rendered: the material lit by the scene through the camera's render profile](/img/guide/3d-view/shading-rendered.png)

Every mode but Rendered is drawn by Raster, whatever the camera's renderer, with no exposure, tone mapping, screen effects, shadows or fog, in front of a plain grey instead of the camera's background: a debug channel shows its values as they are, a roughness of 0.7 as a grey of 0.7 on screen. Displacement and cut-outs show in every mode, and wireframe edges follow displaced surfaces. A ray traced camera traces again once the view is Rendered. The one exception is the Debug channel **Broken pixels**, which is the picture as Rendered draws it, by the camera's own renderer, with marks over it.

The wireframe of the shading modes is the whole scene's. **Selection wireframe**, in the Gizmos menu, draws only the picked model's edges over any mode, and <kbd>Shift</kbd>+<kbd>W</kbd> shows or hides that one (see [Overlays](./gizmos-and-handles.md#overlays)).

## Debug channels {#debug-channels}

While Debug is on, the **Debug channel** list beside the buttons picks the channel — each item's tooltip says how to read it. The channel is kept while you use another mode, for the next time you choose Debug.

![Debug, Base color: the material's color as authored, unlit](/img/guide/3d-view/debug-base-color.png)

![Debug, Roughness: white is rough, black a mirror](/img/guide/3d-view/debug-roughness.png)

![Debug, Normal (world space): the normal as shaded, normal map and all, X, Y and Z as red, green and blue](/img/guide/3d-view/debug-normal-world.png)

![Debug, UV checker: a checker laid over the UVs, so stretching and seams show](/img/guide/3d-view/debug-uv-checker.png)

### Surface {#surface}

| Channel | What it shows | How to read it |
| --- | --- | --- |
| **Base color** | The color under the light, as authored | Should hold no shading or shadows of its own: light belongs to the scene |
| **Alpha** | Opacity | White is solid, black is none |
| **Metallic** | How metal the surface is | White is metal, black is not; greys between are rare in real materials |
| **Roughness** | How rough the surface is | White is rough, black is a mirror |
| **Specular** | What the surface reflects head on (F0), from its metallic and color | Dark grey for most non-metals, the metal's own color for metals |
| **Ambient occlusion** | The material's own occlusion | Black is hidden from the light; white everywhere where the material has none |
| **Emission** | The light the surface gives, before exposure | Black where nothing glows |
| **Height** | What displaces the surface | Black where nothing does |

### Normals {#normals}

Directions are shown as colors: −1 to 1 along each axis becomes 0 to 1, X as red, Y as green, Z as blue.

| Channel | What it shows | How to read it |
| --- | --- | --- |
| **Normal (world space)** | The normal as shaded, normal map and all | A face pointing up (+Y) is green, one facing +X red, one facing +Z blue |
| **Normal (tangent space)** | The normal map as the surface reads it | Flat is (0.5, 0.5, 1), a light blue; bumps lean it toward red and green. |
| **Normal (geometry)** | The mesh's own normal, without its normal map, in world space | Smooth colors where the mesh is smoothed, flat ones where it is faceted |
| **Tangent** | The way an anisotropic gloss runs — its Tangent, Anisotropy Rotation and Tangent source — in world space | Streaks of gloss run along this direction; on a material that is not OpenPBR, the mesh's own tangent |

### Geometry {#geometry}

| Channel | What it shows | How to read it |
| --- | --- | --- |
| **UV** | U as red, V as green, starting again past each whole unit | Smooth ramps where the UVs are even; jumps at seams |
| **UV checker** | A checker over the UVs | Squares should stay square and the same size: stretched squares are stretched texture, broken rows are seams |
| **Level of detail** | Each part colored by the level of detail it is drawn at: 0 green, 1 yellow, 2 orange, 3 red, 4 magenta, 5 blue, 6 cyan | Changes as you move nearer or further; parts without levels show as 0. Ray Traced always draws level 0. The camera's render profile's **LOD Bias** moves the changes nearer or further (see [Levels of detail](../../properties/render-profile.md#levels-of-detail)) |
| **Map size** | Each part colored by the size its maps need for the picture — one texel a pixel, by how near it is and how its UVs spread the material — as a share of its material's own size: its own size green, half yellow, a quarter orange, an eighth red, a 16th magenta, a 32nd blue, a 64th or less cyan | Changes as you move, a few times a second; parts out of view need nothing. Repeated (tiled) materials and far surfaces need less. With the scene's [Stream maps](../../properties/scene.md#stream-maps) on, the maps are held at about these sizes |

### OpenPBR {#openpbr}

Black on materials without them.

| Channel | What it shows |
| --- | --- |
| **Coat** | The coat's weight |
| **Coat roughness** | The coat's roughness |
| **Coat tangent** | The way the coat's anisotropic gloss runs — its Coat Tangent, Coat Anisotropy Rotation and Tangent source — in world space; black where Coat Anisotropy is not wired |
| **Fuzz** | The fuzz's color, by its weight |
| **Transmission** | How much light passes through |

### Picture {#picture}

| Channel | What it shows | How to read it |
| --- | --- | --- |
| **Broken pixels** | The picture as rendered, with every broken pixel marked over it | A filled square with a ring around it wherever one is; the foot of the view counts them and names the pass they come from. See [Finding broken pixels](#finding-broken-pixels) |

## Finding broken pixels {#finding-broken-pixels}

A broken pixel holds a value that is no number at all (NaN, what dividing nothing by nothing or the root of less than nothing leaves), an infinite one or, in the picture's light, a color below zero. One broken value spoils whatever is worked out from it, so a single such pixel in a material can come out as a black dot, a black square once bloom or anti-aliasing has spread it, or a hole in a reflection. In a normal picture they are hidden: clamped to black at the end, or, in Ray Traced, the sample is traced again and after three tries left out.

Choose **Debug**, then **Broken pixels** in the **Debug channel** list. The view goes on drawing the picture as Rendered does and looks through every texture each pass of its frames draws in:

- **Marks.** A square of 8 pixels is filled wherever it holds a broken pixel, with a ring around it 24 pixels out, so one pixel can be found in a large picture. Magenta marks a broken value; orange marks a pixel where Ray Traced dropped a sample.
- **The count and the source**, at the foot of the view: how many pixels are broken and the pass they come from, by the name the [Frame panel](../frame.md#passes) gives it — **1,024 broken pixels from Materials**. This is the first pass of the frame whose own textures hold broken pixels while nothing it read did; the passes after it only carry them on. Where the pass draws effects of a render profile, the effect is named too — **from Effects over the light: Glitch**. Point at the text for the texture, its size and where the first broken pixel is.
- **No broken pixels** means every texture of the frame was looked through and none was found.

| The foot says | What it means |
| --- | --- |
| **Looking for broken pixels…** | The first frame is still being read back |
| **from** a pass | That pass made them: see the table below |
| **kept from the frame before by** a pass | Nothing in this frame made them; that pass read them from the last frame's picture, where they still were. Choose another channel and then this one again: the first frame looked through reads nothing of the frame before, so what it finds was made in it |
| **samples dropped in** so many **pixels** | Ray Traced only: samples that came back broken three times over and were left out, and in how many pixels. The material named after it is the one at the first of those pixels |

What to do about the pass named:

| Pass | Where to look |
| --- | --- |
| **Materials** | A material gives out a broken value, or a material shader does. Open the material and use **View → Find broken pixels** (below) |
| **Effects over the light**, **Effects over the picture**, **Look of an effect**, **Bloom** with an effect named | That render effect: a division or a root in its code that can meet zero or less. It is most often one written in WGSL: what an effect in the app's own language leaves is held within what a pixel of light can hold |
| **Fog**, **Ambient occlusion**, **Screen reflections**, **Indirect light**, **Depth of field**, **Temporal anti-aliasing** or another pass of the app's own | A fault of the app with this scene: please [report it](../../../how-to/report-a-problem.md) with the project |
| **Traced light** | The Ray Traced picture itself holds them; the dropped samples say where they come from |

Only textures that can hold such a value are looked through — those of floating-point numbers — and not the lights' shadow maps or the depth.

### In a material's graph {#broken-pixels-in-a-graph}

With the material's graph open, choose **View → Find broken pixels** in the menu bar. Its nodes are evaluated once more and each one's outputs are looked through as it renders. The node that first puts out a broken value — one whose own inputs hold none — is selected and brought into view, and a notice names its output and how many of its pixels are broken; the nodes after it only carry them on. Where several nodes break values by themselves, all of them are selected. **No broken pixels in** the material means none of its nodes puts one out.

Here a broken value is one that is no number or infinite: a value below zero is a value like any other between nodes. A subgraph's node is named as a whole; open the subgraph and look there for the node inside it. Most built-in nodes cannot put out such values — Math replaces them — so the usual sources are custom nodes and Code nodes: a division by an input that can be zero, a logarithm or a root of an input that can be negative. A material edited in tiles, too large to evaluate whole, cannot be looked through this way.

### Dropped samples in Ray Traced {#dropped-samples}

Ray Traced never lets a broken sample into the picture. It counts the ones it leaves out, and tells you once when more than one sample in a thousand is dropped — **The Ray Traced picture drops broken samples** — since that many show as dark pixels. A stray sample or two in millions is a rounding accident and is not reported. The **Broken pixels** channel shows where they are.

### What it costs {#broken-pixels-cost}

Nothing while it is not in use: no pass is added to a normal frame, no shader is compiled and no material is evaluated for it. While the channel is shown, each frame is looked through once more on the graphics card, which makes frames slower, more so with many passes; choose another channel or mode when done. **Find broken pixels** evaluates the open material's nodes once.

## What each mode costs {#cost}

Rendered is the costly one: lights and their shadows, the render profile's realtime lighting and effects, and for a ray traced camera, tracing. The other modes skip all of that, so on a heavy scene Solid or Wireframe keeps the view moving smoothly while you arrange models.

They also ask less of the materials. A material whose graph no panel shows — seen only on models in the 3D View — is evaluated only for what the view draws of it while it is not Rendered:

| Mode | What of such a material is evaluated |
| --- | --- |
| Wireframe, Solid wireframe, Solid | Its Height where a model wearing it is displaced, its Opacity where it is a cut-out or Transparent; nothing at all otherwise |
| Debug | Those, and the channel shown; everything for **Broken pixels**, which is the rendered picture |
| Rendered | Everything the material shows |

A material too large to evaluate whole refines only those channels at its own resolution too, and the rest once the view turns Rendered, showing what it had until they are in. Its other channels keep what was made of them and are brought up to date the moment the view turns Rendered again, so an edit made meanwhile shows at once. A material no view shows is not evaluated at all. Light and reflection probes do not bake while the view is not Rendered or showing **Broken pixels**.
