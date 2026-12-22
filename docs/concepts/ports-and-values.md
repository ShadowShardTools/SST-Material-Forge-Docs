---
title: Ports and values
description: What port and wire colors mean, and the range of values a node carries.
sidebar_position: 1
---

## Port colors {#port-colors}

Port and wire colors show what a signal carries, in three tiers. Images, a value or more a pixel, are **bright**: **gray** for grayscale, **green** for two channels (RG), **yellow** for color (RGB) and **purple** for color with alpha (RGBA), **blue** for 2D signed distance fields (2D SDF), which connect to grayscale both ways, **teal** for integers, **red** for booleans and **rose** for one color — a Color Constant's or a Color input's, the only thing a color setting shown as a port takes. The values a material's inputs hand to the settings a node exposes for them are **pale**: **cream** for text, **light blue** for fonts, **peach** for drawings, **lime** for gradients, **ice blue** for models and **pale pink** for buttons. A whole thing on one wire is **deep**, and connects only to its own kind: **pink** for splines — curves rather than an image — **bronze** for matrices — one 2 × 2, 3 × 3 or 4 × 4 matrix for the whole image — **deep cyan** for structures, several images on one wire (see [Structures](../how-to/subgraphs-and-structures.md#structures)), **magenta** for a whole material and **dark green** for a whole subgraph. The full table, with what connects to what, is in [Port colors](../reference/panels/graph/nodes-and-wires.md#port-colors). Many filters adapt: two grayscale inputs give a grayscale result. The **Conditional** nodes pass one of their inputs through untouched, so they keep its type — two integers give an integer, two booleans a boolean, two SDFs an SDF, and mixed types the widest of them; **If** picks In 1 where its boolean Condition is true and In 2 where it is false (the Condition takes only a boolean), and the comparing If nodes do the same by Value 1 against Value 2; with nothing wired to In 1 and In 2, any of them gives the condition itself, as a boolean. To use one channel of an output alone, wire it into a **Separate 2**, **3** or **4** (Channels), which gives each channel as a port of its own — or into an **Extract**, for one channel by number.

## Values and range {#values-and-range}

A node carries values, not just colors: they may be negative, and they may go far above 1. Anything between about −65504 and 65504 survives while editing, and full-float exports (EXR 32-bit) keep more. Previews and 8-bit formats show the 0–1 range, so a value outside it looks black or white in a thumbnail while remaining exact for the nodes reading it.
