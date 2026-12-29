---
title: A tour of the language
description: The shader language in twelve short steps, each a whole node that works — from one line of color to passes that repeat and structures of maps.
sidebar_position: 1
---

This tour meets the whole language in twelve steps. Each step is a complete node: paste it into a **Code** panel (right-click **Custom Nodes** in the Explorer, **New** › **Custom node**, then **Edit source**, and replace the code), and it compiles and draws. Each step adds one idea and says only what is new; the pages it links to say the rest.

If you have never written code, start with [Your first custom node](../../tutorials/your-first-custom-node.md) instead, and come back here after it.

## 1. A node is a function drawn for every pixel {#one-function}

```hlsl shot=tour-uv
[Output("Out")] float4 Main(float2 uv) {
    return float4(uv, 0, 1);
}
```

![The first step's output: black at the top left, red to the right, green downward, yellow at the bottom right](/img/guide/custom-nodes/tour-uv.png)

That is a whole node. `[Output("Out")]` makes the function an output port called **Out**. The GPU runs the function once for every pixel of the image, all at the same time, and hands it `uv`: the pixel's position, from 0 at the left to 1 at the right, and from 0 at the top to 1 at the bottom. What it returns is the pixel's color — here red grows across the image and green down it.

- `float4` is four numbers: red, green, blue and alpha. `float4(uv, 0, 1)` builds one from `uv`'s two numbers, then 0 and 1.
- Each statement ends with `;`. `//` starts a comment to the end of the line.
- A node has no `main` to call and nothing to loop over: describing one pixel is the whole job. [How a node runs](how-a-node-runs.md) says why.

## 2. Settings {#settings}

```hlsl shot=tour-rings
[Node("Rings", Category = "Tour", Description = "Rings around a point.")]

[Param("Rings", 1, 32)] float Count = 8;
[Param("Center")] float2 Center = float2(0.5, 0.5);
[Param("Sharpness", 1, 16)] float Sharpness = 1;

[Output("Out")] float Main(float2 uv) {
    float d = distance(uv, Center);
    float wave = 0.5 + 0.5 * cos(d * Count * 6.2831853);
    return pow(wave, Sharpness);
}
```

![Rings: soft concentric rings around the center of the image](/img/guide/custom-nodes/tour-rings.png)

- `[Node(…)]` names the node and the heading it is listed under in the node menu's **Custom** category.
- `[Param("Rings", 1, 32)]` turns the global after it into a slider from 1 to 32 in the node's Properties, labelled **Rings**; `= 8` is where it starts. The code reads it by its own name, `Count`, and cannot change it.
- A `float2` setting shows a slider per component. Left without a range, a setting runs from 0 to 1.
- The output returns one `float`, so the port is grayscale. `distance`, `cos` and `pow` are three of the [built-in functions](functions.md).

## 3. Numbers, vectors and swizzles {#vectors}

```hlsl shot=tour-vectors
[Node("Channels", Category = "Tour")]

[Output("Out")] float4 Main(float2 uv) {
    float3 c = float3(uv, 1 - uv.x);    // three numbers, from a float2 and a float
    c.rb = c.br;                        // swap red and blue
    int band = int(uv.y * 4);           // a float made a whole number is cut toward zero: 0 to 3
    c *= 0.25 + band * 0.25;            // an int meets a float, and becomes one
    return float4(c, 1);
}
```

![Channels: a color gradient in four horizontal bands, each brighter than the one above](/img/guide/custom-nodes/tour-vectors.png)

- The kinds of number are `float`, `int`, `uint` and `bool`, with vectors of two to four of each: `float3`, `int2`, `bool4`. See [Types](types.md).
- `.x .y .z .w` or `.r .g .b .a` pick components, in any order and as many as four: `c.rb`, `uv.yx`, `c.rgb`. A swizzle can be written to as well as read.
- Operators work on every component at once: `c *= 2` doubles all three. A single number meeting a vector spreads over it.
- Where two kinds of number meet, the result is the higher kind — `float` over `uint` over `int` — so `band * 0.25` is a `float`. [Conversions](types.md#conversions) has the rules.

## 4. Reading an input {#inputs}

```hlsl shot=tour-edges feed="Height=bricks"
[Node("Edges", Category = "Tour", Description = "White where a height map is steep.")]

[Input("Height")] Texture2D<float> Height;
[Param("Strength", 0, 16)] float Strength = 4;

[Output("Out")] float Main(float2 uv) {
    float2 across = float2(TexelSize, 0);
    float2 down = float2(0, TexelSize);
    float dx = Height.Sample(uv + across) - Height.Sample(uv - across);
    float dy = Height.Sample(uv + down) - Height.Sample(uv - down);
    return saturate(length(float2(dx, dy)) * Strength);
}
```

![Edges, fed a brick pattern: the outline of every brick in white on black](/img/guide/custom-nodes/tour-edges.png)

- `[Input("Height")] Texture2D<float> Height;` gives the node a grayscale input port. `Texture2D<float3>` would be RGB and `Texture2D<float4>` RGBA.
- `Height.Sample(uv)` reads the image wired in, at any position, blended smoothly between its pixels. A node can read an image anywhere — that is how it blurs, warps and compares neighbours.
- `TexelSize` is the width of one pixel in `uv`, so `uv + across` is the next pixel to the right at any resolution.
- Reading past the edge follows the node's **Sampling** setting, which appears as soon as the code reads an image: **Repeat**, the default, wraps round, so a tiling image stays tiling.

## 5. Functions of your own {#functions}

```hlsl shot=tour-functions
[Node("Soft Grid", Category = "Tour")]

[Param("Cells", 1, 32)] int Cells = 6;
[Param("Line width", 0.01, 0.5)] float Width = 0.08;

// How far x is from the nearest whole number: 0 on a line, 0.5 between lines.
float toLine(float x) {
    return abs(frac(x + 0.5) - 0.5);
}

float2 toLine(float2 p) {
    return float2(toLine(p.x), toLine(p.y));
}

[Output("Out")] float Main(float2 uv) {
    float2 d = toLine(uv * Cells);
    float nearest = min(d.x, d.y);
    return 1 - smoothstep(Width * 0.5, Width, nearest);
}
```

![Soft Grid: white grid lines with soft edges, six cells across](/img/guide/custom-nodes/tour-functions.png)

- A function is a return type, a name, parameters and a body. It can be written above or below the code that calls it.
- Two functions may share a name if their parameters differ: a call picks the one its arguments fit best.
- A function can read the node's inputs and settings by name, like a pass does. It cannot call itself: the GPU has no recursion.
- Every way through a function ends in a `return`; `void` functions return nothing. See [Functions](syntax.md#functions).

## 6. Choices {#choices}

```hlsl shot=tour-choices
[Node("Shapes", Category = "Tour")]

[Option("Shape", "Circle", "Square", "Diamond")] int Shape = 2;
[Param("Size", 0, 1)] float Size = 0.6;
[Toggle("Invert")] bool Invert = false;

float shapeDistance(float2 p) {
    switch (Shape) {
        case 1: return max(abs(p.x), abs(p.y));
        case 2: return abs(p.x) + abs(p.y);
        default: return length(p);
    }
}

[Output("Out")] float Main(float2 uv) {
    float d = shapeDistance((uv - 0.5) * 2);
    float inside = d < Size ? 1 : 0;
    if (Invert) inside = 1 - inside;
    return inside;
}
```

![Shapes: a white diamond in the middle of a black image](/img/guide/custom-nodes/tour-choices.png)

- `[Option]` gives a dropdown; the code reads the chosen one's place, counting from 0. `[Toggle]` gives a checkbox, read as a `bool`.
- `switch` chooses by a whole number. Each `case` with code ends with `break` or `return`; labels written together share their code.
- `c ? a : b` picks one of two values. `if` takes one `bool`: a vector condition is an error — ask `any(…)` or `all(…)`.

## 7. Loops {#loops}

```hlsl shot=tour-loops
[Node("Layered Noise", Category = "Tour", Description = "Noise in octaves, each finer and fainter; it tiles.")]

[Param("Octaves", 1, 8)] int Octaves = 5;
[Param("Scale", 1, 16)] int Scale = 4;
[Param("Seed", 0, 100)] int Seed = 1;

[Output("Out")] float Main(float2 uv) {
    float sum = 0;
    float weight = 0.5;
    float total = 0;
    for (int octave = 0; octave < Octaves; octave++) {
        int period = Scale << octave;          // 4, 8, 16…: a whole number, so each octave tiles
        sum += noise(uv * period, period, Seed + octave) * weight;
        total += weight;
        weight *= 0.5;
    }
    return sum / total * 0.5 + 0.5;
}
```

![Layered Noise: soft clouds of gray with fine detail over coarse](/img/guide/custom-nodes/tour-loops.png)

- `for`, `while` and `do … while` are as in C. A counter declared in the `for` belongs to the loop.
- `noise(p, period, seed)` is smooth noise from about −1 to 1 that repeats every `period` units, so `noise(uv * 8, 8, seed)` tiles across the image.
- Every pixel's loops share a budget of 4096 rounds, so a loop that never ends cannot hang the GPU. This loop runs to a setting, so the compiler counts it at the setting's maximum — 8 rounds — and knows it is safe. [Limits and performance](limits.md) explains the budget.

## 8. Constants and tables {#constants}

```hlsl shot=tour-constants feed="Source=bricks"
[Node("Soft Across", Category = "Tour", Description = "A five-tap blur along the image's width.")]

[Input("In")] Texture2D<float4> Source;
[Param("Spread", 1, 8)] float Spread = 3;

static const int TAPS = 5;
static const float WEIGHTS[TAPS] = { 0.06, 0.24, 0.4, 0.24, 0.06 };

[Output("Out")] float4 Main(float2 uv) {
    float4 sum = 0;
    for (int i = 0; i < TAPS; i++) {
        float2 offset = float2((i - TAPS / 2) * Spread * TexelSize, 0);
        sum += Source.Sample(uv + offset) * WEIGHTS[i];
    }
    return sum;
}
```

![Soft Across: a brick wall blurred sideways](/img/guide/custom-nodes/tour-constants.png)

- `static const` values are worked out once, before the node runs. They can be numbers, vectors, arrays and `struct`s, and can use built-in functions: `static const float ROOT2 = sqrt(2.0);`.
- An array has a fixed size, a whole number or a whole-number constant; `{ … }` fills it where it is declared.
- No other global can be declared: on a GPU every pixel runs at once, so a variable shared by all of them would have no meaning.
- `TAPS / 2` divides whole numbers, so it is 2: whole-number division cuts toward zero.

## 9. Structs {#structs}

```hlsl shot=tour-structs feed="Height=fractal-noise-2d"
[Node("Downhill", Category = "Tour", Description = "Which way a height map runs downhill, as a direction.")]

[Input("Height")] Texture2D<float> Height;
[Param("Strength", 0, 64)] float Strength = 16;

struct Slope
{
    float2 direction;
    float steepness;
};

Slope slopeAt(float2 uv) {
    float2 g = float2(Height.Sample(uv + float2(TexelSize, 0)) - Height.Sample(uv - float2(TexelSize, 0)),
                      Height.Sample(uv + float2(0, TexelSize)) - Height.Sample(uv - float2(0, TexelSize))) * Strength;
    Slope s;
    s.steepness = length(g);
    s.direction = s.steepness > 1e-6 ? -g / s.steepness : float2(0, 0);
    return s;
}

[Output("Out")] float3 Main(float2 uv) {
    Slope s = slopeAt(uv);
    return float3(s.direction * 0.5 + 0.5, saturate(s.steepness));
}
```

![Downhill, fed a noise: smooth patches of color, each hue a direction](/img/guide/custom-nodes/tour-structs.png)

- A `struct` groups values under one name. It is one way for a function to give back more than one value; [`out` parameters](syntax.md#out) are the other.
- A variable with no starting value starts at zero, so `Slope s;` is all zeros until its fields are set.
- An output returning a `float3` gives an RGB port.

## 10. Passes {#passes}

```hlsl shot=tour-passes feed="Source=bricks"
[Node("Sharpen", Category = "Tour", Description = "Pushes each pixel away from the blur of its neighbours.")]

[Input("In")] Texture2D<float4> Source;
[Param("Amount", 0, 4)] float Amount = 1.5;

[Pass] float4 Blurred(float2 uv) {
    float4 sum = 0;
    for (int y = -1; y <= 1; y++) {
        for (int x = -1; x <= 1; x++) {
            sum += Source.Sample(uv + float2(x, y) * TexelSize);
        }
    }
    return sum / 9;
}

[Output("Out")] float4 Main(float2 uv) {
    float4 c = Source.Sample(uv);
    return c + (c - Blurred.Sample(uv)) * Amount;
}
```

![Sharpen, fed a brick pattern: the bricks with crisper, brighter edges](/img/guide/custom-nodes/tour-passes.png)

- A function marked `[Pass]` is drawn for every pixel, like an output, into an image of its own that the node keeps for the functions after it. They read it by its name, as they read an input: `Blurred.Sample(uv)`.
- Passes are drawn in the order they are written: a function reads only the passes above it.
- Here the pass is not needed — `Main` could blur on its own — but a pass is how a node reads what it has drawn at *other* pixels: a blur of a blur, a two-pass blur, a distance spreading out.

## 11. Repeating passes {#repeating}

```hlsl shot=tour-repeat feed="Source=shape"
[Node("Spread", Category = "Tour", Description = "Blurs again and again, each round the last one blurred.")]

[Input("In")] Texture2D<float> Source;
[Param("Rounds", 1, 32)] int Rounds = 12;

[Pass] float Start(float2 uv) { return Source.Sample(uv); }

[Pass(Repeat = Rounds, From = Start)] float Soft(float2 uv) {
    float sum = 0;
    for (int y = -1; y <= 1; y++) {
        for (int x = -1; x <= 1; x++) {
            sum += Soft.Sample(uv + float2(x, y) * 2 * TexelSize);
        }
    }
    return sum / 9;
}

[Output("Out")] float Main(float2 uv) { return Soft.Sample(uv); }
```

![Spread, fed a shape: the shape blurred into a soft glow](/img/guide/custom-nodes/tour-repeat.png)

- `[Pass(Repeat = Rounds, From = Start)]` draws `Soft` round after round, as many times as the **Rounds** setting says. Each round reads the last one through its own name, `Soft`; the first round reads `Start`.
- `Iteration` holds the round being drawn, from 0, for a pass whose rounds differ: a step that halves each round, say.
- A pass repeats at most 256 times, and each round is a full pass over the image: twelve rounds take about twelve times one.

## 12. When it goes wrong {#mistakes}

```hlsl error="There is no function called smoothStep"
[Output("Out")] float Main(float2 uv) {
    float d = distance(uv, 0.5);
    return 1 - smoothStep(0.2, 0.25, d);
}
```

The compiler checks the code at every pause in typing and says what it finds: here, on line 3, that there is no `smoothStep` — names are case-sensitive, and the function is `smoothstep`. The line under the code lists each problem with its line and column, and the code is underlined where it is. Until the code compiles again, every node using it keeps drawing the last version that did.

Messages say what to do, in words: `A float3 has 3 components, and 2 were given`, `Main does not return a value on every way through it; end it with a return`. One mistake can upset what comes after it — a missing `;` can lose the whole statement, and then a name it declared — so fix the first message first. [Errors and warnings](errors.md) explains every one.

## Where next {#where-next}

- [How a node runs](how-a-node-runs.md) — the pixels, coordinates, resolution and precision a node works in.
- [Cookbook](examples.md) — complete nodes to start from: noise, blurs, warps, distance, structures.
- [Syntax](syntax.md), [Types](types.md) and [Built-in functions](functions.md) — the reference.
- [Structures](syntax.md#structures) — nodes that take and give several maps on one wire.
- [Quick reference](quick-reference.md) — the whole language on one page.
