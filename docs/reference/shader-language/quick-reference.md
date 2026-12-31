---
title: Quick reference
description: The shader language on one page — declarations, types, built-in values, image reads, statements, operators, functions and limits — each with a link to its full entry.
sidebar_position: 10
---

The whole language at a glance. Each part links to its full entry.

## A node {#a-node}

```hlsl
// What the node is called, and where the node menu lists it.
[Node("Everything", Category = "Examples", Description = "Each kind of declaration a node has.")]

// Inputs: images wired in. Default is what an unwired input reads.
[Input("Source")] Texture2D<float4> Source;
[Input("Mask", Default = 1)] Texture2D<float> Mask;

// Settings, shown in Properties.
[Param("Amount", 0, 1)] float Amount = 0.5;                  // a slider
[Param("Steps", 1, 16)] int Steps = 4;                       // a whole-number slider
[Param("Offset", -1, 1)] float2 Offset = float2(0, 0);       // a slider for each component
[Color("Tint")] float3 Tint = float3(1, 0.9, 0.8);            // a color picker
[Gradient("Ramp", 0, float3(0, 0, 0), 1, float3(1, 1, 1))] Gradient Ramp;  // a gradient, read as Ramp.At(t)
[Curve("Falloff", float2(0, 0), float2(1, 1))] Curve Falloff; // a curve, read as Falloff.At(x)
[Toggle("Invert")] bool Invert = false;                      // a checkbox
[Option("Mode", "Multiply", "Add")] int Mode = 0;             // a dropdown

static const float PI = 3.14159265;                          // a constant

// A pass: drawn first, read below by its name.
[Pass] float4 Shifted(float2 uv)
{
    return Source.Sample(uv + Offset * 0.1);
}

// An output: a port of the node. The first is always drawn.
[Output("Out")] float4 Main(float2 uv)
{
    float4 c = Shifted.Sample(uv);
    float3 tinted = Mode == 0 ? c.rgb * Tint : c.rgb + Tint * 0.25;
    float3 stepped = floor(tinted * Steps) / Steps;
    float3 result = lerp(c.rgb, stepped, Amount * Mask.Sample(uv));
    return float4(Invert ? 1 - result : result, c.a);
}
```

