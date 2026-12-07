---
title: Coordinates and sampling
sidebar_position: 14
description: Bending texture coordinates with UV and UV Transform, what happens past the edge of an image, and filtering across a model's UV seams On model.
---

Every node generates over the texture's own coordinates, so there is nothing to wire for the ordinary case. When you do want to bend them, the **UV** node gives them to you as a signal — U in red, V in green, with V up — and a **UV Transform** reads its input at whatever coordinates reach its UV port. Between the two, Math and the warps shape the coordinates: add a Vector 2 to slide the image, multiply to tile it, feed a noise in to wobble it. Leave UV unconnected and the transform simply scales, rotates and offsets as before. **Scale X** and **Scale Y** are the image's size — 2 is twice as big, as Scale is everywhere in the app — and are separate, so a square texture can be stretched into a brick, a plank or a tile without a second node; both work along the image's own axes rather than the output's, so a turned stretch stays a stretch instead of shearing. **Rotation** turns it clockwise, as every rotation does. To repeat an image a whole number of times, use **Tile It**.

A material's maps are images in one layout — the set of texture coordinates its Output's **UV Set** names — so inside a graph "the coordinates" are that layout's. To follow *another* of a model's sets, give the **UV** node a **Model**: it then gives the coordinates of the model's **UV Set** at each place of the image, the image being laid out by its **Layout Set** — set that to the Output's UV Set. So with maps unwrapped on UV 2, a UV node set to UV 1 and Layout Set UV 2, read through a UV Transform, lays a brick pattern along the model's tiling set inside its unwrapped maps. Where the model covers nothing the node gives the texture's own coordinates, as it does with no model, or with both settings on the same set; a set the model has not got is its first. The model can be wired from a Model input, so the material follows whichever model is chosen in its Settings. The other nodes that work on coordinates need no setting of their own: they read whatever reaches their UV port.

**Pixel Exact** — on both UV Transform and Normal UV Transform — constrains the transform to one that only rearranges texels: the rotation goes to the nearest quarter turn, each scale to a whole ratio, and the offset to a whole number of texels, and the result is read without blending. Use it when the thing being moved has to stay as crisp as it arrived, such as a mask or a pixel-art tile. It is worth more on a normal map than it looks: the rotation is a quarter turn by then, so the stored vectors are swapped and negated rather than averaged, and every direction that comes out is one that went in.

Every node that reads a texture carries two settings of its own, under **Sampling**:

| Setting | Choices | What it decides |
| --- | --- | --- |
| Sampling | Repeat, Black, White, Transparent | What is there past the edge of the image. Repeat wraps around, which is what keeps a tileable texture tileable through a filter; the other three say the image has an edge and outside it is that color. |
| Filtering | Nearest, Linear | What happens between texels. Linear blends the four around the point; Nearest picks the one the point falls in, which keeps a mask or a pixel-art source hard-edged where a blend would soften it. |

Reach for a border whenever a node is going to leave part of its frame empty — a UV Transform scaling an image down into the middle, a rotation that corners the frame, a crop that keeps its rectangle in place. Transparent is usually the one you want, since it leaves the alpha empty for whatever composites it next.

Both default to what the node did before they existed — Repeat and Linear — so nothing changes until you change it.

## Working over a model's surface

A material's maps are laid out on a model in islands, and a filter that reads the texels around each one — a blur, a normal from a height — sees an island's edge as the edge of the image: past it lies the gutter, not the part of the model that goes on across the seam. So a blur darkens along every seam, and a normal map shows a line there. Working **On model**, those filters read across the seams instead, on the model's surface, as if it had none.

Tell the material which model it is laid out on first. Click the material in the Explorer, and in its Properties, under **Layout**:

- **Model** — the model the material is laid out on. Drop one from the Explorer on the field, or press its round button to pick one; clear it to lay the material out on none.
- **UV set**, shown once a model is chosen — which of the model's sets of texture coordinates the material is laid out in. Set it to the Output's UV Set.
- **Surface** — what the nodes inside run in: **Plain**, the image as one flat square, as every node has always worked, or **On model**, over the model's surface. A subgraph has the same section, and one used in a material takes the material's layout.

A node that can work On model has a **Surface** setting of its own under **Sampling**: **Inherit** (the default) follows the material, or inside a subgraph the Subgraph node using it; **Plain** and **On model** set it for that node alone, so one blur can run over the model while another stays flat. A Subgraph node has the setting too, and passes it down to the nodes inside it.

Working On model, a node reads across the seams of the layout — an island's edge meets the island it meets on the model, turned as the two are laid out — and across the edges of UDIM tiles the UVs reach. The gutter just around each island goes on with what lies across the seam, so a map filtered or mip-mapped on the model shows no line at an island's edge; further out, gutters are filtered as before. These nodes offer it:

- **Blur**, with its Box, Gaussian, Kawase, Bilateral and Anisotropic filters. Over the surface, Box and Kawase are a Gaussian of the same spread, and Bilateral reaches no further than a sixty-fourth of the image, so a wider one is cut short there. Slope, Flow, Radial, Median and Map Driven run Plain whatever the setting, and need no layout.
- **Height to Normal**: no line along a seam where the height goes on across it.
- **Edge Detect**: a seam is no edge, only a change in the image is.
- **Warp**: content is pushed across a seam, the direction turning with the island across.
- **Padding** (in **Surface**): fills the gutter — the texels no island covers — outward from the islands' edges, each texel with the value of the nearest texel inside an island, out to **Width** texels from the edge, or all of it with **Reach** set to **Whole gutter**. Along a seam, within a sixty-fourth of the image, the gutter takes what lies across the seam on the model instead, so the padding there goes on as the surface does; further out, and past an open edge of the model, it is the nearest island texel's. Each padded texel is one texel's value as it is, never a blend, so an ID map or a mask keeps its values, and island texels are never changed. Wire a **Mask** and its lit parts are what is padded around instead, in any mode and with no layout — a texture's edges, a cut-out's — and nothing is read across seams. With neither a layout On model nor a Mask, the image passes through unchanged.

A material On model pads its maps as they leave it, by its **Output**'s **Padding**: every map wired to the Output — its channels and its own outputs, but not one set to a single value — has its gutter filled as the Padding node fills it, so the 3D View, the maps kept with the project and an export all have the same padded maps, and mip maps on the model never pull in the background. **Padding width** is in texels of a map 2048 across, and scaled to the map's size — 16, the default, is 4 texels in a preview at 512 and 32 in an export at 4096 — so a preview and an export pad the same share of the layout. **Whole gutter** fills every texel of it; **Off** leaves the maps as the graph makes them. The maps that hold a direction — **Normal**, **Tangent**, **Anisotropy Rotation** and their coat forms — are padded from the island's own edge, never across a seam: the island across may be turned or mirrored in the layout, and a direction copied from it would point the wrong way. A material running Plain is never padded: it has no islands to pad around. While the model's surface is being prepared, the maps show unpadded for a moment.

Nodes that make an image rather than filter one — noises, patterns, gradients, shapes, distance fields and splines — always work in UV space, so they have no Surface setting and run the same in a material On model. To make a pattern run on without a break across a seam, filter it On model afterwards.

A node On model in a material with no layout model has nothing to run over: it says **Needs a layout: set the material’s Layout model.**, and runs Plain until one is set. Just after a model is chosen, or the resolution changed, a node shows its Plain result for a moment while the model's surface is prepared, then updates. A node On model is made whole when an export is cut into tiles, so it needs the GPU memory for its full size — and so does an Output that pads, with everything it reads.
