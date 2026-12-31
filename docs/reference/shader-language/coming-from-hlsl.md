---
title: Coming from HLSL
description: For those who write shaders already — what carries over into a custom node, what a node does differently, and what to write in place of what is left out.
sidebar_position: 9
---

The shader language is close to HLSL: its types, operators, statements and built-in functions are HLSL's, as far as a node needs them. What differs comes from what a node is — a function run once for every pixel of an image, with images in and images out, and nothing else around it. This page is for those who know HLSL and want to bring shader code, or habits, across.

## Moving a pixel shader across {#moving-a-shader}

A pixel shader that reads a texture through a sampler, scales its color by a value from a constant buffer and returns it, becomes:

```hlsl shot=hlsl-shader feed="Source=bricks"
[Node("Ported Tint", Category = "Examples")]

[Input("Source")] Texture2D<float4> Source;
[Color("Tint")] float3 Tint = float3(0.6, 0.8, 1);
[Param("Gain", 0, 4)] float Gain = 1;

[Output("Out")] float4 Main(float2 uv : TEXCOORD0) : SV_Target
{
    float4 c = Source.Sample(uv);
    return float4(c.rgb * Tint * Gain, c.a);
}
```

![The Ported Tint node's output: bricks tinted a cool blue](/img/guide/custom-nodes/hlsl-shader.png)

What changed on the way:

- **The texture became an input.** `Texture2D Source : register(t0);` is `[Input("Source")] Texture2D<float4> Source;`: a port on the node, wired in the graph. Registers have no meaning, and `: register(…)` is not taken.
- **The sampler went.** `.Sample(uv)` takes the position only: how a read past the edge wraps (**Sampling**) and whether it blends between pixels (**Filtering**) are settings on the node, chosen by whoever uses it (see [Edges](how-a-node-runs.md#edges)).
- **The constant buffer became settings.** Each value a user should change is a global marked `[Param]`, `[Color]`, `[Toggle]` or `[Option]`, shown in Properties with its range and its starting value. Values that never change are `static const`.
- **The entry point is marked, not named.** `[Output("Out")]` makes a function one of the node's outputs, whatever it is called. It takes `float2 uv`, the pixel's place from 0 to 1, or nothing, and returns one to four floats. Semantics such as `: TEXCOORD0` and `: SV_Target` are allowed and ignored, so they can stay.

## What carries over {#what-carries-over}

- **Types**: `float`, `int`, `uint`, `bool`, their vectors to 4 and float matrices from `float2x2` to `float4x4`. `half`, `double`, `min16float` and the other spellings are taken, and are 32-bit floats (see [Types](types.md)).
- **Vectors and swizzles**: `c.rgb`, `p.yx`, `v.xxyy`, writing to a swizzle, and a number spreading over a vector.
- **Matrices**: built row by row; `mul(M, v)` treats `v` as a column and `mul(v, M)` as a row; `M[i]` is a row.
- **Conversions**: a longer vector cut short where a shorter is wanted (with a warning), an `int` made a `float`, a float cut toward zero as an `int`.
- **Operators**, with HLSL's precedence; `%` on floats keeps the sign of what is divided, as `fmod` does.
- **Numbers**: suffixes `f`, `h`, `u`, `l`; hex `0xFF`; a leading `0` meaning octal (`017` is 15, with a warning); whole-number arithmetic written out worked out exactly, wrapping in 32 bits; a shift by 32 or more written out using the count's low 5 bits (with a warning).
- **Statements**: `if`/`else`, `for`, `while`, `do … while`, `switch` with `case` and `default`, `break`, `continue`, `return`. Hints such as `[unroll]`, `[loop]` and `[branch]` before a statement are allowed, and the GPU's own compiler decides.
- **`#if`**, `#ifdef`, `#ifndef`, `#elif`, `#else` and `#endif`, asking of [keywords](keywords.md).
- **`#define`**, with and without values, `#undef`, and **`#include`** of [shared code](sharing-code.md) in the project.
- **`enum`** and `enum class`, **`namespace`** and `using namespace`, **`typedef`**, and **`#error`**.
- **Templates** of functions and of `struct`s, for types and whole numbers (see [Templates](syntax.md#templates)); and functions in a `struct`, `static` ones too.
- **Functions**: overloads, parameters with a default, `void` functions, `in`, `out` and `inout` before a parameter, `static const` tables, `struct`s handed in and returned.
- **Arrays**: of any value type, in a `struct`, as a parameter, and of arrays (`float a[2][3]`).
- **Built-in functions**: `abs`, `saturate`, `lerp`, `smoothstep`, `step`, `frac`, `fmod`, `dot`, `cross`, `normalize`, `reflect`, `refract`, `mul`, `transpose`, `determinant`, the trigonometry with `sincos`, `modf`, the powers, `asuint`, `countbits` and the rest (see [Built-in functions](functions.md)).

## What a node does differently {#differences}

| In HLSL | In a node |
| --- | --- |
| The shader draws into a render target of any size | A node draws images at the size the graph asks for: square, or wider or taller in a material that is not. `ImageSize` is that size in pixels and `TexelStep` one pixel along each side, in `uv` units; `Resolution` and `TexelSize` are the longer side's (see [Resolution](how-a-node-runs.md#resolution)). |
| A vertex shader hands its results on to a pixel shader | A material shader's [`[Vertex]`](material-shaders.md#vertex) function moves a vertex, and its `[Fragment]` function reads the point of the mesh as it then stands, as `Point`: the place, the normal and the texture coordinates need no handing on. For numbers of your own, the one [gives a `struct` and the other takes it](material-shaders.md#handing-on), with `nointerpolation` and `noperspective` as you know them. |
| Coordinates come from the vertex shader | `uv` runs from 0 to 1 across and down, from the top-left corner, at pixel centers: `(x + 0.5) / ImageSize` (see [Coordinates](how-a-node-runs.md#coordinates)). |
| A sampler decides wrapping and filtering | The node's **Sampling** and **Filtering** settings do, for every read of its inputs. |
| `.GetDimensions(w, h)` | `ImageSize`, for the image being drawn. Inputs are read in `uv`, so their size does not matter; `.Load` counts the pixels of the image read. |
| Several render targets, several draws | Several `[Output]` functions, and `[Pass]` functions drawn first and read by name like inputs (see [Passes](../shader-language.md#passes)). |
| A ping-pong between two targets | A repeating pass, `[Pass(Repeat = …)]`, which reads its own last round (see [Passes](../shader-language.md#passes)). |
| `static` before a local variable keeps its value between calls | `static` changes nothing on a local: it is set where it is declared on each call. |
| Loops run as long as they run | Every pixel's loops share a budget of 4096 rounds, and the compiler refuses loops it can count past it, or that could do too much work (see [Limits](limits.md)). |
| A division by a zero known when the shader compiles gives what the GPU gives | It is an error, as is any value known before the node runs that the GPU cannot hold: `sqrt(-1)`, `exp(100)`, `normalize` of a zero vector (see [Refused when known before the node runs](functions.md#refused)). |
| `*` between matrices multiplies them element by element | It is an error, as are `*=` and `/=` on a matrix: write `mul(A, B)` for the product. |
| `a && b` on scalars | The same, and the right side is worked out only when it is needed. On vectors, both are worked out, component by component. |
| `c ? a : b` | Both sides are worked out before the condition picks one: a side that reads an image reads it either way. A vector condition picks component by component between two vector answers of its size. |
| Any texture format | Images hold floats: `Texture2D<float>` to `Texture2D<float4>`. A function's `Texture2D` parameter takes images of exactly its element type. |
| Precision chosen per variable | Every float is 32 bits as the node works. What it outputs is kept at the graph's precision; passes read only by passes are kept at 32 bits (see [Precision](how-a-node-runs.md#precision)). |

## What to write instead {#instead}

| Left out | Write instead |
| --- | --- |
| `SamplerState`, `tex2D(s, uv)`, `.Sample(s, uv)` | `T.Sample(uv)`. For an exact, unblended read, `T.SamplePoint(uv)` or `T.Load(int2(x, y))`. A material shader's texture says how it is read where it is declared: `Edges = "Hold"`, `Filter = "Point"`. |
| `SamplerComparisonState`, `.SampleCmp(s, uv, value)` | `T.SampleCmp(uv, value)`: how much of it is `value` or more. |
| `cbuffer`, `uniform`, global variables | `[Param]`, `[Color]`, `[Toggle]` or `[Option]` settings, and `static const` values. |
| `#` and `##` in a `#define` | Write the name out. |
| Shader variants: `multi_compile`, `shader_feature` | A [keyword](keywords.md), `[Keyword("Rim Light")] bool RimLight = false;`, and `#if RimLight`. |
| `#include` of a file by its path | [Shared code](sharing-code.md) in the project, included by its name: import the file as `.sstmfsc`. |
| `ddx`, `ddy`, `fwidth` | Read the image one pixel away: `T.Sample(uv + float2(TexelSize, 0)) - T.Sample(uv)`. A material shader [has them](material-shaders.md#slopes). |
| `discard`, `clip` | Return the value the pixel should have: 0, or the input as it was. Every pixel of a node is written. In a material shader they [cut the surface away](material-shaders.md#holes). |
| Inheritance between `struct`s, operators of your own | A field that is the other `struct`, and a function with a name. |
| Recursion | A loop, keeping what each round needs in variables. |
| An array as a function's result | An `out` array, or a `struct` that holds the array. |
| `int3x3` and other whole-number matrices | A float matrix, or an array of `int3`. |
| `Texture2DArray`, `Texture3D`, `TextureCube` | A [material shader](material-shaders.md#texture-shapes) has them, each made of one picture of the project. A node's inputs are each a `Texture2D`. |
| `RWTexture2D` | Write outputs by returning values. A material shader keeps a picture in a [buffer](material-shaders.md#buffers), row by row. |
| `TraceRay`, `RayQuery` | [`traceRay(start, way)`](material-shaders.md#rays) in a material shader: it meets all of the scene, and says where. |
| `RWStructuredBuffer`, `Interlocked` and `Wave` functions | A [material shader](material-shaders.md#keeping) and a [render effect](render-effects.md#keeping) have them. |
| `AppendStructuredBuffer`, `ConsumeStructuredBuffer`, `.IncrementCounter()` | A buffer of one `int`, and `InterlockedAdd(Next[0], 1, place)` for the next place. |
| `ByteAddressBuffer` | A buffer of `uint`, with `asfloat` and `asuint`. |
| `[numthreads(8, 8, 1)]`, `SV_DispatchThreadID`, `Dispatch` | `[Compute(Count = int2(256, 256))] void Fill(int2 at)`: say how many places there are in all, and the view runs it, in groups of its own choosing. |
| `groupshared`, `GroupMemoryBarrierWithGroupSync` | A buffer, and a second `[Compute]` function: each waits for the one above it to end. |

A function the language does not have is an error naming the call, `There is no function called ‹name›`: write it as a function of your own, which may take the same name.

```hlsl part
// lit, as a function of your own.
float4 lit(float facing, float shine, float power)
{
    return float4(1, max(facing, 0), facing > 0 && shine > 0 ? pow(shine, power) : 0, 1);
}
```

## The states a pass is drawn by {#pass-states}

What an engine sets beside its HLSL, a pass of a material shader says in [its heading](material-shaders.md#heading). In the table, *source* is what the pass returns and *behind* the picture it is drawn over.

| The blend factors: source × … + behind × … | Write |
| --- | --- |
| One, Zero | `Blend = "Opaque"` |
| Source alpha, one minus source alpha | `Blend = "Alpha"` |
| One, one minus source alpha | `Blend = "Premultiplied"` |
| Source alpha, one | `Blend = "Add"` |
| One, one | `Blend = "Add"`, with an opacity of 1 |
| One minus behind's color, one; or one, one minus source color | `Blend = "Screen"` |
| Behind's color, zero; or zero, source color | `Blend = "Multiply"` |
| Behind's color, source color | `Blend = "Multiply"`, returning the color twice as bright |
| Zero, one minus source color; or zero, source alpha | `Blend = "Multiply"`, returning `1 - color`, or the opacity as a gray |

| Another state | Write |
| --- | --- |
| A color write mask | `Writes = "RG"`, or `"None"` |
| `SV_Depth`, `SV_DepthGreaterEqual` | [`Point.Position = …;`](material-shaders.md#own-depth) in the `[Fragment]`, where the surface is in the world. It can be farther than the mesh, not nearer. |
| Alpha to coverage | `Blend = "Dither"` |
| The scene's color, read in the shader | [`lightBehind(-Point.ToCamera, 0)`](material-shaders.md#behind) |
| The scene's depth, and its normals | [`Behind.Distance`, `Behind.Position`; `Behind.Normal`](material-shaders.md#behind) |
| Culling back faces, front faces, none | `Sides = "Front"`, `"Back"`, `"Both"` |
| A depth test that passes behind things, or always | `Depth = "Hidden"`, `"Always"` |
| Depth writing on for a see-through surface | `Hides = true` |
| A stencil write: always, replace | `Marks = "Window"` |
| A stencil test: equal; not equal | `Where = "Window"`; `Except = "Window"` |
| A pass for the shadow map | A pass of `Shadow = "Only"` |
| A depth bias | Move the vertices toward the eye: `Vertex.Position += normalize(Camera.Position - Vertex.Position) * 0.002;` |
| A render queue, or an order by hand | Nothing: see-through surfaces are laid in the order they stand in at each pixel, however their triangles overlap. |
| Blending by the least, the most, or a subtraction | Nothing does these: light that comes by many ways, as in the Ray Traced view, is only ever added up. A dark mark is a `"Multiply"`. |

## The stages between vertices and pixels {#stages}

There is no function of its own for each. A pass says in its heading how many triangles it makes, and its `[Vertex]` function shapes them, knowing [the whole triangle](material-shaders.md#triangles).

| The stage | Write |
| --- | --- |
| Hull: how finely a patch is split | `Subdivide = 3`, and `Smooth = true` for a rounded one. It is the same all over the mesh, however near it is. |
| Domain: where a new vertex goes | The `[Vertex]` function, which is asked for every vertex there is after the split. |
| Geometry: triangles made of a triangle | `Copies = 12`, and in the `[Vertex]` function `Vertex.Copy` and `Vertex.Corner` for `Append`, `Triangle.Positions` for the triangle taken in. |
| `RestartStrip`, or a triangle not appended | Nothing for the first, as each copy is a triangle alone. For the second, put its corners at one place. |
| `SV_PrimitiveID`, `SV_GSInstanceID`, `SV_InstanceID` | `Triangle.Index`, `Vertex.Copy`; `Object.Index` for the model. |
| A quad for each point | `Copies = 2`, put about `Triangle.Middle`: two triangles that share an edge. |
| Mesh: triangles made of nothing | `Copies` of the triangles of a mesh, which need keep nothing of where it is. |

## Pitfalls {#pitfalls}

- **`uv`'s y grows downward.** A pattern that should climb up the image uses `1 - uv.y`. A normal map's green, pointing up the image, takes the slope downward as it is (see the [Cookbook](examples.md#normal-from-height)).
- **A whole-number division stays whole.** `1 / 2` is 0, in a `static const` too: write `1.0 / 2`.
- **A texture read is not free.** A loop of reads is counted against the [work limit](limits.md#work) as 32 operations each.
- **An output is kept at the graph's precision.** A position or an id kept between passes stays exact in a pass; written to an output, it is kept at the graph's precision, which may round it.
- **Colors in a graph are sRGB values**, as an ordinary image stores them, and a node reads and writes them as they are. Where a formula adds up light, convert with `srgbToLinear` first and `linearToSrgb` after (see [Colors in a graph](../../concepts/color.md#colors-in-a-graph)).
