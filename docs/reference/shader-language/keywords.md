---
title: Keywords
description: Settings a shader is built again for — declaring them, leaving code out with #if, setting them for one material or for a whole render profile, and what they cost.
sidebar_position: 14
---

A setting such as `[Toggle]` is read as the shader runs: both sides of an `if` are in the shader, and whatever they need — passes, images, settings — is there whichever side is taken. A **keyword** is a setting the source is compiled again for. `#if` leaves out what the keyword does not ask for, so a feature that is switched off costs nothing: its code is not in the shader, its passes are not drawn, and its settings are gone from Properties.

Keywords work in [render effects](./render-effects.md), [material shaders](./material-shaders.md) and custom nodes, and in [effects built from nodes](./visual-graphs.md#keywords).

```hlsl effect
[Effect("Painted Edges", Over = "Picture")]
[Keyword("Outline")] bool Outline = true;
[Keyword("Quality", "Low", "High")] int Quality = 1;

[Param("Softness", 0, 4)] float Softness = 1;
#if Outline
[Color("Outline Color")] float3 OutlineColor = float3(0, 0, 0);
#endif

[Output] float3 Main(float2 uv)
{
#if Quality == "High"
    static const int REACH = 3;
#else
    static const int REACH = 1;
#endif
    float3 sum = 0;
    float count = 0;
    for (int y = -REACH; y <= REACH; y++)
        for (int x = -REACH; x <= REACH; x++)
        {
            sum += Frame.Color.Sample(uv + float2(x, y) * TexelStep * Softness).rgb;
            count += 1;
        }
    float3 color = sum / count;
#if Outline
    float3 there = Frame.Color.Sample(uv + TexelStep).rgb;
    color = lerp(color, OutlineColor, saturate(length(there - Frame.Color.Sample(uv).rgb) * 4));
#endif
    return color;
}
```

With **Outline** off, *Outline Color* is not in Properties, and nothing of the outline is in the shader.

## Declaring one {#declaring}

| Written | Is |
| --- | --- |
| `[Keyword("Label")] bool Name = false;` | On or off: a checkbox |
| `[Keyword("Label", "First", "Second", …)] int Name = 0;` | One of several choices, at least two: a dropdown |

- What it starts as is written out: `true`, `false`, or the number of a choice, counting from 0.
- `Group = "Heading"` lists it under that heading, as any setting.
- `Global = true` hands it to the render profile (see [Global keywords](#global)).
- Declare it above the first `#if` that asks for it.

The code can also read a keyword as a value, `if (Outline)` or `Quality * 2`: a constant of the shader as it is built.

## Leaving code out {#if}

Each directive stands on a line of its own, which starts with `#`:

| Line | Lets in what follows it |
| --- | --- |
| `#if` *condition* | where the condition holds |
| `#elif` *condition* | where none of the conditions before it held and this one does |
| `#else` | where none of them held |
| `#endif` | — ends what the `#if` opened |
| `#ifdef Name`, `#ifndef Name` | where there is, or is not, a keyword or a [`#define`](./sharing-code.md#define) of this name |

A condition asks of keywords, of names given a number by `#define`, and of whole numbers, with `!`, `&&`, `||`, `==`, `!=`, `<`, `>`, `<=`, `>=`, `+`, `-`, `*` and parentheses. A choice is asked for by its name or by its number: `Quality == "High"` and `Quality == 1` are the same here, and `Quality >= 1` holds for High and all after it. `defined(Name)` is what `#ifdef` asks. A `\` at the end of a line carries it on to the next.

`#if` can stand anywhere, around whole declarations or inside a function, and one inside another. What it leaves out is not read at all, so it need not make sense while it is out — but the editor compiles a source for the other settings of its keywords too, and tells you of a mistake in any of them, with the setting it was found under: `… (with Outline on)`.

### Where it cannot stand {#if-limits}

- A `[Map]` of a material shader cannot be under a keyword: it is an output of every material of the shader's profile, however each sets its keywords. Declare it outside, and read it inside.
- In an effect written in [WGSL](./render-effects.md#wgsl), `#if` works both in the head and in the code after it, and each line that starts with `#` must be one of the lines above: there is no `#include` and no `#define`. A keyword is a `const` of the module there, by its own name and not in `settings`.

## Setting them {#setting}

A keyword shows among the settings of whatever uses the source, and is set there:

| Source | Where its keywords are set |
| --- | --- |
| Render effect | Under the effect, in the [render profile](../properties/render-profile.md#effects): once for each time it is used |
| Material shader | In each material that uses it |
| Custom node | In each node, in Properties. A keyword has no port, as nothing wired in can build a shader again |

A keyword in [shared code](./sharing-code.md) is one of whatever includes it.

An input, an output or a setting of a custom node that is under an `#if` is there while its keyword lets it in. A wire to a port that goes stays, and works again when the port is back.

### Global keywords {#global}

```hlsl effect
[Effect("Film Glow", Over = "Light")]
[Keyword("Quality", "Low", "Medium", "High", Global = true)] int Quality = 1;

[Output] float3 Main(float2 uv)
{
    float3 color = Frame.Color.Sample(uv).rgb;
#if Quality >= 1
    color += Frame.Color.Sample(uv + TexelStep * 2).rgb * 0.1;
#endif
#if Quality == "High"
    color += Frame.Color.Sample(uv - TexelStep * 2).rgb * 0.1;
#endif
    return color;
}
```

A global keyword is set once, under [Keywords](../properties/render-profile.md#keywords) in the render profile, for every render effect and material shader that declares one of its name. That is the way to one **Quality** setting for a whole look: declare it with the same choices in each source. A custom node cannot have one: a material's maps are made once, for no profile in particular.

## What they cost {#cost}

Each combination a view uses is a shader of its own, compiled the first time it is asked for and kept from then on, so going back to it is instant. Only the combinations in use are built for the graphics card, however many there could be. While a new one is being built, the last picture stays.

- Use a keyword for what leaves something out: a feature, a quality step, another way of working. Use `[Toggle]` or `[Option]` for a choice between two values, which costs nothing to have both of.
- A custom node's keywords can be set in 64 ways together at most: six checkboxes, or three choices of four.
- A source with more than 16 ways has each keyword checked for mistakes on its own, not every combination.
