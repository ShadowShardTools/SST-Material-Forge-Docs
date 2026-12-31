---
title: Limits and performance
description: The loop budget and work limit that keep a custom node from hanging the GPU, how the compiler counts loops, the language's other limits, and how to make a node fast.
sidebar_position: 7
---

A node runs on the GPU that draws your screen. A shader that never finished would hold it until the system reset the driver, and every program with it — so the language keeps every node inside limits, checked before the node runs wherever they can be. This page says what they are, how the compiler counts against them, and what a node's work costs in time.

## The loop budget {#loop-budget}

Each pixel of a pass has a budget of **4096 loop rounds**, shared by all its loops: nested ones, ones after another, and those in the functions it calls. Ten rounds of a loop with 20 rounds inside take 10 + 10 × 20 = 210. Once the budget is spent, every loop stops at its next round, and the pixel is finished with what it has.

The compiler counts what it can before the node runs, and refuses a node whose loops would take more than 4096 rounds a pixel, with the error on the loop that goes over. Where it cannot count a loop, the budget stops it as the node runs, and while you edit the node is marked with a warning saying so (see [Loops it cannot count](#uncounted-loops)).

## Loops the compiler can count {#counted-loops}

A `for` loop is counted when:

- its start declares or sets one counter to a known value — `int i = 0`, `i = -Radius`;
- its condition compares the counter with a known bound by `<`, `<=`, `>` or `>=`, on either side, alone or joined to other tests by `&&` — or by `!=`, where the start, the step and the bound are each one whole number and the steps land on the bound exactly (`i = 0; i != 10; i += 2` runs 5 rounds);
- its step is `i++`, `i--`, `i += k`, `i -= k`, `i = i + k` or `i = i - k`, with `k` known, moving toward the bound;
- its body never assigns to the counter.

A value is known when it is a number written out, a constant, a `const` local set from known values, a setting — counted at its range, so a loop to `Radius` counts the slider's maximum — or `+`, `-`, `*`, `/` (by a positive number), a minus sign or a cast of known values. A `[Param]` counts from its minimum to its maximum, an `[Option]` from 0 to its last choice, a `[Toggle]` as 0 or 1; colors and vector settings are not known.

A setting is held to its range whatever sets it — dragging, typing, a material's input or an image wired to it — so a count made from its range stays true.

```hlsl error="The loops here take up to 4290 steps a pixel, past the 4096 a node may take in all; shorten them, or lower the maximum of a setting that bounds them"
[Input("In")] Texture2D<float> Source;
[Param("Radius", 0, 32)] int Radius = 4;

[Output("Out")] float Main(float2 uv) {
    float sum = 0;
    for (int y = -Radius; y <= Radius; y++)         // 65 rounds at most
        for (int x = -Radius; x <= Radius; x++)     // 65 more in each: 65 + 65 × 65 = 4290 in all
            sum += Source.Sample(uv + float2(x, y) * TexelSize);
    return sum / ((2 * Radius + 1) * (2 * Radius + 1));
}
```

Lower the setting's maximum to 31 — 63 + 63 × 63 = 4032 rounds — and the node compiles:

```hlsl
[Input("In")] Texture2D<float> Source;
[Param("Radius", 0, 31)] int Radius = 4;

[Output("Out")] float Main(float2 uv) {
    float sum = 0;
    for (int y = -Radius; y <= Radius; y++)
        for (int x = -Radius; x <= Radius; x++)
            sum += Source.Sample(uv + float2(x, y) * TexelSize);
    return sum / ((2 * Radius + 1) * (2 * Radius + 1));
}
```

Better still, split a square into two passes of one line each, as the [blur in the Cookbook](examples.md#blur) does: 2 × 129 rounds reach as far as 129 × 129.

Bound a counter with `<`, `<=`, `>` or `>=` rather than `!=`: a counter that steps past a `!=` bound, or starts on the far side of it, never meets it, and runs on until the budget stops it. So a `!=` loop whose steps may not land on its bound — `i += 3` to 10, a bound that is a setting, a float stepping by 0.1 — is one the compiler cannot count (see [Loops it cannot count](#uncounted-loops)).

## What a round costs {#work}

Rounds are not all alike, so the compiler counts work too, in units:

| Doing | Costs |
| --- | --- |
| An image read: `.Sample`, `.SamplePoint`, `.Load`, `.Gather` and the like | 32 |
| A ray, sent by `traceRay` in a material shader | 384 |
| A call to a built-in function, or a constructor such as `float3(…)` | 2 |
| An operator, compound assignment, `++` or `--` | 1 |
| A loop round, on top of what it does | 2 |
| A call to a function of your own | what is in it |

Both sides of an `if`, every `case` of a `switch` and both sides of `?:` count, since the pixels running together may take different ones. A pixel may do at most 1,048,576 units — **32768 image reads' worth** — and a node past that is refused, with the error on the loop that goes over:

`The loops here do the work of up to ‹n› image reads a pixel, past the 32768 a node may do in all; shorten them, or do less each round`

The count takes in everything a pixel of the pass does, in loops or not, through every function it calls; in practice only loops come near it.

## Loops it cannot count {#uncounted-loops}

A `while` or `do` loop, a `for` whose bound is an image's value or a variable, and one whose body changes its own counter cannot be counted. Each is checked as one round, and stops at run time when the budget is spent. As it may then run all 4096 rounds, the work of one round times 4096 must stay under the limit: about **7 image reads a round**.

```hlsl error="A round of the loops here does the work of up to 9 image reads, and a loop whose bound is not known before it runs may run all 4096 rounds: past the 32768 a pixel may do. Give it a bound the compiler can count, or do less each round"
[Input("Height")] Texture2D<float> Height;

[Output("Out")] float Main(float2 uv) {
    float2 p = uv;
    float2 e = float2(TexelSize, 0);
    float2 n = float2(0, TexelSize);
    float slope = 1;
    // Walks downhill until the ground is flat: how many steps that takes is not known before it runs.
    while (slope > 0.001) {
        float left = Height.Sample(p - e) + Height.Sample(p - e - n) + Height.Sample(p - e + n);
        float right = Height.Sample(p + e) + Height.Sample(p + e - n) + Height.Sample(p + e + n);
        float2 g = float2(right - left, Height.Sample(p + n) - Height.Sample(p - n));
        slope = length(g);
        p -= normalize(g + 1e-6) * TexelSize;
    }
    return saturate(distance(p, uv) * 8);
}
```

Give the walk a bound the compiler can count — at most so many steps, leaving early with `break` — and it may do far more each round, as its rounds are known:

```hlsl shot=limits-walk feed="Height=fractal-noise-2d"
[Node("Downhill Walk", Category = "Examples", Description = "How far each pixel walks downhill before the ground is flat.")]

[Input("Height")] Texture2D<float> Height;
[Param("Steps", 1, 256)] int Steps = 64;

[Output("Out")] float Main(float2 uv) {
    float2 p = uv;
    float2 e = float2(TexelSize, 0);
    float2 n = float2(0, TexelSize);
    for (int i = 0; i < Steps; i++) {
        float left = Height.Sample(p - e) + Height.Sample(p - e - n) + Height.Sample(p - e + n);
        float right = Height.Sample(p + e) + Height.Sample(p + e - n) + Height.Sample(p + e + n);
        float2 g = float2(right - left, Height.Sample(p + n) - Height.Sample(p - n));
        if (length(g) < 0.001) break;
        p -= normalize(g) * TexelSize;
    }
    return saturate(distance(p, uv) * 8);
}
```

![Downhill Walk, fed a noise: dark in the hollows, brighter on the slopes far above them](/img/guide/custom-nodes/limits-walk.png)

A node whose loops ran out while you edit says so with a warning, on the node and in its Properties: `Its loops ran out of their 4096 steps a pixel and stopped early, so part of the image may be unfinished. Shorten the loops, or lower the settings that bound them.` In a bake, the loops stop just the same, without a word: a bake shows no node's warnings. Give a loop a bound the compiler can count where you can — a `for` up to a setting is both safe and counted.

## Other limits {#other-limits}

| Limit | Where it is said |
| --- | --- |
| A pass repeats at most **256** times, however many its `Repeat` asks for; fewer than 1 counts as 1. | Held as the node runs; a `Repeat` written out below 1 is an error. |
| Brackets, blocks and operators nest at most **256** levels deep. | `This is nested more than 256 levels deep` |
| The GPU builds statements nested **127** levels deep: a block is one level, and an `if`, a loop or a `case` two. In practice 40 `if`s or loops inside one another, or 60 `if`s without braces. | `This is nested deeper than the GPU builds: …` |
| The GPU reads brackets, blocks and operators in a row **128** levels deep: `a + b + c` counts each `+`, and a sign or a `!` counts twice. A sum or product of about 120 terms in one expression is the most; a longer one is split over several statements (`s += …;`). | `This is deeper than the GPU reads: …` |
| A function takes at most **255** parameters, and a pass reads at most **251** settings and images — its own and those of the functions it calls. | `‹name› takes ‹n› parameters; …` / `‹name› reads ‹n› settings and images, …` |
| A pass reads at once at most as many images as the graphics card binds in one pass: **16** on every card, more on most (32 on many). A node that must work on every card reads no more than 16 in any one pass. | Warned of as it is written, past 16; said as the node runs on a card that binds fewer: `This reads ‹n› images in one pass, and this graphics card takes ‹m› at most` |
| An array holds at most **65535** elements, and a value kept in a function — a variable, a parameter, what is returned — at most **32768** bytes: 8192 `float`s, 4096 `float2`, 2048 `float3` or `float4`. A `static const` array may be larger while it is read only by indexes written out. | `An array holds at most 65535 elements` / `‹name› would take ‹n› bytes, …` / `This array takes ‹n› bytes, …` |
| Whole numbers are **32 bits**: `int` from −2147483648 to 2147483647, `uint` up to 4294967295. Floats are 32-bit, up to about 3.4 × 10³⁸. | Numbers written past them are errors; arithmetic known before the node runs past the largest float is an error; whole-number arithmetic wraps round. |
| A gradient setting is read by at most **12** stops, and a curve by **16** points. | See [Gradients and curves](syntax.md#drawn). |
| Arrays of arrays go at most **6** deep. | `Arrays go at most 6 deep, one inside another` |
| An array has a fixed size of 1 or more, known when the node compiles. | `An array’s size is a whole number written out, or a static const one` |
| A custom node's keywords can be set in **64** ways together. | `A custom node’s keywords can be set in 64 ways together at most, …` |
| An image is a `Texture2D` of one to four floats, read by its methods. | See [Reading images](functions.md#reading-images). |
| The buffers of a [material shader](material-shaders.md#buffers), or of a [render effect](render-effects.md#buffers), take **16 MB** together, and a `[Compute]` function is run for **1,048,576** places. | `The buffers of this ‹shader or effect› take ‹n› MB together, …` / `‹name› is run for ‹n› places, …` |
| A file too large or too deeply built to read is refused as a whole. | `This node is too large or too deeply built to read` |

## Performance {#performance}

A node's time is, roughly, the number of pixels times what each pixel does, times the number of passes and rounds. Ways to spend less of it:

- **Read fewer pixels.** Reads are the dearest thing a node does. A square blur of radius `r` reads (2r + 1)² pixels a pixel; two passes, across then down, read 2(2r + 1).
- **Read nearby pixels.** Pixels that run together reading neighbouring places is what the GPU does fastest; every pixel reading somewhere else far away is many times slower, more so in images larger than 4096 × 4096.
- **Use `SamplePoint` or `Load` for exact values** — positions, ids, flags kept in a pass. `Sample` reads four pixels and blends them, which a value that must not blend does not want.
- **Repeat fewer rounds.** Each round of a repeating pass is a full pass over the image. A jump flood ([Distance from a mask](examples.md#distance)) needs about as many rounds as there are doublings in the image's width: 13 for 8192.
- **Leave outputs unwired.** Outputs nothing reads, and passes only they read, are not drawn.
- **Keep loops counted.** A loop the compiler counts is sized to what it does; one it cannot count is budgeted at 4096 rounds, and its pass is drawn in smaller bands to stay safe.

A pass with loops is drawn a band at a time, each band sized by the most work a pixel of it can do, so that no single piece of GPU work runs long enough for the driver to reset it; past 4096 × 4096 the bands are finer still, as reads far apart are slower there. Measured on a laptop GPU, no band of a node at the work limit held the GPU for more than about a quarter of a second, even with every pixel reading somewhere else in the image — well inside the two seconds after which the driver resets. The price is time: a pass whose every pixel does that much takes seconds at 2048 × 2048, and from a quarter of an hour to hours in an 8192 × 8192 bake.
