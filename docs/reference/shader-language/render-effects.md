---
title: Writing your own render effects
description: Render effects, written in code, that rework what the 3D View shows — what they read of the frame and the camera, what they work over or stand in for, their passes and limits, and how a render profile draws with them.
sidebar_position: 11
---

A render effect is code that reworks the picture the 3D View draws: an outline around the model, a glow, a look no setting gives. It is written in the same language as a custom node and edited in the same **Code** panel. What differs is what it is for: a node draws an image in a graph, an effect is drawn over every frame of the cameras that use it. Effects are kept in the package's **Render Effects** folder, and one saved as a file is a `.sstmfre` file. An effect can also be [built from nodes](./visual-graphs.md), without writing any code.

```hlsl effect
[Effect("Edge Tint", Over = "Picture", Description = "Colors the picture toward its edges.")]

[Color("Tint")] float3 Tint = float3(0.1, 0.15, 0.4);
[Param("Amount", 0, 1)] float Amount = 0.5;

[Output] float3 Main(float2 uv) {
    float3 c = Frame.Color.Sample(uv).rgb;
    float edge = length(uv - 0.5) / length(float2(0.5, 0.5));
    return lerp(c, c * Tint, Amount * edge * edge);
}
```

## Making an effect {#making-an-effect}

1. Right-click **Render Effects** in the Explorer — or, while there is none, the package — and choose **New** › **Render effect**. A working effect, **New Effect**, is added. Right-click it and choose **Edit source** to open its code.
2. Open a render profile of your own — click it under **Render Profiles** in the Explorer — and, under **Render effects** in Properties, choose the effect in **Add**. Every camera shown through that look now draws with it.
3. Edit the code. Each pause in typing compiles it again, and the 3D View shows the result. While it does not compile, the last version that did keeps drawing.

The settings the code declares appear under the effect's name in the render profile, so one effect can be set differently in two looks. Effects are drawn from the top of the list down, each over what the one before it left. See [Render effects](../properties/render-profile.md#effects) for the rows.

The window **Add** opens also has the effects of [your asset library](../panels/asset-library.md) and those the plugins you run bring, on its **Asset Library** tab. One can be dropped on **Add** from the library or the Explorer as well. Using one of the library's copies it into the package's **Render Effects** folder, so the project looks the same on any machine.

A camera render and the command line draw the same effects as the 3D View. While the view shades plain — **Wireframe**, **Solid** or **Debug** — none are drawn.

## What an effect declares {#declaring}

A render effect's source starts with `[Effect]`, where a node's starts with `[Node]`.

