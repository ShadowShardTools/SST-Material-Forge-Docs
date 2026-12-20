---
title: Cookbook
description: Complete custom nodes for the jobs met most often — tints and levels, noise, cells, warps, blurs, normals, distances and structures — each ready to paste into a Code panel.
sidebar_position: 8
---

Each recipe is a whole node, with a picture of what it draws and notes on how it works. To try one, right-click **Custom Nodes** in the Explorer, choose **New** › **Custom node**, replace its code with the recipe's in the **Code** panel, and use the node from **Custom › Examples** in the node menu (see [Writing your own nodes](../custom-node-language.md)). Each one is a starting point: change it.

| Recipe | Shows how to |
| --- | --- |
| [A tint](#tint) | Read an input, change its color, keep its alpha. |
| [Levels](#levels) | Remap a range of values, per channel. |
| [Slope from a height map](#slope) | Read neighbouring pixels; give two outputs; return two values from a function with a `struct`. |
| [Normal from height](#normal-from-height) | Turn a height map into a normal map. |
| [A pattern that tiles](#tiled-dots) | Make a generator with no inputs that tiles; choose with `switch`. |
| [Noise in layers](#layered-noise) | Add layers of noise that tile; loop to a setting. |
| [Cells](#cells) | Find the nearest of scattered points. |
| [A warp](#warp) | Move where an image is read from. |
| [A kaleidoscope](#kaleidoscope) | Work in angles and distances around the centre. |
| [A blur in two passes](#blur) | Split a square of reads into two passes. |
| [A smooth blur](#gaussian-blur) | Weigh reads with a constant array; hand a pass to a function. |
| [Distance from a mask](#distance) | Spread results across the image in repeating rounds. |
| [A structure of masks](#structure-output) | Give several images on one Structure wire. |

## A tint {#tint}

One input, three settings, one output: the shape most nodes have.

```hlsl shot=cookbook-tint feed="Source=bricks"
[Node("Simple Tint", Category = "Examples", Description = "Multiplies its input by a color, keeping its alpha.")]

[Input("In", Default = 1)] Texture2D<float4> Source;
[Color("Tint")] float3 Tint = float3(1, 0.8, 0.6);
[Param("Amount", 0, 1)] float Amount = 1;
[Toggle("Keep brightness")] bool KeepBrightness = false;

[Output("Out")] float4 Main(float2 uv) {
    float4 c = Source.Sample(uv);
    float3 tinted = c.rgb * Tint;
    if (KeepBrightness) {
        tinted *= luminance(c.rgb) / max(luminance(tinted), 1e-5);
    }
    c.rgb = lerp(c.rgb, tinted, Amount);
    return c;
}
```

![The Simple Tint node's output: bricks tinted a warm orange](/img/guide/custom-nodes/cookbook-tint.png)

- `Default = 1` makes the input read white with nothing connected, so the node shows the tint alone.
- `c.rgb = …` writes three components and leaves alpha as it was.
- `max(…, 1e-5)` keeps a black pixel from dividing by zero.

## Levels {#levels}

Black and white points and a midtone curve, the same for each channel.

```hlsl shot=cookbook-levels feed="Source=bricks"
[Node("Simple Levels", Category = "Examples", Description = "Sets the black and white points, and bends the midtones.")]

[Input("In")] Texture2D<float4> Source;
[Param("Black", 0, 1)] float Black = 0.2;
[Param("White", 0, 1)] float White = 0.8;
[Param("Midtones", 0.1, 10)] float Midtones = 1.5;

[Output("Out")] float4 Main(float2 uv) {
    float4 c = Source.Sample(uv);
    float3 t = saturate((c.rgb - Black) / max(White - Black, 1e-5));
    c.rgb = pow(t, 1 / Midtones);
    return c;
}
```

![The Simple Levels node's output: bricks with deeper shadows and brighter highlights](/img/guide/custom-nodes/cookbook-levels.png)

- `c.rgb - Black` takes a number from each component: a number meets a vector by spreading to its length.
- `saturate` holds the result to 0–1 before `pow`, which has no answer for a base below 0.
- A `Midtones` above 1 lifts the middle grays; below 1 darkens them.

## Slope from a height map {#slope}

Two outputs from one input, a function that takes a texture, and a `struct` that returns two values at once.

```hlsl shot=cookbook-slope feed="Height=fractal-noise-2d"
[Node("Slope From Height", Category = "Examples", Description = "How steep a height map is, and which way is downhill.")]

[Input("Height")] Texture2D<float> Height;
[Param("Strength", 0, 64)] float Strength = 8;
[Param("Reach", 1, 8, Step = 1)] float Reach = 1;

struct Gradient
{
    float2 direction;
    float steepness;
};

Gradient gradientAt(Texture2D<float> map, float2 uv, float reach) {
    float2 dx = float2(reach * TexelSize, 0);
    float2 dy = float2(0, reach * TexelSize);
    float2 g = float2(map.Sample(uv + dx) - map.Sample(uv - dx),
                      map.Sample(uv + dy) - map.Sample(uv - dy)) * Strength / (2 * reach);
    Gradient result;
    result.steepness = length(g);
    result.direction = result.steepness > 1e-6 ? -g / result.steepness : float2(0, 0);
    return result;
}

[Output("Slope")] float Slope(float2 uv) {
    return saturate(gradientAt(Height, uv, Reach).steepness);
}

[Output("Downhill")] float2 Downhill(float2 uv) {
    return gradientAt(Height, uv, Reach).direction * 0.5 + 0.5;
}
```

![The Slope output: bright where a noise height map is steep](/img/guide/custom-nodes/cookbook-slope.png)

- The two outputs are a grayscale port and an RG port, from what their functions return.
- `TexelSize` is one pixel, so `Reach` counts pixels at any resolution.
- Only the outputs something reads are drawn — except the first, Slope, which always is.
- A downhill direction runs from −1 to 1; `* 0.5 + 0.5` brings it into 0–1, as normal maps store directions.

## Normal from height {#normal-from-height}

A normal map from the slope of a height map across and down.

```hlsl shot=cookbook-normal feed="Height=fractal-noise-2d"
[Node("Height To Normal", Category = "Examples", Description = "A normal map from a height map.")]

[Input("Height")] Texture2D<float> Height;
[Param("Strength", 0, 32)] float Strength = 4;

[Output("Normal")] float3 Main(float2 uv) {
    float2 dx = float2(TexelSize, 0);
    float2 dy = float2(0, TexelSize);
    float slopeX = (Height.Sample(uv + dx) - Height.Sample(uv - dx)) * Strength;
    float slopeY = (Height.Sample(uv + dy) - Height.Sample(uv - dy)) * Strength;
    float3 n = normalize(float3(-slopeX, slopeY, 1));
    return n * 0.5 + 0.5;
}
```

![The Height To Normal output: a blue-violet normal map of noise](/img/guide/custom-nodes/cookbook-normal.png)

- The normal leans away from the way the height rises: against `slopeX` across the image.
- `uv`'s y grows down the image, so `slopeY` is the rise downward and the normal's green, pointing up the image, takes it as it is. For a normal map whose green points down, write `-slopeY`.
- Reading one texel each side makes the result the same at any resolution, for the same `Strength`.

## A pattern that tiles {#tiled-dots}

A generator with no inputs: random dots on a grid, from `hash` and `noise`, with a dropdown chosen by `switch`. It checks the eight cells around each pixel's own, so a dot can reach past its cell.

```hlsl shot=cookbook-dots
[Node("Tiled Dots", Category = "Examples", Description = "A dot in every cell of a grid, placed at random; the pattern tiles.")]

[Param("Cells", 1, 64)] int Cells = 8;
[Param("Size", 0, 1)] float Size = 0.6;
[Param("Size variation", 0, 1)] float Variation = 0.3;
[Param("Seed", 0, 100)] int Seed = 1;
[Option("Shape", "Circle", "Square", "Diamond")] int Shape = 0;
[Toggle("Invert")] bool Invert = false;

static const float SOFTNESS = 0.05;

float shapeDistance(float2 d) {
    switch (Shape) {
        case 1: return max(abs(d.x), abs(d.y));
        case 2: return abs(d.x) + abs(d.y);
        default: return length(d);
    }
}

[Output("Dots")] float Main(float2 uv) {
    float2 p = uv * Cells;
    int2 cell = int2(floor(p));
    float best = 0;
    for (int y = -1; y <= 1; y++) {
        for (int x = -1; x <= 1; x++) {
            int2 c = cell + int2(x, y);
            int2 w = (c % Cells + Cells) % Cells;   // the same cell on the far side, so the pattern tiles
            float2 centre = float2(c) + 0.25 + 0.5 * float2(hash(w.x, w.y, Seed), hash(w.x, w.y, Seed + 1));
            float radius = 0.5 * Size * (1 + Variation * noise(float2(w) + 0.5, Cells, Seed));
            float d = shapeDistance(p - centre) / max(radius, 1e-4);
            best = max(best, 1 - smoothstep(1 - SOFTNESS, 1, d));
        }
    }
    return Invert ? 1 - best : best;
}
```

![The Tiled Dots output: white dots of varied size on black, one to a cell](/img/guide/custom-nodes/cookbook-dots.png)

- Hashing the wrapped cell `w`, not `c`, gives a cell past the edge the same dot as its twin on the other side: that is what makes the pattern tile.
- `noise` with a period of `Cells` repeats where the grid does.
- `shapeDistance` reads the `Shape` setting directly; every case returns, so the function needs no `return` after the `switch`.
- The loops run 3 + 3 × 3 = 12 rounds a pixel, counted by the compiler, far inside the budget of 4096.

## Noise in layers {#layered-noise}

Smooth noise added up in layers, each twice as fine as the last and fainter by **Roughness**. Each layer's period is a whole number of cells across the image, so the sum tiles.

```hlsl shot=cookbook-layered-noise
[Node("Layered Noise", Category = "Examples", Description = "Noise in layers, each finer and fainter than the last; tiles.")]

[Param("Scale", 1, 32)] int Scale = 4;
[Param("Layers", 1, 8)] int Layers = 5;
[Param("Roughness", 0, 1)] float Roughness = 0.5;
[Param("Seed", 0, 100)] int Seed = 0;

[Output("Out")] float Main(float2 uv) {
    float sum = 0;
    float total = 0;
    float weight = 1;
    int period = Scale;
    for (int layer = 0; layer < Layers; layer++) {
        sum += noise(uv * period, period, Seed + layer) * weight;
        total += weight;
        weight *= Roughness;
        period *= 2;
    }
    return sum / max(total, 1e-5) * 0.5 + 0.5;
}
```

![The Layered Noise output: soft gray clouds with fine detail](/img/guide/custom-nodes/cookbook-layered-noise.png)

- `noise` runs from about −1 to 1; dividing by the weights' total keeps the sum in that range, and `* 0.5 + 0.5` brings it into 0–1.
- `Seed + layer` gives each layer its own noise, so the layers do not line up.
- The loop runs to a setting, so the compiler counts it at the setting's maximum: 8 rounds.

## Cells {#cells}

Points scattered one to a cell; each pixel finds the nearest. One output is the distance to it, the other a gray of its own for each cell.

```hlsl shot=cookbook-cells
[Node("Cells", Category = "Examples", Description = "The distance to the nearest of scattered points, and a gray for each cell; tiles.")]

[Param("Cells", 1, 64)] int Cells = 8;
[Param("Seed", 0, 100)] int Seed = 0;

struct Nearest
{
    float dist;
    float shade;
};

Nearest nearestSite(float2 p) {
    int2 cell = int2(floor(p));
    Nearest best;
    best.dist = 10;
    best.shade = 0;
    for (int y = -1; y <= 1; y++) {
        for (int x = -1; x <= 1; x++) {
            int2 c = cell + int2(x, y);
            int2 w = (c % Cells + Cells) % Cells;
            float2 site = float2(c) + float2(hash(w.x, w.y, Seed), hash(w.x, w.y, Seed + 1));
            float d = length(p - site);
            if (d < best.dist) {
                best.dist = d;
                best.shade = hash(w.x, w.y, Seed + 2);
            }
        }
    }
    return best;
}

[Output("Distance")] float Distance(float2 uv) {
    return saturate(nearestSite(uv * Cells).dist);
}

[Output("Cell")] float Cell(float2 uv) {
    return nearestSite(uv * Cells).shade;
}
```

![The Distance output: dark points at the heart of each cell, lighter toward the cells' edges](/img/guide/custom-nodes/cookbook-cells.png)

- A point lies somewhere in its own cell, so the nearest is always in the pixel's cell or one of the eight around it.
- The cell's number is wrapped before it is hashed, as in [A pattern that tiles](#tiled-dots), so the cells tile.
- A `struct` brings the distance and the cell's gray back from one search; each output calls it, and only the outputs something reads are drawn.

## A warp {#warp}

An image read from a place pushed aside by noise: the whole job of a warp is changing where a texture is read.

```hlsl shot=cookbook-warp feed="Source=bricks"
[Node("Noise Warp", Category = "Examples", Description = "Pushes the image around by smooth noise; tiles.")]

[Input("In")] Texture2D<float4> Source;
[Param("Strength", 0, 0.2)] float Strength = 0.04;
[Param("Scale", 1, 16)] int Scale = 4;
[Param("Seed", 0, 100)] int Seed = 0;

float2 pushAt(float2 uv) {
    float2 p = uv * Scale;
    return float2(noise(p, Scale, Seed), noise(p, Scale, Seed + 1));
}

[Output("Out")] float4 Main(float2 uv) {
    return Source.Sample(uv + pushAt(uv) * Strength);
}
```

![The Noise Warp output: bricks bent into waves](/img/guide/custom-nodes/cookbook-warp.png)

- Two noises with different seeds push across and down.
- A read past the image's edge follows the node's **Sampling** setting; with Repeat, the default, a tiling image stays tiling.
- To warp by an image instead, take a second input and read it in place of `pushAt`: `Warp.Sample(uv).xy - 0.5`.

## A kaleidoscope {#kaleidoscope}

The image folded into mirrored slices around the centre, by working in an angle and a distance in place of `x` and `y`.

```hlsl shot=cookbook-kaleidoscope feed="Source=bricks"
[Node("Kaleidoscope", Category = "Examples", Description = "Folds the image into mirrored slices around the centre.")]

[Input("In")] Texture2D<float4> Source;
[Param("Slices", 2, 16)] int Slices = 6;
[Param("Turn", 0, 1)] float Turn = 0;

static const float TAU = 6.28318530718;

[Output("Out")] float4 Main(float2 uv) {
    float2 d = uv - 0.5;
    float radius = length(d);
    float slice = TAU / Slices;
    float angle = atan2(d.y, d.x) + Turn * TAU + TAU;
    angle = abs(fmod(angle, 2 * slice) - slice);
    return Source.Sample(0.5 + radius * float2(cos(angle), sin(angle)));
}
```

![The Kaleidoscope output: bricks folded into a six-pointed mirrored pattern](/img/guide/custom-nodes/cookbook-kaleidoscope.png)

- `atan2(y, x)` gives the angle from −π to π; adding a whole turn keeps it above 0, where `fmod` counts the way wanted.
- `abs(fmod(angle, 2 * slice) - slice)` runs up and back down within each pair of slices: that is the mirror.
- `TAU / Slices` divides a `float` by an `int`: the `int` becomes a `float` first.

## A blur in two passes {#blur}

A `[Pass]` blurs across, and the output blurs that down: two short loops instead of one square of them. The loops run to a setting, so the compiler counts them at the setting's maximum.

```hlsl shot=cookbook-blur feed="Source=bricks"
[Node("Box Blur", Category = "Examples", Description = "Averages each pixel with its neighbours: across first, then down.")]

[Input("In")] Texture2D<float4> Source;
[Param("Radius", 0, 64)] int Radius = 4;

[Pass] float4 Across(float2 uv) {
    float4 sum = 0;
    for (int i = -Radius; i <= Radius; i++) {
        sum += Source.Sample(uv + float2(i * TexelSize, 0));
    }
    return sum / (2 * Radius + 1);
}

[Output("Out")] float4 Down(float2 uv) {
    float4 sum = 0;
    for (int i = -Radius; i <= Radius; i++) {
        sum += Across.Sample(uv + float2(0, i * TexelSize));
    }
    return sum / (2 * Radius + 1);
}
```

![The Box Blur output: bricks softened](/img/guide/custom-nodes/cookbook-blur.png)

- `Across` is read by name in `Down`, below it. Passes are drawn in the order they are written.
- At `Radius` 64 each pass reads 129 pixels a pixel. One pass reading a square of 129 × 129 would be refused: 16770 rounds is past the budget (see [Limits](limits.md#loop-budget)).
- Near the edges, the node's **Sampling** setting decides what the blur takes in: Repeat blurs across the seam, so a tiling image stays tiling.

## A smooth blur {#gaussian-blur}

A blur whose reads count less the further they are, weighed by a constant array. One function blurs along a direction, and both passes call it — the second handing it the first pass as its image.

```hlsl shot=cookbook-smooth-blur feed="Source=bricks"
[Node("Smooth Blur", Category = "Examples", Description = "A soft blur of nine reads each way, the nearer counting more.")]

[Input("In")] Texture2D<float4> Source;
[Param("Spread", 0, 8)] float Spread = 2;

// The ninth row of Pascal's triangle, over its sum: close to a bell curve.
static const float WEIGHTS[5] = { 70.0 / 256, 56.0 / 256, 28.0 / 256, 8.0 / 256, 1.0 / 256 };

float4 blurAlong(Texture2D<float4> image, float2 uv, float2 step) {
    float4 sum = image.Sample(uv) * WEIGHTS[0];
    for (int i = 1; i < 5; i++) {
        sum += (image.Sample(uv + step * i) + image.Sample(uv - step * i)) * WEIGHTS[i];
    }
    return sum;
}

[Pass] float4 Across(float2 uv) {
    return blurAlong(Source, uv, float2(Spread * TexelSize, 0));
}

[Output("Out")] float4 Down(float2 uv) {
    return blurAlong(Across, uv, float2(0, Spread * TexelSize));
}
```

![The Smooth Blur output: bricks evenly softened](/img/guide/custom-nodes/cookbook-smooth-blur.png)

- `70.0 / 256` is worked out before the node runs. Written `70 / 256`, it would divide whole numbers and give 0.
- The weights add up to 1, so the blur keeps the image as bright as it was.
- `Spread` stretches the gap between reads, for a wider blur at the same cost; past about 2 the reads start to show as copies.
- A `Texture2D<float4>` parameter takes the input and the pass alike: each is an image of `float4`.

## Distance from a mask, in repeating rounds {#distance}

How far each pixel is from the nearest white pixel of a mask. A first pass marks the white pixels with their own position; a repeating pass then spreads the nearest position found, in steps that halve each round; the output measures the distance to it.

```hlsl shot=cookbook-distance feed="Mask=shape"
[Node("Distance From Mask", Category = "Examples", Description = "How far each pixel is from the nearest white pixel of a mask.")]

[Input("Mask")] Texture2D<float> Mask;
[Param("Threshold", 0, 1)] float Threshold = 0.5;
[Param("Range", 0.01, 1)] float Range = 0.25;

static const int ROUNDS = 13;   // steps from 4096 pixels down to 1: enough for 8192 x 8192

[Pass] float4 Seeds(float2 uv) {
    return Mask.SamplePoint(uv) > Threshold ? float4(uv, 1, 0) : float4(0, 0, 0, 0);
}

[Pass(Repeat = ROUNDS, From = Seeds)] float4 Flood(float2 uv) {
    float reach = max(1, floor(Resolution * exp2(-(Iteration + 1))));
    float4 best = Flood.SamplePoint(uv);
    float bestDistance = best.b > 0 ? distance(best.xy, uv) : 1e9;
    for (int y = -1; y <= 1; y++) {
        for (int x = -1; x <= 1; x++) {
            float4 other = Flood.SamplePoint(uv + float2(x, y) * reach * TexelSize);
            if (other.b > 0) {
                float d = distance(other.xy, uv);
                if (d < bestDistance) {
                    best = other;
                    bestDistance = d;
                }
            }
        }
    }
    return best;
}

[Output("Distance")] float Distance(float2 uv) {
    float4 nearest = Flood.SamplePoint(uv);
    return nearest.b > 0 ? saturate(distance(nearest.xy, uv) / Range) : 1;
}
```

![The Distance output: black inside a shape, fading to white away from it](/img/guide/custom-nodes/cookbook-distance.png)

- `From = Seeds` hands the first round of `Flood` the seeds; each later round reads the one before through its own name.
- `Iteration` counts the rounds from 0, so the step starts at half the image and halves each round, down to one pixel.
- Positions are kept in passes, which are always 32-bit floats, so they stay exact; `SamplePoint` reads them unblended — a blend of two positions would be neither.
- A pixel's blue channel says whether a position was found yet; pixels no seed reached read 1, the far end of the range.
- Each round is a full pass over the image: 13 rounds take about 13 times one. A smaller image needs fewer, and the extra rounds change nothing.

## A structure of masks {#structure-output}

A node that gives three masks on one Structure wire, each field drawn by its own function. A later field reads an earlier one by the name of the function that draws it.

```hlsl
struct HeightMasks
{
    Texture2D<float> Peaks;
    Texture2D<float> Pits;
    [Field("Mid Tones")] Texture2D<float> Middle;
};

[Node("Height Masks", Category = "Examples", Description = "Peaks, pits and what lies between them, on one wire.")]

[Input("Height")] Texture2D<float> Height;
[Output("Masks")] HeightMasks Masks;
[Param("Width", 0.01, 0.5)] float Width = 0.2;

[Output(Masks.Peaks)] float Peaks(float2 uv) { return smoothstep(1 - Width, 1, Height.Sample(uv)); }
[Output(Masks.Pits)] float Pits(float2 uv) { return 1 - smoothstep(0, Width, Height.Sample(uv)); }
[Output(Masks.Middle)] float Middle(float2 uv) { return saturate(1 - Peaks.Sample(uv) - Pits.Sample(uv)); }
```

- The field `Middle` is shown as *Mid Tones*; a structure wired on is matched by the id `Middle` first, then by that name.
- Every field is drawn by exactly one function, returning the field's element type — a `float` for a `Texture2D<float>`. Take the masks apart with a **Structure Split** (see [Structures](../../how-to/subgraphs-and-structures.md#structures)).
