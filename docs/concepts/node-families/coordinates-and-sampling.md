---
title: Working in coordinates
description: Bending texture coordinates with UV and UV Transform, and what happens past the edge of an image.
sidebar_position: 5
---

Every node generates over the texture's own coordinates, so there is nothing to wire for the ordinary case. When you do want to bend them, the **UV** node gives them to you as a signal — U in red, V in green, with V up — and a **UV Transform** reads its input at whatever coordinates reach its UV port. Between the two, Math and the warps shape the coordinates: add a Vector 2 to slide the image, multiply to tile it, feed a noise in to wobble it. Leave UV unconnected and the transform simply scales, rotates and offsets as before. **Scale X** and **Scale Y** are the image's size — 2 is twice as big, as Scale is everywhere in the app — and are separate, so a square texture can be stretched into a brick, a plank or a tile without a second node; both work along the image's own axes rather than the output's, so a turned stretch stays a stretch instead of shearing. **Rotation** turns it clockwise, as every rotation does. To repeat an image a whole number of times, use **Tile It**.

A material's maps are images in one layout — the set of texture coordinates its Output's **UV Set** names — so inside a graph "the coordinates" are that layout's. To follow *another* of a model's sets, give the **UV** node a **Model**: it then gives the coordinates of the model's **UV Set** at each place of the image, the image being laid out by its **Layout Set** — set that to the Output's UV Set. So with maps unwrapped on UV 2, a UV node set to UV 1 and Layout Set UV 2, read through a UV Transform, lays a brick pattern along the model's tiling set inside its unwrapped maps. Where the model covers nothing the node gives the texture's own coordinates, as it does with no model, or with both settings on the same set; a set the model has not got is its first. The model can be wired from a Model input, so the material follows whichever model is chosen in its Settings. The other nodes that work on coordinates need no setting of their own: they read whatever reaches their UV port.

More of a model's own data comes the same way from **Model Data Extract**, also under Inputs: give it a **Model** and the **UV Set** its material is laid out by, and its outputs are images in that layout — **UV Islands** a color for each island, **Wireframe** its triangles as white lines **Line Width** texels wide, **Vertex Color** the colors painted on its vertices (white where it has none), **Coverage** white where the layout has the model, **Material Slot ID** and **Mesh ID** a color for each slot and mesh (with **ID Colors** and **Seed** choosing the colors), **Position** each axis within the model's bounds as 0 to 1, **Object Normal** which way it faces, and **UV Coordinates** the coordinates of its **Coordinates Set**. Nothing is baked: each is drawn from the model as it is, again whenever the model or its import settings change, and only the outputs that are wired are drawn. Where the layout has none of the model, the outputs are black (Vertex Color white).

**Pixel Exact** — on both UV Transform and Normal UV Transform — constrains the transform to one that only rearranges texels: the rotation goes to the nearest quarter turn, each scale to a whole ratio, and the offset to a whole number of texels, and the result is read without blending. Use it when the thing being moved has to stay as crisp as it arrived, such as a mask or a pixel-art tile. It is worth more on a normal map than it looks: the rotation is a quarter turn by then, so the stored vectors are swapped and negated rather than averaged, and every direction that comes out is one that went in.

Every node that reads a texture carries two settings of its own, under **Sampling**:

| Setting | Choices | What it decides |
| --- | --- | --- |
| Sampling | Repeat, Black, White, Transparent | What is there past the edge of the image. Repeat wraps around, which is what keeps a tileable texture tileable through a filter; the other three say the image has an edge and outside it is that color. |
| Filtering | Nearest, Linear | What happens between texels. Linear blends the four around the point; Nearest picks the one the point falls in, which keeps a mask or a pixel-art source hard-edged where a blend would soften it. |

Reach for a border whenever a node is going to leave part of its frame empty — a UV Transform scaling an image down into the middle, a rotation that corners the frame, a crop that keeps its rectangle in place. Transparent is usually the one you want, since it leaves the alpha empty for whatever composites it next.

Both default to what the node did before they existed — Repeat and Linear — so nothing changes until you change it.
