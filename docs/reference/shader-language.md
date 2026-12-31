---
title: Writing your own nodes
description: Custom nodes written in code — making, importing and sharing them, what a node's code declares, and where each part of the language is explained.
sidebar_position: 4
---

When no node does what you need, write one. A custom node is a short piece of code in a language close to HLSL: it says what the node takes, what controls it shows and how each pixel of its output is worked out. It runs on the GPU like every other node, and its file is plain text with the extension `.sstmfmcn`.

```hlsl shot=hub-ripple feed="Source=bricks"
[Node("Ripple", Category = "Distort", Description = "Rings spreading from a point.")]

[Input("In")] Texture2D<float4> Source;
[Param("Frequency", 1, 64)] float Frequency = 24;
[Param("Strength", 0, 0.05)] float Strength = 0.01;

[Output("Out")] float4 Main(float2 uv) {
    float2 away = uv - 0.5;
    float push = sin(length(away) * Frequency * 6.2831853) * Strength;
    return Source.Sample(uv + normalize(away + 1e-5) * push);
}
```

![The Ripple node's output: a brick wall pushed into rings spreading from the center](/img/guide/custom-nodes/hub-ripple.png)

## Making a node {#making-a-node}

1. Right-click **Custom Nodes** in the Explorer and choose **New** › **Custom node**: a small working node — one input, two controls, one output. Right-click it and choose **Edit source** to open its code in a **Code** panel beside the graph (see [Code](panels/code.md)). **Window → Code** opens a Code panel that shows whichever node is selected in the Explorer.
2. Edit the code. Each pause in typing compiles it again, and every graph using the node updates. The line under the code says how it went: **Compiled**, with the number of passes and outputs, or the errors, each with its line and column — click one to go there. Problems are also underlined in the code, with a marker beside the line.
3. Use the node like any other: pick it in the node menu under **Custom**, or drag it from the Explorer onto the canvas. Its inputs, outputs and controls are the ones the code declares, and change when the code does.

While the code does not compile, its nodes keep running the last version that did, so a graph does not go black in the middle of a word. A node whose code has never compiled shows its first error instead of an image.

- **Import files…** (right-click **Custom Nodes**, or the package) adds `.sstmfmcn` files to the package; **Export node…** (right-click the node) writes one. A file that does not compile is imported all the same, to be fixed in the editor.
- **Save to Asset Library** keeps a node in your asset library (see [The asset library](../how-to/asset-library.md)). Its nodes, in whatever folder, are offered in every project under **Custom** in the node menu (a search there says **Custom › My Library**); using one copies it into the project, so a project always carries the nodes it uses and opens the same on another computer.
- A node's code is saved with the project. The Code panel keeps its own undo while you type; deleting a node's code from the Explorer leaves the nodes using it in place, saying their code is gone, until you undo.

## Learning the language {#learning-the-language}

| To | Read |
| --- | --- |
| Write a first node, step by step, with no programming needed | [Your first custom node](../tutorials/your-first-custom-node.md) |
| Meet the whole language in short, working steps | [A tour of the language](shader-language/tour.md) |
| Understand what a node is to the GPU: pixels, coordinates, resolution, precision, edges | [How a node runs](shader-language/how-a-node-runs.md) |
| Look up a rule of the grammar | [Syntax](shader-language/syntax.md) |
| Look up a type, a conversion or a port | [Types](shader-language/types.md) |
| Look up a built-in function or an image read | [Built-in functions](shader-language/functions.md) |
| Understand a message from the compiler | [Errors and warnings](shader-language/errors.md) |
| Keep loops inside what a node may do, and make a node fast | [Limits and performance](shader-language/limits.md) |
| Start from a complete node that already works | [Cookbook](shader-language/examples.md) |
| Bring shader code you already know | [Coming from HLSL](shader-language/coming-from-hlsl.md) |
| Write an effect for the 3D View's picture instead of a node | [Writing your own render effects](shader-language/render-effects.md) |
| Draw a material by code of your own: its maps, its light, outlines, holes, movement | [Writing your own material shaders](shader-language/material-shaders.md) |
| Say what a material is made of, gloss, metal, coat, and leave its light to the view | [Saying what a surface is made of](shader-language/layers.md) |
| Find a node's mistake when it draws the wrong thing | [Debug a custom node](../how-to/debug-a-custom-node.md) |
| Use one function in many nodes, effects and shaders | [Sharing code](shader-language/sharing-code.md) |
| See everything on one page | [Quick reference](shader-language/quick-reference.md) |

## Declaring a node {#declaring-a-node}

Everything outside a function declares the node. A declaration is marked with an attribute in square brackets, and the name after the type is how the code refers to it.

```hlsl part
[Node("Ripple", Category = "Distort", Description = "Rings spreading from a point.")]

[Input("In")] Texture2D<float4> Source;
[Input("Mask", Default = 1)] Texture2D<float> Mask;
[Param("Frequency", 1, 64)] float Frequency = 12;
[Param("Center")] float2 Center = float2(0.5, 0.5);
[Color("Tint")] float3 Tint = float3(1, 0.9, 0.8);
[Toggle("Invert")] bool Invert = false;
[Option("Mode", "Add", "Multiply")] int Mode = 0;

static const float TAU = 6.2831853;
```

| Attribute | On | Gives the node |
| --- | --- | --- |
| `[Node("Name", Category = "…", Description = "…")]` | nothing — it stands alone, usually first | Its name in the menu and on the node, the heading it is listed under inside **Custom**, and the text shown when you point at it. All optional: without a name the node is called whatever its entry in the Explorer is. |
| `[Input("Label", Default = …)]` | `Texture2D<float>`, `<float2>`, `<float3>` or `<float4>` | An input port: grayscale, two-channel, RGB or RGBA. `Default` is what it reads with nothing connected — a number, or `float4(…)`. |
| `[Param("Label", min, max, Step = …, Group = …)]` | `float`, `int`, `uint`, or `float2`–`float4` | A slider over that range, or a slider per component for a vector. The value after `=` is the default. |
| `[Color("Label")]` | `float3` or `float4` | A color picker; a `float4` adds an alpha slider. |
| `[Toggle("Label")]` | `bool` | A checkbox. |
| `[Option("Label", "First", "Second", …)]` | `int` | A dropdown; the code reads the chosen one's position, from 0. |
| `[Output("Label")]` | a function taking `float2 uv` | An output port, drawn by that function: see [Passes](#passes), below. |
| `[Pass]`, `[Pass(Repeat = …, From = …)]` | a function taking `float2 uv` | A step drawn for later functions to read: see [Passes](#passes). |
| `[Input("Label")]`, `[Output("Label")]` | a structure: a `struct` whose fields are all `Texture2D` | A Structure input or output: see [Passes](#passes). |
| `[Output(Name.Field)]` | a function taking `float2 uv` | Draws one field of a structure the node outputs. |
| `[Field("Name")]` | a field of a structure | The name the field is shown by, and matched by. |

Inputs, parameters and `static const` values are read-only. Any other global is an error: what it would hold is not clear on a GPU, where every pixel runs at once. A node that reads an input or a pass also gets the **Sampling** and **Filtering** settings every image node has, deciding what lies past the edge of an image and whether it is read smoothly. Every attribute, with its arguments and defaults, is in [Syntax](shader-language/syntax.md#declarations).

## Passes {#passes}

A function marked `[Output]` or `[Pass]` is drawn once for every pixel. It is handed `uv`, the pixel's position from 0 to 1 across the image, and returns its value there: a `float`, `float2`, `float3` or `float4`, which is also the kind of port an output gets.

- **Outputs** are the node's results. A node has at least one; with several, only those something reads are drawn — except the first, which is always drawn.
- **Passes** are steps between. A pass is read like an input, by its function's name: `Blurred.Sample(uv)`. A pass or output can read the inputs and the passes written **above** it, never one below.
- **Repeating passes**: `[Pass(Repeat = 8)]` draws a pass eight times, each round reading the one before by its own name; `Repeat` can also name an `int` parameter, so the count is a slider. The first round reads `From` — another pass — or black without it. `Iteration` is the round being drawn, from 0. A pass repeats at most 256 times.

```hlsl shot=hub-grown
[Node("Grown Seeds", Category = "Patterns")]

[Param("Rounds", 1, 32)] int Rounds = 12;

[Pass] float Seeds(float2 uv) { return hash(int(uv.x * 64), int(uv.y * 64), 7) > 0.98 ? 1 : 0; }

[Pass(Repeat = Rounds, From = Seeds)] float Grown(float2 uv) {
    float best = Grown.Sample(uv);
    for (int i = 0; i < 4; i++) {
        float2 step = float2(i == 0 ? 1 : i == 1 ? -1 : 0, i == 2 ? 1 : i == 3 ? -1 : 0);
        best = max(best, Grown.Sample(uv + step * TexelSize) * 0.97);
    }
    return best;
}

[Output("Out")] float Main(float2 uv) { return Grown.Sample(uv); }
```

![Grown Seeds: scattered white points, each grown into a soft diamond that fades as it spreads](/img/guide/custom-nodes/hub-grown.png)

A `struct` whose fields are all `Texture2D` is a structure: several images on one wire (see [Structures](../how-to/subgraphs-and-structures.md#structures)). A global of it marked `[Input("Label")]` takes a structure, and each field is read as an input is, by name: `Maps.Height.Sample(uv)`. One marked `[Output("Label")]` gives a structure, and each of its fields is drawn by a function marked `[Output(Wear.Edges)]` — returning what the field holds, a `float` for a `Texture2D<float>` — once and only once. A field's id is its name in the code; `[Field("Ambient Occlusion")]` gives it a name to be shown by. A structure wired in is matched to the fields declared as a subgraph's is — by id, else by name, letter case aside — and a field with no match reads black. A structure is never kept in a variable or handed to a function: hand a function one field, as a `Texture2D`. What a function writes into a structure the node gives is read by that function's name, as a pass is.

```hlsl
[Node("Wear Masks", Category = "Surface")]

struct Baked
{
    Texture2D<float> Height;
    [Field("Ambient Occlusion")] Texture2D<float> Occlusion;
    Texture2D<float> Curvature;
};

struct Masks
{
    Texture2D<float> Cavity;
    Texture2D<float> Edges;
};

[Input("Maps")] Baked Maps;
[Output("Masks")] Masks Wear;
[Param("Contrast", 1, 8)] float Contrast = 2;

[Output(Wear.Cavity)] float Cavity(float2 uv) {
    return saturate(pow(1 - Maps.Occlusion.Sample(uv), Contrast) + (0.5 - Maps.Height.Sample(uv)));
}

[Output(Wear.Edges)] float Edges(float2 uv) {
    return saturate((Maps.Curvature.Sample(uv) - 0.5) * 2 * Contrast);
}
```

Wired from a **Model Bake** node baking height, ambient occlusion and curvature, the node finds each map by its name; the Masks it gives go on through a **Structure Split**.

## The language {#the-language}

The language is HLSL's, as far as a node needs it, with what a node cannot use left out. In short:

- **Types**: `bool`, `int`, `uint`, `float` and their vectors (`float2`, `int3`, …), matrices `float2x2` to `float4x4`, arrays of a fixed size, `struct`s, and structures — `struct`s of `Texture2D` fields, for a node's inputs and outputs. `half` and `double` are read as `float`. See [Types](shader-language/types.md).
- **Statements**: `if`/`else`, `for`, `while`, `do … while`, `switch` (each case ends with `break` or `return`), `break`, `continue`, `return`, and the usual operators, including `?:`, swizzles such as `c.rgb` or `p.yx`, and writing to them: `c.rg = …`. See [Syntax](shader-language/syntax.md).
- **Loops** share a budget of 4096 rounds a pixel, so a mistake cannot hang the GPU; the compiler refuses a node whose loops it can count past that, or whose loops could do more than 32768 image reads' worth of work a pixel. See [Limits and performance](shader-language/limits.md).
- **Functions** of your own can take any type but a structure, overloads and `out` parameters included, and can read the node's inputs and parameters. They cannot call themselves: the GPU has no recursion.
- **Conversions** follow HLSL: a number spreads over a vector (`float3 c = 0.5;`), an `int` becomes a `float` where one is needed, and a longer vector given where a shorter is wanted keeps its first components — which is allowed, and warned about.
- **Matrices** multiply as in HLSL: `mul(M, v)` treats `v` as a column, `mul(v, M)` as a row, and `float2x2(a, b, c, d)` fills rows first.
- **Reading images**: `T.Sample(uv)` reads smoothly between pixels, `T.SamplePoint(uv)` reads the nearest pixel, and `T.Load(int2(x, y))` reads one pixel by its number. Positions past the edge follow the node's **Sampling** setting. See [Reading images](shader-language/functions.md#reading-images).
- **Built-in values**: `Resolution` (the image's longer side in pixels), `TexelSize` (one pixel of it, as a distance in `uv`), `ImageSize` and `TexelStep` (the same along each side, for an image that is not square) and `Iteration` (the round of a repeating pass).
- **Built-in functions**: HLSL's — `abs`, `sin`, `pow`, `lerp`, `smoothstep`, `dot`, `normalize`, `mul` and the rest — and a few of the editor's own: `luminance`, `srgbToLinear`, `linearToSrgb`, `rgbToHsv`, `hsvToRgb`, `rgbToHsl`, `hslToRgb`, `hash` and `noise`. See [Built-in functions](shader-language/functions.md).
- **Keywords** and `#if`: features that can be switched off whole, with their settings and passes. See [Keywords](shader-language/keywords.md).
- **`#include`** and `#define`: code kept in one place and used by many sources. See [Sharing code](shader-language/sharing-code.md).

Left out, because a node cannot use them: `ddx`, `ddy` and `fwidth` (sample one pixel away instead), `discard` and `clip` (every pixel is written), and the older `tex2D`. Each says so, and what to do instead, where it is written; [Coming from HLSL](shader-language/coming-from-hlsl.md) lists every difference.
