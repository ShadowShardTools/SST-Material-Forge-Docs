---
title: Sharing code
description: Functions, structs, settings and values kept in one place and used by many custom nodes, render effects and material shaders — shared code, #include and #define.
sidebar_position: 14
---

A function you are pleased with is soon wanted in a second source. Instead of pasting it there, keep it as **shared code**: a source of its own that custom nodes, [render effects](./render-effects.md) and [material shaders](./material-shaders.md) include by its name. Change it once, and everything that includes it is compiled again.

## Making some {#making}

1. Right-click a package in the Explorer, or its **Shared Code** folder, and choose **New** › **Shared code**. It is called **New Code**; press <kbd>F2</kbd> to give it a name.
2. Right-click it and choose **Edit source**. It starts with two functions that work, to change or to replace.

```hlsl shared=Waves
#define TURN 6.28318530718

// A wave from 0 to 1, so many of them across the image.
float wave(float x, float count)
{
    return 0.5 + 0.5 * sin(x * count * TURN);
}
```

It can hold whatever stands outside an output or a pass in any source: functions, `struct`s, `static const` values, `#define`s, [keywords](./keywords.md), and inputs and settings too. It makes nothing by itself, so it has no `[Node]`, `[Effect]` or `[Shader]` heading.

## Including it {#include}

```hlsl part
#include "Waves"

[Param("Count", 1, 32)] int Count = 6;

[Output("Out")] float Main(float2 uv)
{
    return wave(uv.x, Count) * wave(uv.y, Count);
}
```

- The name in quotes is the one the Explorer shows. `#include "Waves.sstmfsc"`, as its file is called, is the same.
- `#include` stands on a line of its own, above what uses the code: it puts the code there. An `#if` can let it in or leave it out.
- Shared code can include other shared code. Each is there once, however many times it is asked for.
- A setting or an input in shared code becomes one of whatever includes it.
- The code is looked for in the package of what includes it first, then in the project's other packages. So two packages can each have a **Waves** of their own.

Shared code is checked as you write it, and so is everything that includes it. A mistake in it is told in both places; in a source that includes it, at the `#include`, as `In Waves, line 6: …`. While there is one, whatever includes it goes on drawing with the last version that worked.

Shared code has to make sense alone: a function it calls is its own, a built-in one, or one of the code it includes. It can read `Resolution` and the other built-in values, and `Frame`, `Surface` and `Light`, which are there only in an effect or a material shader: included anywhere else, code that reads them is an error there.

### If its name changes {#renaming}

A source asks for shared code by name, so after renaming it, change the `#include`s too. Until then those sources say `There is no shared code called ‹name› in the project`, and go on with the last version that worked.

## Names that stand for something {#define}

`#define` gives a name something to stand for. Wherever the name comes up below that line, what it stands for is read in its place:

```hlsl body
#define SAMPLES 8
#define SQUARED(x) ((x) * (x))
float total = 0;
for (int i = 0; i < SAMPLES; i++) total += SQUARED(uv.x - i / float(SAMPLES));
```

- With a parenthesis right after the name, it takes values, as `SQUARED` does. Put parentheses round each value and round the whole: without them `SQUARED(a + b)` would be read as `a + b * a + b`.
- It ends with the line. A `\` at the end of a line carries it on to the next.
- `#undef NAME` ends it. A name can be defined again only after that, or as the same thing.
- `#if` can ask of it: `#if SAMPLES > 4`, `#ifdef SAMPLES`. A `#define` with nothing after the name is there to be asked for with `#ifdef`.
- `#` and `##`, which make text of a name or join two, are left out.

A `static const` is the better choice for a value, and a function for a sum: each has a type, so a mistake is told where it is made. `#define` is for what those cannot do — a name for a piece of code — and for code brought from elsewhere that uses it.

## Taking it along {#files}

- **Export package…** and saving a material, a node or a prefab to the [asset library](../panels/asset-library.md) take the shared code that is used with them.
- **Save to Asset Library** on a custom node, an effect or a shader keeps the shared code it includes beside it, where your library has none of the name. Using one from the library brings the shared code into the project the same way: what the project has by that name already is used as it is.
- **Export code…** in its right-click menu writes a `.sstmfsc` file, a plain text file, and **Import files…** reads one. **Export node…** and the like write the one source: export the shared code it includes too.
- A [plugin](../../how-to/write-a-plugin.md#brings) can bring `.sstmfsc` files beside its nodes and effects.

An effect written in [WGSL](./render-effects.md#wgsl) has `#if` and its kin only: no `#include` and no `#define`.
