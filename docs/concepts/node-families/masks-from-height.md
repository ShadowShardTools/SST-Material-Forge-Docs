---
title: Masks from height and normals
description: Curvature, ambient occlusion and direction masks from a height map, and reflectance masks from a normal map.
sidebar_position: 9
---

## Masks from height {#masks-from-height}

Connect a height map to **Curvature** or **Ambient Occlusion** to derive the masks most materials need:

- **Curvature** finds ridges and cavities at a chosen **Radius**. **Combined** is mid-gray on flat areas, lighter on edges and darker in creases; **Convex** and **Concave** give just the edges (for wear) or just the cavities (for dirt).
- **Ambient Occlusion** darkens places the surrounding relief hides from the sky, such as grooves and the foot of raised shapes. **Depth** sets how tall the height map stands; **Quality** trades speed for smoothness. Feed the result to the Ambient Occlusion output, or use it as a dirt mask.
- **Facing Mask**, from the normal map Height to Normal makes, picks out where the surface faces a direction — **Angle** round the image and **Elevation** out of it, so 270° is up the image: snow and dust on the tops of stones, moss on one side — or, in **Steepness** mode, how far it tilts from flat, for the flat tops where dirt settles or the steep sides where it cannot. With **Space** on **Object** it reads a model's object-space normal map instead — Model Bake's Object Normal, or Model Data Extract's — and measures against the model's own **Up**, so Elevation 90 is what faces the sky wherever the texture lies on the model.

## Reflectance masks {#reflectance-masks}

**Fresnel** turns a normal map into how much the surface reflects at each pixel, viewed straight on: low where it faces you, rising towards 1 where it turns away. **Power** sharpens that falloff, and **IOR** sets the strength face-on — glass, 1.52, gives the familiar 0.04. The **IOR** node holds the indices of common materials — air 1.0, water 1.333, glass 1.52, diamond 2.417 and the rest — and can be wired into Fresnel's IOR input, where it replaces the setting; for any other value, use a Constant. Use the result as a mask for edge highlights, wet rims, or to drive roughness and metallic.
