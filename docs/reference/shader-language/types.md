---
title: Types
description: Every type of the shader language, how values convert between them, swizzles, and how declarations become a node's ports and settings.
sidebar_position: 4
---

Every value in a custom node has a type, known when the node compiles. Every example on this page compiles as it is shown. The type names are HLSL's. Where a value of one type is given where another is wanted, it is converted as HLSL converts it, or the compiler says why it cannot be.

## Scalars {#scalars}

| Type | Holds | Also written |
| --- | --- | --- |
| `bool` | `true` or `false` | `bool1` |
| `int` | A whole number, from −2147483648 to 2147483647 (32 bits) | `int1`, `min16int` |
| `uint` | A whole number from 0 to 4294967295 (32 bits) | `uint1`, `dword` |
| `float` | A 32-bit floating-point number | `float1`, `half`, `double`, `min16float` |

`half` and `double` are read as `float`: every float is 32 bits, so code written for 16-bit or 64-bit floats runs at 32. The other names are there so that HLSL code reads as it is.

## Vectors {#vectors}

`bool2`, `bool3`, `bool4`, `int2`–`int4`, `uint2`–`uint4` and `float2`–`float4` (and the other spellings: `half3`, `dword2`, …) hold two to four components of one kind. Read them by name — `.x .y .z .w`, or `.r .g .b .a` for colors — as [swizzles](#swizzles), or by place: `v[0]`.

Operators and most built-in functions work on vectors component by component: `uv * 8` multiplies both components, `sin(p)` takes the sine of each.

```hlsl body
float2 p = uv * 8;               // both components
float2 waves = sin(p);           // the sine of each
int3 cell = int3(floor(p), 2);   // built from a float2 and a number, converted to whole numbers
bool2 right = p > 4;             // compared component by component
float first = p[0];              // by place, as p.x
```

## Matrices {#matrices}

`floatRxC` is a matrix of `R` rows and `C` columns, each from 2 to 4: `float2x2`, `float3x3`, `float4x4`, `float2x3`, `float4x3`… Matrices hold floats only; `int3x3` is not a type (`half3x3` is, and is a `float3x3`).

- **Building one**: `float2x2(a, b, c, d)` takes the numbers row by row; `float3x3(row0, row1, row2)` takes rows, each a `float3`. `(float3x3)0` is all zero.
- **Reading one**: `M[i]` is row `i`, a `floatC`; `M[i][j]` the number in row `i`, column `j`. Rows can be assigned: `M[0] = float3(1, 0, 0);`.
- **Arithmetic**: `+` and `-` between matrices of one shape, `*` and `/` by a number, `-M`. The matrix product is `mul`: `mul(M, v)` treats `v` as a column, `mul(v, M)` as a row, and `mul(A, B)` needs `A`'s columns to match `B`'s rows. `transpose` and `determinant` are in [Built-in functions](functions.md#matrix-functions).

```hlsl body
float a = radians(30);
float2x2 turn = float2x2(cos(a), -sin(a), sin(a), cos(a));    // row by row
float2 turned = mul(turn, uv - 0.5) + 0.5;                     // uv as a column
float3x3 m = float3x3(float3(2, 0, 0), float3(0, 3, 0), float3(0, 0, 1));
float3 row = m[1];                                             // float3(0, 3, 0)
m[2] = float3(turned, 1);
float d = determinant(m) + transpose(m)[0][1] + row.y;
```

## Arrays {#arrays}

```hlsl body
float weights[5] = { 0.06, 0.24, 0.4, 0.24, 0.06 };
float2 offsets[4];
static const int3 STEPS[2] = { int3(1, 0, 0), int3(0, 1, 0) };
```

An array has a fixed size: a whole number written out, or a whole-number constant, of 1 or more. Its elements can be of any type but a texture or a structure. An array of arrays has a size for each, `float grid[2][3]`: two rows of three, read `grid[row][column]`, up to six deep. Elements count from 0, by an `int` or `uint` index. An index known before the node runs — written out, a constant, or worked out from them — outside the array is an error; **an index only known as the node runs is not checked**, so keep it inside the array.

A list in braces sets an array where it is declared, with exactly as many values as the array holds. One of arrays has a list for each, `{ { 1, 2, 3 }, { 4, 5, 6 } }`, or all the values in a row. One array can be assigned to another of the same type whole — the same length and the same element type: an `int[2]` is not converted to a `float[2]`, so copy it an element at a time. An array can be a field of a `struct` and a function's parameter, its size written after the name — `float sum(float values[4])` — but not a function's result. A function can read a constant array by its name.

## Structs {#structs}

```hlsl part
struct Hit
{
    float distance;
    float3 normal;
};

Hit nearer(float d) {
    Hit nearest = Hit(1e9, float3(0, 0, 1));
    Hit other = { d, float3(1, 0, 0) };
    Hit none = (Hit)0;
    nearest.distance = min(nearest.distance, other.distance);
    return nearest;
}
```

A `struct` is built by calling its name with a value for each field, in order; with a list in braces where it is declared; or as `(Hit)0`, every field zero. Fields are read and assigned by name. A struct can be kept in a variable, assigned whole, handed to a function and returned from one — the way to give back more than one value. Its fields can be numbers, vectors, matrices and other structs.

## Textures {#textures}

`Texture2D<float>`, `<float2>`, `<float3>` and `<float4>` are images of one to four channels; `Texture2D` alone is `Texture2D<float4>`. They hold floats only (`Texture2D<half4>` is a `Texture2D<float4>`). A texture is:

- an [input](syntax.md#inputs) of the node;
- a pass: a pass that returns a `float3` is a `Texture2D<float3>` to the passes after it;
- a field of a structure the node takes;
- a function's parameter, handed one of the above of exactly its element type: a `Texture2D<float>` parameter takes a grayscale input or pass, and an RGBA one is refused as `No ‹function› takes (Texture2D<float4>, …)`.

A texture cannot be kept in a variable, built, or used in arithmetic. Reading one — `.Sample(uv)`, `.SamplePoint(uv)`, `.Load(texel)` — gives a value of its element type: a `float` for a `Texture2D<float>`. See [Reading images](functions.md#reading-images).

## Structures {#structures}

A `struct` whose fields are all textures is a structure: several images on one wire, for the node's Structure inputs and outputs. It is not a value — never a variable, a parameter or a result — and only its fields are read. See [Structures](syntax.md#structures).

## Layers {#layers}

`Layer` is what a surface is made of: matte, gloss, metal, a coat, glass. Only a material shader has it. It is made by functions of its own and put together by others, kept in a variable, and given to a function or returned by one, but not kept in an array or a struct. See [Saying what a surface is made of](layers.md).

## Numbers written out {#literals}

A number written in the code takes the type it is needed as, exactly, where it is used: `float x = 1;` is `1.0`, `uv * 2` multiplies floats, `uint u = -1;` is 4294967295. On its own, a whole number is an `int`, `u` makes it a `uint`, and a point, an exponent or `f` make it a `float` (see [Numbers](syntax.md#numbers)).

- Arithmetic on whole numbers written out is worked out when the node compiles, as HLSL does: exactly, or wrapping round in 32 bits where a `uint` takes part. So `1 << 31` is 2147483648 where a `float` is wanted.
- A whole number that changes its value as it becomes an `int` (past 2147483647) or a `uint` (past 32 bits) is warned about, with what it becomes. Write `(int)(…)` or `(uint)(…)` if that is meant.
- A float written out that becomes a whole number is cut toward zero and held to the type's range: `int i = 3.7;` is 3.

## Conversions {#conversions}

A value is converted where another type is wanted — in an assignment, an argument, a `return`, an operator — as HLSL converts it:

| Given | Wanted | What happens |
| --- | --- | --- |
| A number of one kind | Another kind, same size | Converted: a float to a whole number is cut toward zero and held to the kind's range, never an error (`int(3e10)` is 2147483647, `uint(-1.0)` is 0; a `float` past an `int` becomes the largest a float holds exactly, 2147483520, or 4294967040 as a `uint`), an `int` to a `uint` wraps round, a `bool` is 0 or 1, and a number is `true` where it is not 0. |
| A scalar | A vector | Spread over every component: `float3 c = 0.5;`. |
| A longer vector | A shorter vector, or a scalar | Its first components are kept, and the compiler warns: this is allowed in HLSL, and usually a mistake. |
| A shorter vector | A longer vector | An error: build it, `float4(c, 1)`. |
| A matrix, array or `struct` | The same type | Kept. Anything else is an error. |

```hlsl body
float3 gray = 0.5;                          // a scalar spreads: float3(0.5, 0.5, 0.5)
int i = 3.7;                                // cut toward zero: 3
float f = i * 0.5;                          // the int meets a float: 1.5
int2 cell = int2(floor(uv * 4));            // a float2 made an int2, of the same size
float2 xy = (float2)float4(1, 2, 3, 4);     // a cast keeps the first two, without a warning
bool lit = f;                               // true: f is not 0
```

A longer vector where a shorter is wanted keeps its first components, and says so:

```hlsl body warning="The value of rgb is a float4 and only its first 3 components are used, as a float3"
float4 c = float4(uv, 0, 1);
float3 rgb = c;
```

Write `c.rgb` — or `(float3)c` — and the warning goes.

Where two values meet in an operator, they meet in the higher kind — `float` over `uint` over `int` over `bool` — and a scalar spreads over a vector: `i * 0.5` is a float for an `int i`, and `uv + 1` a `float2`. Two vectors of different lengths meet at the shorter, with a warning.

### Casts {#casts}

`(type)value` converts on purpose: `(int)f`, `(float3)0.25`, `(float2)color` (its first two components, without a warning), `(Hit)0` and `(float4x4)0` (all zero). A cast cannot lengthen a vector or turn one kind of `struct` into another.

### Constructors {#constructors}

A type's name called with values builds one:

- `float3(0.5)` — one number spreads over every component.
- `float3(uv, 1)`, `float4(c.rgb, 1)`, `int2(x, y)` — the components given, scalars and vectors, must add up to the type's size exactly. Each is converted to the type's kind.
- `int2(floor(p))` — a vector of the same size, of another kind, is converted.
- `float2x2(1, 0, 0, 1)`, `float3x3(a, b, c)` — matrices, as above.
- `Hit(1e9, n)` — a `struct`, a value per field.

To shorten a vector, use a swizzle: `c.rgb`, `p.xy`.

## Swizzles {#swizzles}

After a vector, one to four of `x y z w`, or of `r g b a`, pick components in any order: `c.rgb`, `p.yx`, `n.zzz`, `c.bgra`. The two sets cannot be mixed (`.xg` is an error), and a component the vector does not have is an error (`uv.z`). A scalar takes them too: `f.xxx` is a `float3`.

A swizzle can be assigned to, `c.rg = float2(0, 1);` or `c.rgb *= Tint;`, if it names no component twice. Matrices have no swizzles: use `M[row][column]`.

## Ports and settings {#ports-and-settings}

What the code declares becomes the node's ports and the controls in its Properties.

| In the code | On the node |
| --- | --- |
| `[Input] Texture2D<float>` | A grayscale input port (gray) |
| `[Input] Texture2D<float2>` | A two-channel RG input port (green) |
| `[Input] Texture2D<float3>` | An RGB input port (yellow) |
| `[Input] Texture2D<float4>` | An RGBA input port (purple) |
| `[Input]` on a structure | A Structure input port (deep cyan), with the structure's fields |
| `[Output]` function returning `float` | A grayscale output port |
| … returning `float2` | An RG output port |
| … returning `float3` | An RGB output port; its alpha is 1 |
| … returning `float4` | An RGBA output port |
| `[Output]` on a structure | A Structure output port, each field drawn by its own function |

Port colors are explained in [Ports and values](../../concepts/ports-and-values.md#port-colors). Inputs come in the order they are declared; outputs in the order of the functions that draw them.

| Setting | Control | What the code reads |
| --- | --- | --- |
| `[Param] float` | A slider | A `float` within the range |
| `[Param] int`, `[Param] uint` | A whole-number slider | An `int` or `uint` within the range |
| `[Param] float2`–`float4` | A slider per component | A `float2`–`float4` |
| `[Color] float3` | A color picker | A `float3`: the values the picker shows, as a graph holds colors (see [Color](../../concepts/color.md#colors-in-a-graph)) |
| `[Color] float4` | A color picker and an alpha slider | A `float4` |
| `[Gradient] Gradient` | A gradient | `Name.At(t)`, a `float4` (see [Gradients and curves](syntax.md#drawn)) |
| `[Curve] Curve` | A curve | `Name.At(x)`, a `float` |
| `[Toggle] bool` | A checkbox | A `bool` |
| `[Option] int` | A dropdown | The chosen one's place, an `int` from 0 |

The attributes, ranges and defaults are in [Settings](syntax.md#settings). A node that reads any image — an input, a pass or a structure's field — also gets the **Sampling** and **Filtering** settings every image node has (see [Reading images](functions.md#reading-images)).
