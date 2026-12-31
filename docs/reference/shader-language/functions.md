---
title: Built-in functions
description: Every built-in function of the shader language, the image reads and the built-in values, with what each takes, gives and does at the edges.
sidebar_position: 5
---

These are all the functions the language has built in: HLSL's, as far as a node can use them, and a few of the editor's own for color, randomness and noise. A name not on this page is not a function, unless you write it (see [Functions](syntax.md#functions)) — and a function of yours with the name of one of these is used in its place.

## How arguments are matched {#arguments}

Most functions work on numbers and vectors alike, component by component. In the signatures below:

- **`floatN`** is a `float` or a `float2`–`float4`. Arguments of another kind are converted to floats, a scalar argument spreads to the size of the longest, and the result has that size: `pow(uv, 2)` is a `float2`.
- **`numberN`** is the same, but keeps the kind of number: the result is a `float` if any argument is one, else a `uint` if any is one, else an `int` (a `bool` counts as an `int`). `max(i, 0)` stays an `int` for an `int i`.
- An argument longer than the others is cut to their size, with a warning; one shorter than another vector argument is an error.
- Where the arguments that matter are known before the node runs — numbers written out, `static const`s, the elements, rows and fields of constant arrays, matrices and `struct`s, and constructors, arithmetic and built-in functions of those — the GPU works the call out then, and has no answer for some: `sqrt(-1)`, `log(0)`, `acos(2)`, `clamp(x, 1, 0)`, `normalize(float3(0, 0, 0))`, `asfloat(0x7f800000)`, or one past the largest float, `exp(100)`. The compiler gives those as errors at the call, judging each component of a vector. The same values only known as the node runs — an input, a setting, a variable, a `const` inside a function — are left to it, and give what the notes below say.
- Some functions each GPU would round its own way: `sin`, `cos`, `tan`, `asin`, `acos`, `atan`, `atan2`, `exp`, `exp2`, `log`, `pow`, `rsqrt`, `lerp`, `smoothstep`, `dot`, `length`, `distance`, `normalize`, `cross`, `reflect`, `refract`, `faceforward`, `ldexp`, `fmod`, `determinant`, `inverse`, `mul` of vectors and matrices, and the hyperbolic functions. Of values known before the node runs, the compiler works such a call out itself and hands the GPU the answer, so a node compiles, and draws, the same on every GPU. What it feeds is judged by that answer: `sqrt(sin(4.0))` is an error, and so is `sqrt(sin(30000.0))`, as `sin(30000)` works out below 0. Where the answer is past the edge of `sqrt`, `asin` or `acos` only by the GPU's rounding — `acos(dot(a, b))` of unit vectors that works out a hair above 1, `sqrt(sin(PI))` of a `float` `PI` a hair below 0 — it is taken as on the edge: `acos` gives 0, `sqrt` gives 0. One past it by more, or from a function the GPU holds to no accuracy (`determinant`, `sin` and `cos` far from 0), is an error.

Giving a function the wrong number of arguments, or a matrix or `struct` where numbers are wanted, is an error that names the function.

### Refused when known before the node runs {#refused}

Where its arguments are known before the node runs, the compiler refuses a call the GPU has no answer for, with the message at the call. The same call on values only known as the node runs is drawn, and gives what the notes below say.

| Call | Refused when | Message begins |
| --- | --- | --- |
| `sqrt(x)` | `x` below 0 | `sqrt of ‹x› has no answer: it takes 0 or more` |
| `rsqrt(x)`, `log(x)`, `log2(x)`, `log10(x)` | `x` 0 or below | `log of ‹x› has no answer: it takes a number above 0` |
| `asin(x)`, `acos(x)` | `x` outside −1…1 | `acos of ‹x› has no answer: it takes a number from -1 to 1` |
| `rcp(x)` | `x` 0 | `rcp of 0 has no answer: it divides by zero` |
| `pow(x, y)` | `x` below 0, or 0 with `y` 0 or below | `pow of ‹x› to the power ‹y› has no answer: …` |
| `clamp(x, lo, hi)` | `lo` above `hi` | `clamp’s low bound, ‹lo›, is above its high bound, ‹hi›; swap them` |
| `smoothstep(lo, hi, x)` | `lo` and `hi` one number | `smoothstep’s edges are both ‹n›, so it divides by zero; …` |
| `normalize(v)` | `v` all zeros | `normalize of float3(0, 0, 0) has no answer: …` |
| `asfloat(bits)` | bits of infinity or not a number | `asfloat of ‹bits› is infinity, …` |
| `inverse(M)` | a matrix whose `determinant` is 0 | `inverse of a matrix whose determinant is 0 has no answer: …` |
| Any function, or arithmetic | an answer past the largest float | `‹n› is past what a float holds (about 3.4e38)` |

Each is judged component by component, so `sqrt(float2(4, -1))` is refused for its second. [Errors and warnings](errors.md#functions-and-calls) has the whole of each message.

## Trigonometry {#trigonometry}

Angles are in radians.

```hlsl body
float2 p = uv - 0.5;
float angle = atan2(p.y, p.x);                 // from -π to π: y first
float spokes = 0.5 + 0.5 * cos(angle * 6);     // six spokes around the center
float2 heading = float2(cos(radians(45)), sin(radians(45)));
float tilt = degrees(asin(0.5));               // 30
```

| Function | Gives | Notes |
| --- | --- | --- |
| `sin(x)`, `cos(x)`, `tan(x)` | `floatN` | |
| `asin(x)`, `acos(x)` | `floatN` | Not defined outside −1…1. |
| `atan(x)` | `floatN` | From −π/2 to π/2. |
| `atan2(y, x)` | `floatN` | The angle of the point (`x`, `y`), from −π to π. Note the order: `y` first. |
| `sincos(x, s, c)` | nothing | Sets `s` to `sin(x)` and `c` to `cos(x)`, two variables or [parts of them](syntax.md#out). Not inside a condition. |
| `sinh(x)`, `cosh(x)`, `tanh(x)` | `floatN` | Hyperbolic. |
| `radians(degrees)`, `degrees(radians)` | `floatN` | Converts an angle. |

## Powers and logarithms {#powers}

```hlsl body
float curved = pow(uv.x, 2.2);                 // a gamma-like curve
float safe = pow(abs(uv.x - 0.5), 0.5);        // pow of a value that may be negative
float doubling = exp2(floor(uv.y * 4));        // 1, 2, 4, 8
float octaves = log2(64.0);                    // 6
float falloff = exp(-8 * length(uv - 0.5));
```

| Function | Gives | Notes |
| --- | --- | --- |
| `pow(x, y)` | `floatN` | `x` to the power `y`. Not defined for `x` below 0: use `pow(abs(x), y)`. With both known before the node runs, a base below 0, 0 to a power of 0 or less, or an answer past the largest float is an error. |
| `exp(x)`, `exp2(x)` | `floatN` | e or 2 to the power `x`. Past about 88.7 (`exp`) or 128 (`exp2`) the answer is past the largest float: known before the node runs, that is an error. |
| `log(x)`, `log2(x)`, `log10(x)` | `floatN` | Logarithm base e, 2 or 10. Not defined for `x` of 0 or below. |
| `sqrt(x)` | `floatN` | Not defined for `x` below 0. |
| `rsqrt(x)` | `floatN` | `1 / sqrt(x)`. Not defined for `x` of 0 or below. |
| `rcp(x)` | `floatN` | `1 / x`. |

## Rounding and ranges {#rounding}

```hlsl body
float stripes = frac(uv.x * 10);               // 0 to 1, ten times across
float bands = floor(uv.y * 4) / 4;             // four flat steps
float soft = smoothstep(0.4, 0.6, uv.x);       // a soft edge from 0.4 to 0.6
float hard = step(0.5, uv.x);                  // edge first, then the value
float blend = lerp(soft, hard, uv.y);
int count = clamp(int(uv.x * 20), 2, 16);      // stays an int
float wrapped = fmod(uv.x - 0.5, 0.25);        // keeps the sign of uv.x - 0.5
```

| Function | Gives | Notes |
| --- | --- | --- |
| `floor(x)`, `ceil(x)` | `floatN` | The whole number below or above. |
| `round(x)` | `floatN` | The nearest whole number; exactly half way, the even one: `round(2.5)` is 2, `round(3.5)` is 4. |
| `trunc(x)` | `floatN` | Cut toward zero: `trunc(-1.7)` is −1. |
| `modf(x, whole)` | `floatN` | What is left of `x` once it is cut toward zero, and sets `whole` to the rest: of −1.7, −0.7 and −1. Not inside a condition. |
| `frac(x)` | `floatN` | `x - floor(x)`, from 0 to just under 1: `frac(-0.25)` is 0.75. |
| `fmod(x, y)` | `floatN` | The remainder of `x / y`, with the sign of `x`: `fmod(-1, 3)` is −1. Not defined for `y` of 0. |
| `abs(x)` | `numberN` | |
| `sign(x)` | `numberN` | −1, 0 or 1. For an `int`, a `float` or a `bool`; a `uint` is an error, being never below 0. |
| `min(a, b)`, `max(a, b)` | `numberN` | |
| `clamp(x, lo, hi)` | `numberN` | `x` held between `lo` and `hi`. Keep `lo` at or below `hi`: bounds written out the other way round are an error. |
| `saturate(x)` | `floatN` | `x` held between 0 and 1. |
| `step(edge, x)` | `floatN` | 1 where `x` is at or above `edge`, else 0. Note the order: `edge` first. |
| `smoothstep(lo, hi, x)` | `floatN` | 0 at `lo` and below, 1 at `hi` and above, a smooth S-curve between; with `lo` above `hi` it steps down. `lo` and `hi` written out as one number are an error: use `step` for a hard edge. |
| `lerp(a, b, t)` | `floatN` | `a + (b - a) * t`. `t` is not held to 0–1: past it, the line goes on. |
| `mad(a, b, c)`, `fma(a, b, c)` | `numberN` | `a * b + c`. |
| `ldexp(x, e)` | `floatN` | `x` times 2 to the power `e`: `ldexp(0.75, 3)` is 6. |
| `frexp(x, e)` | `floatN` | The number from 0.5 to just under 1 (below 0 for an `x` below 0) that `ldexp` makes `x` of again, and sets `e` to the power: of 6, 0.75 and 3. Of 0, both are 0. Not inside a condition. |

## Vectors {#vector-functions}

```hlsl body
float3 n = normalize(float3(uv - 0.5, 0.25));          // a direction, of length 1
float3 light = normalize(float3(-1, -1, 2));
float lit = saturate(dot(n, light));                     // how much n faces the light
float3 bounced = reflect(-light, n);
float3 side = cross(n, float3(0, 0, 1));
float fromCenter = distance(uv, 0.5);                   // the scalar spreads to float2(0.5, 0.5)
```

| Function | Gives | Notes |
| --- | --- | --- |
| `length(v)` | `float` | |
| `distance(a, b)` | `float` | `length(a - b)`. A scalar argument spreads: `distance(uv, 0.5)` is the distance from the center. |
| `dot(a, b)` | `float` | For vectors; two single numbers are an error — multiply them. |
| `cross(a, b)` | `float3` | For `float3`s; a `float4` is cut with a warning, a `float2` is an error. |
| `normalize(v)` | `floatN` | `v` at length 1, for a vector; a single number is an error. Not defined for a zero vector: add a tiny offset, or test the length first. |
| `reflect(i, n)` | `floatN` | `i` mirrored about the surface facing `n`: `i - 2 * dot(n, i) * n`. For vectors (two single numbers are an error); `n` should be of length 1. |
| `faceforward(n, i, ng)` | `floatN` | `n`, or `-n` where that is what faces against `i`: `n` where `dot(ng, i)` is below 0. For vectors; `ng` is often `n` itself. |
| `refract(i, n, eta)` | `floatN` | `i` bent through a surface facing `n`, `eta` the ratio of the two refractive indices. A zero vector where it would reflect entirely. For vectors; `eta` is one `float`. |

## Matrices {#matrix-functions}

| Function | Gives | Notes |
| --- | --- | --- |
| `mul(M, v)` | `floatR` | `v` as a column, of `M`'s column count, through `M` (`R` rows). |
| `mul(v, M)` | `floatC` | `v` as a row, of `M`'s row count, through `M` (`C` columns). |
| `mul(A, B)` | A matrix | The matrix product: `A`'s columns must match `B`'s rows. |
| `mul(M, s)`, `mul(s, M)` | A matrix | Every number of `M` times `s`. |
| `mul(a, b)` for two vectors | `float` | Their dot product, over the shorter one's length. |
| `mul(a, b)` for numbers | `numberN` | Their product. |
| `transpose(M)` | A matrix | Rows become columns: a `float2x3` gives a `float3x2`. |
| `determinant(M)` | `float` | For a square matrix. Of a constant matrix, worked out before the node runs and judged like any other number. |
| `inverse(M)` | A matrix | The matrix that undoes a square one: `mul(inverse(M), mul(M, v))` is `v`. One that flattens space, whose `determinant` is 0, has none: all zeros, or an error where it is known before the node runs. |

How matrices are written and built is in [Matrices](types.md#matrices).

## Logic and choosing {#logic}

```hlsl body
float2 p = uv * 2 - 1;
bool inside = all(abs(p) < 0.5);                        // inside the middle square
bool nearEdge = any(abs(p) > 0.9);
float3 c = select(p.x > 0, float3(1, 0, 0), float3(0, 0, 1));
float x = sqrt(p.x);                                     // not a number where p.x is below 0
float safe = isnan(x) ? 0 : x;
```

| Function | Gives | Notes |
| --- | --- | --- |
| `any(x)` | `bool` | Whether any component is true (not 0). |
| `all(x)` | `bool` | Whether every component is true (not 0). |
| `isnan(x)` | `bool` or `boolN` | Whether each component is not a number — what an undefined result such as the `sqrt` of a negative value gives. |
| `isinf(x)` | `bool` or `boolN` | Whether each component is infinite, above or below 0 — what a division by 0 gives. |
| `isfinite(x)` | `bool` or `boolN` | Whether each component is a number: neither infinite nor what `isnan` finds. |
| `and(a, b)`, `or(a, b)` | `bool` or `boolN` | Component by component, as `&&` and `||`. |
| `select(c, a, b)` | `numberN` | `a` where `c` is true, `b` where it is false. With a vector `c` and vector answers of its size, component by component; a vector `c` with two scalar answers is cut to its first component, with a warning. The same as `c ? a : b`. |

A condition (`if`, `while`, `?:` with a single answer) takes one `bool`: use `any` or `all` to ask about a vector, as in `if (all(p >= 0 && p <= 1))`.

## Bits {#bits}

For `int` and `uint` values and vectors of them; a `float` or a `bool` given to one that counts, turns or finds bits is an error — read a float's bits with `asuint(x)` first.

```hlsl body
uint cell = uint(uv.x * 16) + uint(uv.y * 16) * 16u;
uint set = countbits(cell);                    // how many bits are 1
uint mirrored = reversebits(cell) >> 24;        // the 8 bits of a cell number, back to front
uint pattern = asuint(1.0);                     // 1065353216: the float's own bits
float back = asfloat(pattern);                  // 1 again
bool odd = (cell & 1u) != 0;
```

| Function | Gives | Notes |
| --- | --- | --- |
| `countbits(x)` | `uint` or `uintN` | How many bits of `x` are 1. |
| `reversebits(x)` | The type of `x` | `x`'s bits in the opposite order. |
| `firstbithigh(x)` | `uint` or `uintN` | The place of the highest bit that is 1, counted from 0 at the lowest: of 6, 2. Of an `int` below 0, the highest that is 0. 4294967295, every bit set, where there is none. |
| `firstbitlow(x)` | `uint` or `uintN` | The place of the lowest bit that is 1: of 6, 1. 4294967295 where there is none. |
| `f32tof16(x)` | `uint` or `uintN` | The nearest number of 16 bits, a half float, in the lower half of each `uint`. What is past the largest of them, 65504, is held to it. Two fit in one `uint`: `f32tof16(a) \| f32tof16(b) << 16`. |
| `f16tof32(x)` | `float` or `floatN` | The number the lower 16 bits of each component are. |
| `asfloat(x)`, `asint(x)`, `asuint(x)` | `float`, `int` or `uint`, of `x`'s size | The same 32 bits read as another kind: `asuint(1.0)` is 1065353216. A `bool` has no bits to read: it is an error — convert it with `(float)b` and the like. `asfloat` of bits known before the node runs that are infinity or not a number is an error too: the GPU cannot hold either as a constant. |

The operators `& | ^ ~ << >>` are in [What operators do](syntax.md#operators).

## Color {#color}

The editor's own. Each takes a `float3` color — pass `c.rgb` from a `float4`; a longer vector is cut with a warning.

```hlsl body
float3 c = float3(uv, 0.5);
float gray = luminance(c);
float3 hsv = rgbToHsv(c);
hsv.x = frac(hsv.x + 0.5);                     // turn the hue half way round
float3 opposite = hsvToRgb(hsv);
float3 light = srgbToLinear(c) * 0.5;          // half the light, not half the value
float3 shown = linearToSrgb(light);
```

| Function | Gives | Notes |
| --- | --- | --- |
| `luminance(rgb)` | `float` | Brightness, weighing red, green and blue 0.2126, 0.7152 and 0.0722, as the editor's grayscale conversions do. |
| `srgbToLinear(rgb)` | `float3` | A color from sRGB values, as a graph holds colors, to linear light (see [Color](../../concepts/color.md)). |
| `linearToSrgb(rgb)` | `float3` | Back from linear light to sRGB values. Both keep the sign of a negative value and carry on past 1. |
| `rgbToHsv(rgb)` | `float3` | Hue, saturation and value. Hue is a turn from 0 to 1 (red 0, green ⅓, blue ⅔); saturation from 0 to 1; value the brightest channel, which can be above 1. A gray has hue and saturation 0. |
| `hsvToRgb(hsv)` | `float3` | Back to RGB. Only the hue's fraction counts, so a hue of 1.2 is 0.2. |
| `rgbToHsl(rgb)` | `float3` | Hue, saturation and lightness, hue as a turn; lightness is half way between the brightest and dimmest channel. |
| `hslToRgb(hsl)` | `float3` | Back to RGB; the hue wraps round. |

## Random numbers and noise {#random-and-noise}

The editor's own. Both give the same result for the same arguments, on every GPU and every time — so a pattern built on them never flickers or changes between computers.

| Function | Gives | Notes |
| --- | --- | --- |
| `hash(x, y, seed)` | `float` | A random number from 0 to just under 1 for three whole numbers. Floats given are cut toward zero, so hash a cell's number, not a position: `hash(cell.x, cell.y, Seed)`. Neighbouring numbers give unrelated results; use `Seed + 1`, `Seed + 2`… for more numbers at one place. |
| `noise(p, period, seed)` | `float` | Smooth gradient noise at the `float2` position `p`, from about −1 to 1. It is 0 wherever both components of `p` are whole numbers, and repeats every `period` units (a whole number, 1 or more) in both directions. A float `period` or `seed` is cut toward zero. |

```hlsl shot=functions-cells
[Node("Random Cells", Category = "Examples", Description = "A random gray for every cell of a grid.")]

[Param("Cells", 1, 64)] int Cells = 8;
[Param("Seed", 0, 100)] int Seed = 3;

[Output("Out")] float Main(float2 uv) {
    int2 cell = int2(floor(uv * Cells));        // the cell's number, not the position
    return hash(cell.x, cell.y, Seed);
}
```

![Random Cells: an eight by eight grid of squares, each a random gray](/img/guide/custom-nodes/functions-cells.png)

To make noise tile across the image, scale `uv` by the period: `noise(uv * 8, 8, Seed)` repeats exactly once across the image. For finer layers, add octaves at whole-number scales, each its own period:

```hlsl part
float fractalNoise(float2 uv, int seed) {
    float sum = 0;
    float weight = 0.5;
    for (int octave = 0; octave < 5; octave++) {
        int scale = 4 << octave;   // 4, 8, 16, 32, 64: each tiles
        sum += noise(uv * scale, scale, seed + octave) * weight;
        weight *= 0.5;
    }
    return sum * 0.5 + 0.5;   // from about 0 to 1
}
```

## Reading images {#reading-images}

An input, a pass or a structure's field is read by its name, with one of these methods. Those that read what is in it give the image's element type: a `float` for a `Texture2D<float>`, a `float4` for a `Texture2D<float4>`.

| Method | Reads | Notes |
| --- | --- | --- |
| `T.Sample(uv)` | The image at `uv`, blended between the four nearest pixels | With the node's **Filtering** set to **Nearest**, the nearest pixel instead, as `SamplePoint`. |
| `T.SampleLevel(uv, level)` | The same as `Sample` | An image of a graph has no smaller copies, so `level` is ignored. A [texture of a material shader](material-shaders.md#textures) has: 0 is the picture, and each level after half its size. |
| `T.SamplePoint(uv)` | The pixel `uv` falls in, unblended | The right read for exact values: positions, ids, flags kept in a pass. |
| `T.Load(int2(x, y))` | The pixel in column `x`, row `y`, counted from 0 | An `int3` is taken too, its third number ignored. Counts the pixels of the image read, which may be another size than the one being drawn. Reads what `SamplePoint((float2(x, y) + 0.5) / size)` reads. |
| `T.SampleBias(uv, bias)`, `T.SampleGrad(uv, right, down)` | The same as `Sample` | For a texture of a material shader, a copy `bias` steps smaller than `Sample` would read, or as much detail as is seen where `uv` changes by `right` and `down` from pixel to pixel. |
| `T.Gather(uv)`, `.GatherRed`, `.GatherGreen`, `.GatherBlue`, `.GatherAlpha` | One channel of the four nearest pixels, unblended: always a `float4` | In `x` and `y` the left and the right one of the lower row, in `z` and `w` the right and the left one of the upper. `Gather` is `GatherRed`. |
| `T.SampleCmp(uv, value)` | How much of the four nearest pixels is `value` or more in its first channel, blended as `Sample` blends them: a `float` from 0 to 1 | A smooth edge round what passes a threshold. |
| `T.GetDimensions(width, height)` | Sets the two variables to the image's size in pixels | `T.GetDimensions(level, width, height, levels)` gives the size of a smaller copy, and how many copies there are, itself among them. |

```hlsl part
[Input("In")] Texture2D<float4> Source;
[Input("Mask", Default = 1)] Texture2D<float> Mask;

float4 reads(float2 uv) {
    float4 smooth = Source.Sample(uv);                        // blended between pixels
    float4 exact = Source.SamplePoint(uv);                    // the pixel uv falls in
    float4 corner = Source.Load(int2(0, 0));                  // the top-left pixel
    float4 right = Source.Sample(uv + float2(TexelSize, 0));  // one pixel to the right
    float m = Mask.Sample(uv);                                // a grayscale input gives a float
    return lerp(smooth, exact, m) * 0.5 + (corner + right) * 0.25;
}
```

`uv` runs from 0 to 1 across the image, and a pixel's center is at `(x + 0.5) / size`. Where a read lands past the edge, the node's **Sampling** setting decides what it finds: **Repeat**, the default, wraps round to the other side, so an image that tiles stays tiling; **Mirror** reflects at the edge, so the image goes on as its own mirror image; **Black**, **White** and **Transparent** give that color outside the image. **Sampling Down** gives the top and bottom edges a choice of their own, for an image that tiles one way only; on **Same**, the default, they follow Sampling. These settings appear on a node as soon as its code reads an image.

An input with nothing connected reads its `Default` everywhere (see [Inputs](syntax.md#inputs)). A pass reads only images drawn before it, and a repeating pass its own last round (see [Passes and outputs](syntax.md#passes-and-outputs)). Each read costs 32 units of the [work limit](limits.md#work).

## Built-in values {#built-in-values}

| Name | Type | Is |
| --- | --- | --- |
| `Resolution` | `float` | The size, in pixels, of the image being drawn along its longer side — its width and its height when it is square. |
| `TexelSize` | `float` | `1 / Resolution`: one pixel of the longer side, as a distance in `uv`. `uv + float2(TexelSize, 0)` is the next pixel along in a square image. |
| `ImageSize` | `float2` | The width and height, in pixels, of the image being drawn: `ImageSize.x` across, `ImageSize.y` down. |
| `TexelStep` | `float2` | `1 / ImageSize`: one pixel along each side, as a distance in `uv`. `uv + float2(TexelStep.x, 0)` is the next pixel to the right, `uv + float2(0, TexelStep.y)` the next one down, in an image of any shape. |
| `Iteration` | `int` | The round of a repeating pass being drawn, from 0; 0 in any other pass. |

The five are names every node has: a global of one of their names is an error, `Resolution is declared twice`.

```hlsl body
float2 pixel = floor(uv * ImageSize);              // the pixel's column and row
float2 center = (pixel + 0.5) * TexelStep;         // its center again: uv itself
float sizeInPixels = 0.25 * Resolution;            // a quarter of the longer side, in pixels
int round = Iteration;
```

## Constructors {#constructors}

A type's name called as a function builds a value of it: `float3(uv, 1)`, `int2(x, y)`, `float2x2(1, 0, 0, 1)`, `Hit(d, n)` for a `struct`. The rules are in [Constructors](types.md#constructors).

## Not available {#not-available}

| Function | Instead |
| --- | --- |
| `ddx`, `ddy`, `fwidth` | A node's pixels are not drawn in neighbouring groups that could compare: read the image one pixel away, `T.Sample(uv + float2(TexelSize, 0))`. A material shader [has them](material-shaders.md#slopes). |
| `clip`, `discard` | Every pixel of a node is written: return the value it should have. In a material shader they [cut the surface away](material-shaders.md#holes). |
| `tex2D` | `T.Sample(uv)`. |
| `CalculateLevelOfDetail`, `GatherCmp` and other methods | Compare what `Gather` gives, `step(value, T.Gather(uv))`; read pixels one by one with `Load` or `SamplePoint`. |

Other HLSL functions — `lit`, `dst`, `msad4` and the rest not listed above — are not built in, and a call to one is an error unless you write it yourself:

```hlsl part
float4 dst(float4 a, float4 b) { return float4(1, a.y * b.y, a.z, b.w); }
```
