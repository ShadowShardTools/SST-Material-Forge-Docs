---
title: Writing your own nodes
sidebar_position: 8
description: Custom nodes written in code — making, importing and sharing them, how one declares its inputs, controls and passes, and the language they are written in.
---

When no node does what you need, write one. A custom node is a short piece of code in a language close to HLSL: it says what the node takes, what controls it shows and how each pixel of its output is worked out. It runs on the GPU like every other node, and its file is plain text with the extension `.sstmfsl`.

1. Right-click **Custom Nodes** in the Explorer and choose **Create node**: a small working node — one input, two controls, one output. Double-click it, or right-click it and choose **Edit source**, to open its code in a **Code** panel beside the graph. **Window → Code** opens a Code panel that shows whichever node is selected in the Explorer.
2. Edit the code. Each pause in typing compiles it again, and every graph using the node updates. The line under the code says how it went: **Compiled**, with the number of passes and outputs, or the errors, each with its line and column — click one to go there. Problems are also underlined in the code, with a marker beside the line.
3. Use the node like any other: pick it in the node menu under **Custom**, or drag it from the Explorer onto the canvas. Its inputs, outputs and controls are the ones the code declares, and change when the code does.

While the code does not compile, its nodes keep running the last version that did, so a graph does not go black in the middle of a word. A node whose code has never compiled shows its first error instead of an image.

- **Import nodes…** (right-click **Custom Nodes**) adds `.sstmfsl` files to the package; **Export node…** (right-click the node) writes one. A file that does not compile is imported all the same, to be fixed in the editor.
- **Save to Asset Library** keeps a node in your [asset library](./asset-library.md). Its nodes, in whatever folder, are offered in every project under **Custom › My Library**, and those SST Material Forge comes with under **Custom › Built-in**; using one copies it into the project, so a project always carries the nodes it uses and opens the same on another computer.
- A node's code is saved with the project. The Code panel keeps its own undo while you type; deleting a node's code from the Explorer leaves the nodes using it in place, saying their code is gone, until you undo.

## Declaring a node

Everything outside a function declares the node. A declaration is marked with an attribute in square brackets, and the name after the type is how the code refers to it.

```hlsl
[Node("Ripple", Category = "Distort", Description = "Rings spreading from a point.")]

[Input("In")] Texture2D<float4> Source;
[Input("Mask", Default = 1)] Texture2D<float> Mask;
[Param("Frequency", 1, 64)] float Frequency = 12;
[Param("Centre")] float2 Centre = float2(0.5, 0.5);
[Color("Tint")] float3 Tint = float3(1, 0.9, 0.8);
[Toggle("Invert")] bool Invert = false;
[Option("Mode", "Add", "Multiply")] int Mode = 0;

static const float TAU = 6.2831853;

[Output("Out")] float4 Main(float2 uv) {
    float d = distance(uv, Centre);
    float push = sin(d * Frequency * TAU) * 0.01 * Mask.Sample(uv);
    float4 c = Source.Sample(uv + normalize(uv - Centre + 1e-5) * push);
    c.rgb = Mode == 0 ? c.rgb + Tint * 0.1 : c.rgb * Tint;
    if (Invert) c.rgb = 1 - c.rgb;
    return c;
}
```

| Attribute | On | Gives the node |
| --- | --- | --- |
| `[Node("Name", Category = "…", Description = "…")]` | nothing — it stands alone, usually first | Its name in the menu and on the node, the heading it is listed under inside **Custom**, and the text shown when you point at it. All optional: without a name the node is called whatever its entry in the Explorer is. |
| `[Input("Label", Default = …)]` | `Texture2D<float>`, `<float2>`, `<float3>` or `<float4>` | An input port: grayscale, two-channel, RGB or RGBA. `Default` is what it reads with nothing connected — a number, or `float4(…)`. |
| `[Param("Label", min, max, Step = …, Group = …)]` | `float`, `int`, `uint`, or `float2`–`float4` | A slider over that range, or a slider per component for a vector. The value after `=` is the default. |
| `[Color("Label")]` | `float3` or `float4` | A color picker; a `float4` adds an alpha slider. |
| `[Toggle("Label")]` | `bool` | A checkbox. |
| `[Option("Label", "First", "Second", …)]` | `int` | A dropdown; the code reads the chosen one's position, from 0. |
| `[Output("Label")]` | a function taking `float2 uv` | An output port, drawn by that function: see Passes, below. |
| `[Pass]`, `[Pass(Repeat = …, From = …)]` | a function taking `float2 uv` | A step drawn for later functions to read: see Passes, below. |
| `[Input("Label")]`, `[Output("Label")]` | a structure: a `struct` whose fields are all `Texture2D` | A Structure input or output: see Passes, below. |
| `[Output(Name.Field)]` | a function taking `float2 uv` | Draws one field of a structure the node outputs. |
| `[Field("Name")]` | a field of a structure | The name the field is shown by, and matched by. |

Inputs, parameters and `static const` values are read-only. Any other global is an error: what it would hold is not clear on a GPU, where every pixel runs at once. A node that reads an input or a pass also gets the **Sampling** and **Filtering** settings every image node has, deciding what lies past the edge of an image and whether it is read smoothly.

## Passes

A function marked `[Output]` or `[Pass]` is drawn once for every pixel. It is handed `uv`, the pixel's position from 0 to 1 across the image, and returns its value there: a `float`, `float2`, `float3` or `float4`, which is also the kind of port an output gets.

- **Outputs** are the node's results. A node has at least one; with several, only those something reads are drawn — except the first, which is always drawn.
- **Passes** are steps between. A pass is read like an input, by its function's name: `Blurred.Sample(uv)`. A pass or output can read the inputs and the passes written **above** it, never one below.
- **Repeating passes**: `[Pass(Repeat = 8)]` draws a pass eight times, each round reading the one before by its own name; `Repeat` can also name an `int` parameter, so the count is a slider. The first round reads `From` — another pass — or black without it. `Iteration` is the round being drawn, from 0. A pass repeats at most 256 times.