| Part | What it says |
| --- | --- |
| `[Effect("Name", Over = "Light", Description = "…")]` | That this is an effect. Without a name it is called whatever its entry in the Explorer is. |
| `Over = "Light"` | It works over the light as rendered, before the camera's exposure, bloom and the look. Values have no upper limit: a lamp can be hundreds of times brighter than a wall. This is where it is when `Over` is left out. |
| `Over = "Picture"` | It works over the picture as shown, after tone mapping and grading, before anti-aliasing. Values run from 0 to 1, and past 1 on an HDR display. |
| `InPlaceOf = "Bloom"` | In place of `Over`: it is drawn instead of something of the frame's own. See [In place of a pass of the view's](#in-place-of). |
| `[Param]`, `[Color]`, `[Gradient]`, `[Curve]`, `[Toggle]`, `[Option]` | Its settings, as [a node's are](syntax.md#attributes). |
| `[Keyword]` | A setting it is compiled again for, so that `#if` can leave out what is switched off (see [Keywords](keywords.md)). |
| `[Pass]` | A step drawn for later functions to read, repeated or not, as [a node's passes are](../shader-language.md#passes). |
| `[Buffer]`, `[Compute]` | A list of numbers kept from frame to frame, and the functions that write to it: see [Keeping numbers from frame to frame](#keeping). |
| `[Output]` | The one function that gives what the effect leaves: a `float3` or a `float4`. |

An effect takes no `[Input]`: what it reads is the frame.

The output's color replaces the frame's. A `float3` leaves the frame's alpha — how much of the pixel is the scene, and not the camera's background — as it was; a `float4` sets it too. Light and color below 0 are taken as 0.

## What it reads of the frame {#frame}

`Frame` holds the images an effect can read, each with `Sample`, `SamplePoint` or `Load`:

| Image | What it holds |
| --- | --- |
| `Frame.Color` | The light, or the picture, as the effects before this one left it: a `float4`. |
| `Frame.Depth` | How far what the pixel shows is from the camera, in meters along the way it looks: a `float`. Where nothing is, the distance the camera sees to. |
| `Frame.Normal` | Which way the surface faces, in the world: a `float3` of length 1. Zero where nothing is. |
| `Frame.Roughness` | How rough the surface is: a `float` from 0, a mirror, to 1. 1 where nothing is. |
| `Frame.Occlusion` | How open the surface is to the light from all round, as the materials took it: a `float`, 1 where nothing near hides any. 1 everywhere while the look draws no ambient occlusion. |
| `Frame.Previous` | What this effect itself left in the frame before: a `float4`. In the first frame, and after a jump to another camera, it is what `Frame.Color` is. |

Depth, normals, roughness and occlusion are of the opaque surfaces and glass, and only the **Raster** view has them: an effect that reads any of them is left out of the **Ray Traced** view, and its rows in the render profile say so. Reading past the edge of the frame reads its mirror image.

`Resolution`, `ImageSize`, `TexelSize` and `TexelStep` are of the picture as it is drawn, so a distance in `TexelStep` is a number of pixels on the screen.

This one draws a dark line wherever the depth or the direction of the surface jumps between neighboring pixels:

```hlsl effect
[Effect("Outline", Over = "Picture", Description = "Lines along the model's edges.")]

[Color("Line")] float3 Line = float3(0.02, 0.02, 0.03);
[Param("Width", 1, 4)] float Width = 1;
[Param("Creases", 0, 1)] float Creases = 0.5;

float jump(float2 a, float2 b) {
    float near = min(Frame.Depth.SamplePoint(a), Frame.Depth.SamplePoint(b));
    float apart = abs(Frame.Depth.SamplePoint(a) - Frame.Depth.SamplePoint(b)) / max(near, 0.001);
    float turned = 1 - dot(Frame.Normal.SamplePoint(a), Frame.Normal.SamplePoint(b));
    return saturate(apart * 20) + saturate(turned * Creases);
}

[Output] float3 Main(float2 uv) {
    float2 across = float2(TexelStep.x * Width, 0);
    float2 down = float2(0, TexelStep.y * Width);
    float edge = saturate(jump(uv - across, uv + across) + jump(uv - down, uv + down));
    return lerp(Frame.Color.Sample(uv).rgb, Line, edge);
}
```

### Building on the frame before {#previous}

`Frame.Previous` lets an effect gather over time. This one leaves a fading trail behind whatever moves:

```hlsl effect
[Effect("Trails", Over = "Picture", Description = "What moves leaves a fading trail.")]

[Param("Length", 0, 0.98)] float Length = 0.8;

[Output] float3 Main(float2 uv) {
    return max(Frame.Color.Sample(uv).rgb, Frame.Previous.Sample(uv).rgb * Length);
}
```

## The camera and the time {#camera}

| Name | What it is |
| --- | --- |
| `Camera.Position` | Where the camera is in the world, in meters: a `float3`. |
| `Camera.Forward`, `Camera.Right`, `Camera.Up` | The ways it looks, and what is right and up in its picture: `float3`s of length 1, in the world. |
| `Camera.Slope` | How far right and up of the middle the picture's edges are for each meter ahead: a `float2`. |
| `Time` | Seconds since the view was opened: a `float`. |
| `FrameIndex` | Frames drawn since then: an `int`. |
| `Step` | Seconds since the frame before, a tenth at most: a `float`. What moves by it goes as fast on every computer. |

With the depth, they give the place in the world a pixel shows. This mist lies low over the ground, whichever way the camera looks:

```hlsl effect
[Effect("Ground Mist", Over = "Light", Description = "Mist that lies low over the ground.")]

[Color("Mist")] float3 Mist = float3(0.6, 0.65, 0.7);
[Param("Height", 0.01, 2)] float Height = 0.2;
[Param("Density", 0, 4)] float Density = 1;

float3 placeOf(float2 uv, float depth) {
    float2 side = float2(uv.x * 2 - 1, 1 - uv.y * 2) * Camera.Slope;
    return Camera.Position + (Camera.Forward + Camera.Right * side.x + Camera.Up * side.y) * depth;
}

[Output] float3 Main(float2 uv) {
    float depth = Frame.Depth.SamplePoint(uv);
    float low = exp(-max(placeOf(uv, depth).y, 0) / Height);
    return lerp(Frame.Color.Sample(uv).rgb, Mist, 1 - exp(-Density * low * depth));
}
```

A 3D View with nothing changing in it draws only a few frames a second. While it shows an effect that reads `Time`, `FrameIndex`, `Step` or `Frame.Previous`, or that works something out in every frame, it draws at full rate, so such an effect keeps the graphics card busy. In a camera render `Time`, `FrameIndex` and `Step` are 0, so a render comes out the same each time.

## In place of a pass of the view's {#in-place-of}

`InPlaceOf` has an effect drawn instead of something the view draws itself, whatever the render profile sets for that:

| Instead of | What the effect gives |
| --- | --- |
| `InPlaceOf = "Occlusion"` | The ambient occlusion: a `float`, 1 where nothing hides the light from all round, down to 0. The materials are lit by it. It is drawn before anything is lit, so it cannot read `Frame.Color` or `Frame.Occlusion`. Raster view only. |
| `InPlaceOf = "Bloom"` | The glow, which is added to the light: a `float3`. `Frame.Color` is the light. |
| `InPlaceOf = "Look"` | The picture as shown, from 0 to 1, in place of tone mapping, grading and the color LUT: a `float3`. `Frame.Color` is the light as the camera exposes it, with bloom and vignette. |

One effect can stand in for each. With several for the same in one render profile, the last is drawn. The camera's background color is laid under a look afterward, as it was picked.

This look prints the picture in two inks, with a dark one for the shadows:

```hlsl effect
[Effect("Two Inks", InPlaceOf = "Look", Description = "The picture in two inks on paper.")]

[Color("Paper")] float3 Paper = float3(0.95, 0.92, 0.85);
[Color("Ink")] float3 Ink = float3(0.85, 0.35, 0.25);
[Color("Dark ink")] float3 DarkInk = float3(0.1, 0.12, 0.25);
[Param("Softness", 0.001, 0.2)] float Softness = 0.02;

[Output] float3 Main(float2 uv) {
    float light = dot(Frame.Color.Sample(uv).rgb, float3(0.2126, 0.7152, 0.0722));
    float shown = sqrt(light / (light + 0.5));
    float3 inked = lerp(Ink, Paper, smoothstep(0.55 - Softness, 0.55 + Softness, shown));
    return lerp(DarkInk, inked, smoothstep(0.25 - Softness, 0.25 + Softness, shown));
}
```

## Working in steps {#steps}

A wide blur is cheap in two passes, one along each side, where one pass would read the square of as many pixels. This glow keeps what is brighter than a threshold, blurs it across and then down, and adds it back:

```hlsl effect
[Effect("Soft Glow", Over = "Light", Description = "Bright light spreads into what is around it.")]

[Param("Threshold", 0, 10)] float Threshold = 1;
[Param("Radius", 1, 16)] int Radius = 8;
[Param("Amount", 0, 1)] float Amount = 0.3;

float weight(int i) { return exp(-4.0 * i * i / float(Radius * Radius)); }

[Pass] float3 Bright(float2 uv) {
    float3 c = Frame.Color.Sample(uv).rgb;
    float light = max(c.r, max(c.g, c.b));
    return c * saturate((light - Threshold) / max(light, 0.0001));
}

[Pass] float3 Across(float2 uv) {
    float3 sum = 0;
    float total = 0;
    for (int i = -Radius; i <= Radius; i++) {
        sum += weight(i) * Bright.Sample(uv + float2(TexelStep.x * i, 0));
        total += weight(i);
    }
    return sum / total;
}

[Pass] float3 Down(float2 uv) {
    float3 sum = 0;
    float total = 0;
    for (int i = -Radius; i <= Radius; i++) {
        sum += weight(i) * Across.Sample(uv + float2(0, TexelStep.y * i));
        total += weight(i);
    }
    return sum / total;
}

[Output] float3 Main(float2 uv) {
    return Frame.Color.Sample(uv).rgb + Down.Sample(uv) * Amount;
}
```

The light an effect over the light reads is already near the camera's exposure, so a threshold of 1 is about where a surface starts to look white.

### Smaller passes {#pass-size}

A pass whose result is soft anyway can be drawn smaller than the picture. `[Pass(Size = "Half")]` draws a quarter of the pixels and `[Pass(Size = "Quarter")]` a sixteenth, and each reads for as many fewer. The glow above looks the same with its three passes at half size, for a quarter of the work. This one lays a blurred picture over the sharp one:

```hlsl effect
[Effect("Soft Focus", Over = "Picture")]

[Param("Amount", 0, 1)] float Amount = 0.4;

[Pass(Size = "Half")] float3 Soft(float2 uv) {
    float3 sum = 0;
    for (int y = -3; y <= 3; y++)
        for (int x = -3; x <= 3; x++)
            sum += Frame.Color.Sample(uv + TexelStep * float2(x, y)).rgb;
    return sum / 49;
}

[Output] float3 Main(float2 uv) {
    return lerp(Frame.Color.Sample(uv).rgb, Soft.Sample(uv), Amount);
}
```

- What reads a smaller pass needs no change: `Bright.Sample(uv)` is smooth between its pixels.
- In a pass, `ImageSize` and `TexelStep` are those of the image it draws. A step of `TexelStep` at half size is two pixels of the picture, so halve a radius counted in steps.
- The `[Output]` is always as large as the picture, and so are a node's passes.

## Keeping numbers from frame to frame {#keeping}

A pass gives one color for each pixel. What is not a picture — how bright the whole frame is, how many pixels there are of each shade, where a thousand sparks are — goes in a **buffer**: a list of numbers that is still there in the next frame. `[Compute]` functions write to it, and every pass can read it. This effect counts the pixels of each brightness, finds the darkest and the brightest of them, and stretches the picture between the two:

```hlsl effect
[Effect("Auto Levels", Over = "Picture", Description = "Stretches the picture from its darkest to its brightest, easing over as they change.")]

[Param("Amount", 0, 1)] float Amount = 1;
[Param("Speed", 0.5, 10)] float Speed = 3;

// How many pixels there are of each brightness, the darkest first.
[Buffer(Count = 64)] RWStructuredBuffer<uint> Bins;
// The darkest and the brightest, as the picture is stretched now.
[Buffer(Count = 1)] RWStructuredBuffer<float2> Ends;

[Compute(Count = 64)] void Clear(int i) {
    Bins[i] = 0;
}

[Pass(Size = "Quarter")] float Bright(float2 uv) {
    return dot(Frame.Color.Sample(uv).rgb, float3(0.2126, 0.7152, 0.0722));
}

[Compute(Size = "Quarter")] void Tally(int2 at) {
    InterlockedAdd(Bins[(int)(saturate(Bright.Load(int3(at, 0))) * 63)], 1);
}

[Compute(Count = 1)] void Ease(int i) {
    float all = 0;
    for (int bin = 0; bin < 64; bin++) all += Bins[bin];
    // One pixel in a hundred may be darker, and one brighter.
    float2 ends = 0;
    float passed = 0;
    for (int bin = 0; bin < 64; bin++) {
        if (passed <= all * 0.01) ends.x = bin / 63.0;
        if (passed <= all * 0.99) ends.y = (bin + 1) / 63.0;
        passed += Bins[bin];
    }
    // Nothing is kept yet in the first frame: there is nothing to ease from.
    bool isFirst = Ends[0].y == 0;
    Ends[0] = isFirst ? ends : lerp(Ends[0], ends, 1 - exp(-Speed * Step));
}

[Output] float3 Main(float2 uv) {
    float3 c = Frame.Color.Sample(uv).rgb;
    float2 ends = Ends[0];
    return lerp(c, saturate((c - ends.x) / max(ends.y - ends.x, 0.05)), Amount);
}
```

Such an effect needs no one's leave to be drawn, as one [written in WGSL](#wgsl) does: what it does is counted, and what it writes stays in its buffers.

### Buffers {#buffers}

`[Buffer(Count = n)]` stands before a `RWStructuredBuffer` and says how many it holds: numbers, vectors, matrices or a [struct](syntax.md#structs) of those. They are those of [material shaders](material-shaders.md#buffers), under the same rules: all 0 to begin with, 0 past their ends, and 16 MB together at most. `Bins[i]` is one of them, counted from 0.

Each 3D View has buffers of its own, and so has each place in the list of a render profile: the same effect listed twice counts twice. They are not saved. They begin anew as the project is opened, as the effect is switched on or moved in the list, and as its `[Compute]` functions are written anew. A setting that is changed changes only what is worked out from then on.

In a camera render they begin anew in every frame it is made of, so that it comes out the same each time: it shows what one frame makes of them.

### Compute functions {#compute}

A `[Compute]` function draws nothing. It is run many times over, handed a number of its own each time, and writes to buffers. How many times, its heading says:

| In the heading | How often it is run in a frame |
| --- | --- |
| `Count = 64` | 64 times, for an `int` from 0 to 63. `Count = int2(w, h)` counts across and down, for an `int2`, and `int3` three ways. 1,048,576 times at most. |
| `Size = "Full"`, `"Half"` or `"Quarter"` | Once for every pixel of a picture of that size, as [a pass](#pass-size) draws one, for an `int2`: the pixel, as `Load` takes it. |
| `At = "Start"` | Beside either: in the first frame alone, to set out what is there at first. |

- It has its place among the passes, as it is written. It reads the passes above it, and the passes below read what it wrote. A pass above it reads what is left from the frame before.
- So it is with other `[Compute]` functions: each finds what those above it wrote. The `[Output]` is the last of all, so write none below it.
- All the places of one function are worked out side by side, in no order. Where several may write to one place, as when pixels are counted, add with [`InterlockedAdd`](material-shaders.md#interlocked). [Wave functions](material-shaders.md#waves) work here too.
- It reads `Frame`, the settings, `Camera`, `Time` and `Step`. `ImageSize` and `TexelStep` are of the picture whose pixels it is run for, or else of the whole frame. The middle of the pixel `at` is `(at + 0.5) * TexelStep`.
- It returns nothing, and `return` ends it for its place.

`Step` is how long the last frame took. In a material shader it is always a sixtieth of a second, as a shader's buffers are brought on 60 times a second and an effect's once a frame.

## Limits {#limits}

An effect is drawn with every frame, so it may do less work than a node: together, its passes may do the work of 512 image reads for one pixel, a repeating pass counted as many times as it can repeat and a [smaller pass](#pass-size) by its share of the pixels. A [`[Compute]` function](#compute) with a `Size` counts as such a pass does, and one with a `Count` by how many places that is beside the pixels of a picture of 1920 × 1080. The compiler counts each loop at the most its bounds allow, a setting at the top of its range, and refuses an effect that could go past the limit:

```hlsl effect error='This effect could do the work of 2,438 image reads for one pixel, and an effect may do 512, as it is drawn every frame: shorten its loops, end them on a number or a setting, lower what a setting they end on goes up to, or draw a pass smaller with Size = "Half"'
[Effect("Too Wide")]

[Output] float3 Main(float2 uv) {
    float3 sum = 0;
    for (int i = 0; i < 2000; i++) sum += Frame.Color.Sample(uv + TexelStep * i).rgb;
    return sum / 2000;
}
```

A loop that ends on what an image holds has no bound the compiler can count, so it counts as all 4096 rounds a pixel may take. Make effects narrow, prefer two passes to one wide loop, and draw what is soft at half size; [Limits and performance](limits.md) says what each kind of work costs.

## Effects written in WGSL {#wgsl}

WGSL is the graphics card's own language. An effect can be written in it where this language does not reach: a picture written out of order, workgroups with memory of their own, up to 64 MB to work in. Most effects need none of that and are shorter, checked and safe as above; counts and lists that all the pixels add to are [buffers](#keeping).

The source is a WGSL module, in a `.sstmfre` file as any other effect, whose first comment is the effect's head. The head is written as the declarations above are: `[Effect]`, then the settings, then any `[Memory]`. Each `@compute` and `@fragment` function after it is one pass, drawn in the order they are written, and the last one gives what the effect leaves. This one stretches the picture from its darkest to its brightest pixel:

```hlsl effect
/*
[Effect("Full Range", Over = "Picture", Description = "Stretches the picture from its darkest to its brightest.")]
[Param("Amount", 0, 1)] float Amount = 0.5;
[Memory(2)] uint Ends;
*/

fn brightness(color: vec3f) -> f32 {
  return clamp(dot(color, vec3f(0.2126, 0.7152, 0.0722)), 0.0, 1.0);
}

@compute @workgroup_size(8, 8)
fn measure(@builtin(global_invocation_id) id: vec3u) {
  if (any(id.xy >= textureDimensions(frameColor))) { return; }
  let seen = u32(brightness(textureLoad(frameColor, id.xy, 0).rgb) * 1000.0);
  atomicMax(&Ends[0], 1000u - seen);
  atomicMax(&Ends[1], seen);
}

@fragment
fn stretch(@builtin(position) at: vec4f) -> @location(0) vec4f {
  let seen = textureLoad(frameColor, vec2i(at.xy), 0);
  let darkest = 1.0 - f32(atomicLoad(&Ends[0])) / 1000.0;
  let brightest = f32(atomicLoad(&Ends[1])) / 1000.0;
  let stretched = (seen.rgb - darkest) / max(brightest - darkest, 0.001);
  return vec4f(mix(seen.rgb, stretched, settings.Amount), seen.a);
}
```

These names are declared for you; declare none of them, and no `@group` or `@binding`:

| Name | What it is |
| --- | --- |
| `settings` | The settings of the head by their names: `settings.Amount`. A toggle is a `u32`, 0 or 1; an option an `i32`, its place in the list. A [keyword](keywords.md) is not here but a `const` of its own name, a `bool` or an `i32`. |
| `frameColor`, `frameDepth`, `frameNormal`, `frameRoughness`, `frameOcclusion`, `framePrevious` | What `Frame` holds, as `texture_2d<f32>`. Read `frameDepth` with `textureLoad`: it cannot be sampled. |
| `frameView` | The camera and the time: `frameView.cameraPosition`, `cameraForward`, `cameraRight`, `cameraUp`, `cameraSlope`, `time`, `frameIndex` and `step`. |
| `frameSampler` | A sampler that blends neighboring pixels, for `textureSampleLevel`. |
| `written` | What a compute pass writes: `textureStore(written, id.xy, color)`. |
| *a pass's name* `Texture` | What an earlier pass drew or wrote: `measureTexture` for the pass `measure`. |
| *a memory's name* | An array of so many values that the passes of one frame share, zero as the frame starts. `[Memory(256)]` can be of `uint` and `int`, which many pixels at once can add to with `atomicAdd`, and of `float`, `float2` and `float4`. All of an effect's together hold at most 64 MB. |

A pass covers the whole picture: a `@fragment` function is given its pixel as `@builtin(position)`, and a `@compute` function runs in workgroups that cover the picture, their size given in numbers. The graphics card's own compiler checks the code, and what it has against it is listed in the Code panel by line and column.

### Allowing one {#allow-wgsl}

The editor counts how much work an effect in its own language does, and refuses one that is too slow. It cannot do that for WGSL, and a shader that takes too long makes the driver stop the graphics card. So an effect written in WGSL is drawn only where you allow it:

- One in a project, whoever wrote it, is drawn once you press **Allow** under its name in the render profile. This is kept for this computer, by the code itself: the same effect is then drawn in every project, and one whose code was changed by someone else asks again. Your own edits in the Code panel stay allowed.
- One a plugin brings is drawn while that plugin runs, if you gave it the permission as you installed it. Without the plugin, its copy in the project asks as any other.
- If the graphics card stops while one is drawn, it is left out until you allow it again. The message that tells you names it.
- The command line draws those allowed in the editor on the same computer. [`--allow-wgsl`](../commands/render.md) draws the others for one run.
