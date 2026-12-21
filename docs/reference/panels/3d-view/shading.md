---
title: Shading
description: The 3D View's five shading modes — Wireframe, Solid wireframe, Solid, Rendered and Debug — every debug channel and how to read it, and what each mode costs.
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
| **Debug** | One channel of the materials, unlit, its values as they are, chosen in the **Debug channel** list beside the buttons | Check a value: is the roughness what you meant, does the normal map point the right way, are the UVs stretched |

![Wireframe: every edge of the scene, seen through, over a plain grey](/img/guide/3d-view/shading-wireframe.png)

![Solid wireframe: plain grey surfaces with their edges drawn over them](/img/guide/3d-view/shading-solid-wireframe.png)

![Solid: plain grey surfaces lit from the view, the shape alone](/img/guide/3d-view/shading-solid.png)

![Rendered: the material lit by the scene through the camera's render profile](/img/guide/3d-view/shading-rendered.png)

Every mode but Rendered is drawn by Raster, whatever the camera's renderer, with no exposure, tone mapping, screen effects, shadows or fog, in front of a plain grey instead of the camera's background: a debug channel shows its values as they are, a roughness of 0.7 as a grey of 0.7 on screen. Displacement and cut-outs show in every mode, and wireframe edges follow displaced surfaces. A ray traced camera traces again once the view is Rendered.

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
| **Map size** | Each part colored by the size its maps need for the picture — one texel a pixel, by how near it is and how its UVs spread the material — as a share of its material's own size: its own size green, half yellow, a quarter orange, an eighth red, a 16th magenta, a 32nd blue, a 64th or less cyan | Changes as you move, a few times a second; parts out of view need nothing. Repeated (tiled) materials and far surfaces need less. With [Stream 3D View maps](../../settings/3d-view.md#stream-3d-view-maps) on, the maps are held at about these sizes |

### OpenPBR {#openpbr}

Black on materials without them.

| Channel | What it shows |
| --- | --- |
| **Coat** | The coat's weight |
| **Coat roughness** | The coat's roughness |
| **Coat tangent** | The way the coat's anisotropic gloss runs — its Coat Tangent, Coat Anisotropy Rotation and Tangent source — in world space; black where Coat Anisotropy is not wired |
| **Fuzz** | The fuzz's color, by its weight |
| **Transmission** | How much light passes through |

## What each mode costs {#cost}

Rendered is the costly one: lights and their shadows, the render profile's realtime lighting and effects, and for a ray traced camera, tracing. The other modes skip all of that, so on a heavy scene Solid or Wireframe keeps the view moving smoothly while you arrange models.

They also ask less of the materials. A material whose graph no panel shows — seen only on models in the 3D View — is evaluated only for what the view draws of it while it is not Rendered:

| Mode | What of such a material is evaluated |
| --- | --- |
| Wireframe, Solid wireframe, Solid | Its Height where a model wearing it is displaced, its Opacity where it is a cut-out or Transparent; nothing at all otherwise |
| Debug | Those, and the channel shown |
| Rendered | Everything the material shows |

A material too large to evaluate whole refines only those channels at its own resolution too, and the rest once the view turns Rendered, showing what it had until they are in. Its other channels keep what was made of them and are brought up to date the moment the view turns Rendered again, so an edit made meanwhile shows at once. A material no view shows is not evaluated at all. Light and reflection probes do not bake while the view is not Rendered.