```hlsl
[Param("Rounds", 1, 32)] int Rounds = 8;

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

A `struct` whose fields are all `Texture2D` is a structure: several images on one wire (see *Structures*). A global of it marked `[Input("Label")]` takes a structure, and each field is read as an input is, by name: `Maps.Height.Sample(uv)`. One marked `[Output("Label")]` gives a structure, and each of its fields is drawn by a function marked `[Output(Wear.Edges)]` — returning what the field holds, a `float` for a `Texture2D<float>` — once and only once. A field's id is its name in the code; `[Field("Ambient Occlusion")]` gives it a name to be shown by. A structure wired in is matched to the fields declared as a subgraph's is — by id, else by name, letter case aside — and a field with no match reads black. A structure is never kept in a variable or handed to a function: hand a function one field, as a `Texture2D`. What a function writes into a structure the node gives is read by that function's name, as a pass is.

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

## The language

The language is HLSL's, as far as a node needs it, with what a node cannot use left out.

- **Types**: `bool`, `int`, `uint`, `float` and their vectors (`float2`, `int3`, …), matrices `float2x2` to `float4x4`, arrays of a fixed size, `struct`s, and structures — `struct`s of `Texture2D` fields, for a node's inputs and outputs (see Passes). `half` and `double` are read as `float`.
- **Statements**: `if`/`else`, `for`, `while`, `do … while`, `switch` (each case ends with `break` or `return`), `break`, `continue`, `return`, and the usual operators, including `?:`, swizzles such as `c.rgb` or `p.yx`, and writing to them: `c.rg = …`. A pixel's loops share one budget of 4096 rounds, so a mistake cannot hang the GPU: every round of every loop counts against it, nested loops and the loops of the functions a pass calls included, so ten rounds of a loop that runs 20 rounds inside are 210. Where the bounds are known before the node runs — numbers written out, `static const` values, and the range of the setting a loop runs to — a node whose loops would take more is refused, with the error on the loop that goes over. A setting is held to its range whatever sets it, an input wired to it included, so the count stays true. Where the bounds are not known, such as a `while`, a loop that ends on what an image holds or one whose body changes its own counter, the loops stop when the budget is spent, and while you edit the node is marked with a warning saying so, on the node and in its Properties. What a round does counts too: an image read as much as 32 operators, a call to an intrinsic as 2, and a node whose loops could do more than 32768 image reads' worth a pixel is refused — about 7 reads a round for a loop whose bound is not known, as it may run all 4096 rounds. A pass with loops is drawn a band at a time, cut by that count, and finer still past 4096 × 4096, where reads far apart are many times slower: measured on a laptop GPU, no band of a node at that limit held the GPU for more than about a quarter of a second, even with every pixel reading somewhere else in the image, well inside the two seconds after which the driver resets. The price is time: a pass whose every pixel does that much takes seconds at 2048 × 2048, and from a quarter of an hour to hours in an 8192 × 8192 bake. In a bake the loops stop at the budget just the same, but nothing says so: a bake shows no node's warnings.
- **Functions** of your own can take and return any type but a structure, overloads included, and can read the node's inputs and parameters. They cannot call themselves: the GPU has no recursion.
- **Conversions** follow HLSL: a number spreads over a vector (`float3 c = 0.5;`), an `int` becomes a `float` where one is needed, and a longer vector given where a shorter is wanted keeps its first components — which is allowed, and warned about.
- **Matrices** multiply as in HLSL: `mul(M, v)` treats `v` as a column, `mul(v, M)` as a row, and `float2x2(a, b, c, d)` fills rows first.
- **Reading images**: `T.Sample(uv)` reads smoothly between pixels, `T.SamplePoint(uv)` reads the nearest pixel, and `T.Load(int2(x, y))` reads one pixel by its number. Positions past the edge follow the node's **Sampling** setting.
- **Built-in values**: `Resolution` (the image's width in pixels), `TexelSize` (one pixel, as a distance in `uv`) and `Iteration` (the round of a repeating pass).
- **Built-in functions**: HLSL's — `abs`, `sin`, `cos`, `tan`, `atan2`, `pow`, `exp`, `log`, `sqrt`, `rsqrt`, `floor`, `ceil`, `frac`, `fmod`, `min`, `max`, `clamp`, `saturate`, `lerp`, `step`, `smoothstep`, `dot`, `cross`, `length`, `distance`, `normalize`, `reflect`, `refract`, `mul`, `transpose`, `determinant`, `any`, `all`, the bit functions and more — and a few of the editor's own:

| Function | Gives |
| --- | --- |
| `luminance(rgb)` | Brightness, as the editor's grayscale conversions weigh it. |
| `srgbToLinear(rgb)`, `linearToSrgb(rgb)` | A color between the two encodings. |
| `rgbToHsv`, `hsvToRgb`, `rgbToHsl`, `hslToRgb` | A color between RGB and hue, saturation and value or lightness, each from 0 to 1. |
| `hash(x, y, seed)` | A random number from 0 to 1 for three whole numbers: the same numbers always give the same result. |
| `noise(p, period, seed)` | Smooth gradient noise from about −1 to 1 at `p`, repeating every `period` units — so `noise(uv * 8, 8, seed)` tiles. |

Left out, because a node cannot use them: `ddx`, `ddy` and `fwidth` (sample one pixel away instead), `discard` and `clip` (every pixel is written), `out` and `inout` parameters, `#include` and `#define`, and the older `tex2D`. Each says so, and what to do instead, where it is written.
