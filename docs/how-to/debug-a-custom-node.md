---
title: Debugging a custom node
description: Finding out why a custom node does not compile, or compiles and draws the wrong thing — reading messages, showing values as images, and the mistakes that leave no message.
sidebar_position: 13
---

A custom node goes wrong in one of two ways: it does not compile, and the compiler says why; or it compiles and draws something you did not mean, and the image is all there is to go on. This page is about both. For the language itself, see [Writing your own nodes](../reference/shader-language.md).

## When it does not compile {#does-not-compile}

1. **Read the first message.** The Code panel lists every problem under the code, each with its line and column; click one to go there (see [Status line and problem list](../reference/panels/code.md#status-and-problems)). A mistake can cause others after it, so fix the first, and the rest often go with it.
2. **Look just before the place marked.** A missing `;` or `)` is noticed at what follows it: `Expected ';' here, not 'return'` marks the `return`, and the `;` belongs at the end of the line before.
3. **Look the message up.** [Errors and warnings](../reference/shader-language/errors.md) gives every message the compiler has, what it means and what to do, with the mistakes met most often worked through.
4. **Read the warnings too.** A node with warnings runs, but each one is usually a mistake: a `float4` kept in a `float3`, two vectors of different lengths added, a line that does nothing.

While the code does not compile, graphs keep running its last version that did, so the 3D View does not go black as you type. Messages are in the [Console](../reference/console.md) too, with a link to the code, and the [check](../reference/commands/check-and-compare.md#check) command lists the custom nodes of a project that do not compile, from the command line.

## Showing a value {#showing-a-value}

A node has no print: what it shows is what it returns. To see a value the code works out on the way, return it. Bring it into the range an image shows first — 0 is black, 1 is white:

| The value | Return | Shows |
| --- | --- | --- |
| 0 to 1 | `v` | As it is |
| −1 to 1 | `v * 0.5 + 0.5` | Gray at 0, lighter above, darker below |
| Any sign | `float3(max(-v, 0), max(v, 0), 0)` | Red where it is below 0, green where it is above |
| Large, such as a distance in pixels | `frac(v)` | Bands, one for each step of 1: they crowd where it changes fast |
| A direction | `normalize(d) * 0.5 + 0.5` | A color for each way it points |
| A whole number, such as a cell's | `hash(i, 0, 0)` | A gray of its own for each value |
| A `bool` | `b ? 1 : 0` | White where it is true |

For a value you look at again and again, keep a setting that picks what the node shows, and leave it at **Result** when you are done:

```hlsl shot=debug-view
[Node("Rings With A View", Category = "Examples")]

[Param("Rings", 1, 32)] int Rings = 8;
[Option("Show", "Result", "Distance", "Bands")] int Show = 0;

[Output("Out")] float4 Main(float2 uv)
{
    float d = length(uv - 0.5) * 2;           // 0 at the center, 1 at the edges' middles
    float bands = frac(d * Rings);
    float ring = smoothstep(0.4, 0.5, bands) - smoothstep(0.5, 0.6, bands);

    switch (Show)
    {
        case 1: return float4(d, d, d, 1);
        case 2: return float4(bands, bands, bands, 1);
        default: return float4(ring, ring, ring, 1);
    }
}
```

![The Rings With A View node's output: thin white rings on black](/img/guide/custom-nodes/debug-view.png)

The **Node View** helps: its **R**, **G**, **B** and **A** buttons show a channel alone, and **Tile 3×3** shows whether the edges meet (see [Node View](../reference/panels/node-view/index.md#footer)).

## Values that are not numbers {#not-a-number}

A square root or a logarithm of a negative number, `0 / 0`, or `normalize` of a vector of length 0 worked out as the node runs, give a value that is not a number. It spreads through everything worked out from it, and shows as black, or as something no setting changes. Find it by painting it a color no image of yours has:

```hlsl body
float v = sqrt(uv.x - 0.5);                 // not a number on the left half
if (isnan(v)) return float4(1, 0, 1, 1);    // magenta where it is not a number
```

Mend it where it starts: `sqrt(max(x, 0))`, `x / max(y, 1e-5)`, a length checked before it divides. The same mistakes with values known before the node runs are refused by the compiler (see [Refused when known before the node runs](../reference/shader-language/functions.md#refused)).

## Mistakes that leave no message {#no-message}

| What you see | Look for |
| --- | --- |
| The image is upside down | `uv`'s y grows down the image, from the top: write `1 - uv.y` for a value that climbs upward (see [Coordinates](../reference/shader-language/how-a-node-runs.md#coordinates)). |
| It changes when the resolution does | A step of a fixed size in `uv`, such as `0.001`, is a different number of pixels at each resolution. Step by `TexelSize`, one pixel. |
| A seam where the image repeats | A position wrapped by hand that does not repeat with the image: hash the wrapped cell, give `noise` a whole-number period that matches its scale, and leave the node's **Sampling** at Repeat (see [Making a texture tile](make-a-texture-tile.md)). |
| Steps or blocks where it should be smooth | Reads with **Filtering** set to Nearest, or `SamplePoint` where `Sample` was meant. |
| Smeared values where they should be exact | The reverse: positions or ids read with `Sample`, which blends between pixels. Read them with `SamplePoint`. |
| Black everywhere | The output's alpha is 0 (return `float4(c, 1)`), an input not wired that reads black (give it `Default = 1`), or a value that is not a number. |
| A division gives 0 | Two whole numbers divided: `1 / 2` is 0. Write `1.0 / 2`, or convert first. |
| A setting does nothing | The code reads a `static const` or a variable where it meant the setting, or the setting's value is overwritten before it is used. |
| Part of the image is unfinished, and the node warns that its loops ran out | A `while` or uncounted `for` ran past the budget of 4096 rounds at some pixels. Give it a bound the compiler can count (see [Limits](../reference/shader-language/limits.md#uncounted-loops)). |

## Narrowing it down {#narrowing-it-down}

- **Return early.** A `return` part way through a function shows what the code has worked out so far; move it down a line at a time until the image goes wrong.
- **Feed it something simple.** Wire a **Gradient** or a flat color into the node's inputs in place of the real images: a known input makes a wrong answer plain.
- **Check one pass at a time.** A pass is read by name, so the output can return one to show it: `return Across.Sample(uv);`.
- **Try it small.** Lower the settings that bound its loops, and the material's resolution, while you work: a node that is slow to draw is slow to debug.

## When the GPU refuses it {#gpu-refuses}

A node whose code passed every check can still be refused when it is built for the GPU: the node says `The node's ‹name› pass could not be built for the GPU (‹reason›)`. That is a fault in the editor's compiler, not in your code. Please report it with the node's code (see [Troubleshooting](../reference/troubleshooting.md)); meanwhile, writing the line the reason points at another way may get round it.