See [Syntax](syntax.md#attributes) for every attribute and what it takes, and [Passes](../shader-language.md#passes) for passes, repeating passes and structures.

## Declarations {#declarations}

| Declaration | Gives the node |
| --- | --- |
| `[Input("Label")] Texture2D<floatN> Name;` | An input port; `Default = 0.5` or `Default = float4(…)` for what it reads unwired |
| `[Input("Label")] MyStructure Name;` | A Structure input, read by field: `Name.Field.Sample(uv)` |
| `[Param("Label", min, max)] float Name = v;` | A slider; `int`/`uint` for whole numbers, `float2`–`float4` for one per component; `Step = s` |
| `[Color("Label")] float3 Name = float3(…);` | A color; `float4` with alpha |
| `[Gradient("Label", 0, float3(…), 1, float3(…))] Gradient Name;` | A [gradient](syntax.md#drawn), read as `Name.At(t)`; `Blend = "Smooth"` |
| `[Curve("Label", float2(0, 0), float2(1, 1))] Curve Name;` | A [curve](syntax.md#drawn), read as `Name.At(x)` |
| `[Toggle("Label")] bool Name = false;` | A checkbox |
| `[Option("Label", "A", "B", …)] int Name = 0;` | A dropdown; the value is the choice's place from 0 |
| `[Keyword("Label")] bool Name = false;` | A checkbox the source is [compiled again for](keywords.md); `[Keyword("Label", "A", "B")] int` for a dropdown; `Global = true` to set it in the render profile |
| `When = Name`, `When = Name == "A"` | In any of the settings above: [shown](syntax.md#when) only while that toggle, option or keyword is so |
| `#if Name` … `#elif Name == "B"` … `#else` … `#endif` | Leaves code, settings and passes out by keyword |
| `#include "Name"` | Puts [shared code](sharing-code.md) of the project there |
| `#define NAME value`, `#define NAME(x) …`, `#undef NAME` | A name that stands for something |
| `static const type NAME = value;` | A constant, worked out before the node runs |
| `[Output("Label")] floatN Name(float2 uv)` | An output port |
| `[Output("Label")] MyStructure Name;` with `[Output(Name.Field)] floatN F(float2 uv)` | A Structure output, a function for each field |
| `type name(type a, out type b, inout type c) { … }` | A function; what it sets `b` and `c` to is [set for its caller](syntax.md#out) |
| `[Pass] floatN Name(float2 uv)` | A pass, read as `Name.Sample(uv)` by what comes below it |
| `[Pass(Repeat = n, From = Earlier)] floatN Name(float2 uv)` | A pass drawn `n` times, reading its own last round |
| `[Pass(Size = "Half")] floatN Name(float2 uv)` | In a render effect: a pass at half, or a quarter, of the picture's size |

## Types {#types}

| Type | Holds |
| --- | --- |
| `bool`, `int`, `uint`, `float` | One value; `int` and `uint` 32-bit whole numbers, `float` a 32-bit float |
| `float2`–`float4`, `int2`–`int4`, `uint2`–`uint4`, `bool2`–`bool4` | Vectors: `.xyzw` or `.rgba`, `v[i]` |
| `float2x2`–`float4x4` | Float matrices, rows first: `M[row][column]`, `mul(M, v)` |
| `float name[n]`, `float name[n][m]` | Arrays of any value type, and arrays of those |
| `struct Name { … };` | Fields of values; a struct of `Texture2D` fields only is a structure |
| `Texture2D<float>`–`Texture2D<float4>` | Images: inputs, passes, fields, and function parameters |

See [Types](types.md), and [Conversions](types.md#conversions) for how one becomes another.

## Built-in values {#built-in-values}

| Value | Is |
| --- | --- |
| `uv` | The pixel's place, 0 to 1 across and down from the top-left, at pixel centers |
| `Resolution` | The image's longer side in pixels, a `float` |
| `TexelSize` | One pixel of the longer side in `uv` units, `1 / Resolution` |
| `ImageSize` | The image's width and height in pixels, a `float2` |
| `TexelStep` | One pixel along each side in `uv` units, `1 / ImageSize` |
| `Iteration` | In a repeating pass, the round being drawn, from 0 |

See [How a node runs](how-a-node-runs.md).

## Reading images {#reading-images}

| Read | Gives |
| --- | --- |
| `T.Sample(uv)` | The image at `uv`, blended (or the nearest pixel, with **Filtering** at Nearest) |
| `T.SamplePoint(uv)` | The pixel `uv` falls in, unblended |
| `T.Load(int2(x, y))` | The pixel in column `x`, row `y`, from 0 |
| `T.Gather(uv)`, `T.GatherGreen(uv)`… | One channel of the four nearest pixels, as a `float4` |
| `T.SampleCmp(uv, value)` | How much of the four nearest pixels is `value` or more |
| `T.GetDimensions(w, h)` | Sets `w` and `h` to its size in pixels |
| `T.SampleLevel(uv, level)` | `Sample`, the level ignored — but for a [material shader's texture](material-shaders.md#textures), which has smaller copies |

Reads past the edge follow the node's **Sampling**: Repeat, Mirror, Black, White or Transparent (past the top and bottom, **Sampling Down** where it is not Same). See [Reading images](functions.md#reading-images).

## Statements {#statements}

- `type name = value;`, `type a = 1, b = 2;`, `const type name = value;`
- `x = …`, `x += …` (and `-= *= /= %= &= |= ^= <<= >>=`), `x++;`, `x--;`
- `if (c) { … } else if (c) { … } else { … }`
- `switch (i) { case 0: …; break; case 1: case 2: …; break; default: …; break; }`
- `for (int i = 0; i < n; i++) { … }`, `while (c) { … }`, `do { … } while (c);`
- `break;`, `continue;`, `return value;`, `return;` in a `void` function
- `// to the end of the line`, `/* across lines */`

See [Syntax](syntax.md#statements).

## Operators {#operators}

From the tightest to the loosest:

1. `f(x)`, `v.xy`, `T.Sample(uv)`, `a[i]`
2. `-a`, `+a`, `!a`, `~a`, casts `(float3)x`
3. `*`, `/`, `%`
4. `+`, `-`
5. `<<`, `>>`
6. `<`, `>`, `<=`, `>=`
7. `==`, `!=`
8. `&`
9. `^`
10. `|`
11. `&&`
12. `||`
13. `c ? a : b`

Assignments and `++`/`--` are statements, not operators. See [Operators and precedence](syntax.md#precedence) and [What operators do](syntax.md#operators).

## Functions {#functions}

| Group | Functions |
| --- | --- |
| [Trigonometry](functions.md#trigonometry) | `sin cos tan asin acos atan atan2 sinh cosh tanh radians degrees` |
| [Powers](functions.md#powers) | `pow exp exp2 log log2 log10 sqrt rsqrt rcp` |
| [Rounding and ranges](functions.md#rounding) | `abs sign floor ceil round trunc frac fmod min max clamp saturate lerp step smoothstep mad` |
| [Vectors](functions.md#vector-functions) | `dot cross length distance normalize reflect refract` |
| [Matrices](functions.md#matrix-functions) | `mul transpose determinant` |
| [Logic](functions.md#logic) | `any all select isnan` |
| [Bits](functions.md#bits) | `asfloat asint asuint countbits reversebits` |
| [Color](functions.md#color) | `luminance srgbToLinear linearToSrgb rgbToHsv hsvToRgb rgbToHsl hslToRgb` |
| [Random and noise](functions.md#random-and-noise) | `hash noise` |

## Limits {#limits}

| Limit | |
| --- | --- |
| Loop rounds a pixel | 4096, in all of a pass's loops |
| Work a pixel | 32768 image reads' worth: a read 32, a call 2, an operator 1, a loop round 2 |
| Rounds of a repeating pass | 256 |
| Nesting | 256 levels as written; on the GPU about 40 `if`s or loops inside one another, and about 120 terms in one sum |
| Parameters of a function | 255; a pass reads at most 251 settings and images |
| A value kept in a function | 32768 bytes: 8192 `float`s, 2048 `float4`; an array 65535 elements |

See [Limits and performance](limits.md).

## Where things are {#where-things-are}

- Start: [A tour of the language](tour.md), or the tutorial [Your first custom node](../../tutorials/your-first-custom-node.md).
- Recipes: [Cookbook](examples.md).
- A message you do not understand: [Errors and warnings](errors.md).
- A node that draws the wrong thing: [Debug a custom node](../../how-to/debug-a-custom-node.md).
