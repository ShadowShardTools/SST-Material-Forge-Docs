---
title: Saying what a surface is made of
description: A material shader that gives layers — matte, gloss, metal, coat, fuzz, glass, flesh, glow — in place of a color, and leaves the lighting of them to each view.
sidebar_position: 13
---

A [material shader](material-shaders.md) can do its work in one of two ways. It can work out the light that leaves a point itself, and return a color: that is how a drawing or a hologram is made. Or it can say what the surface **is made of**, and leave the light to the view: a matte body under a clear gloss, a coat over metal, a fuzz over cloth. A `[Fragment]` function that does so returns a `Layer`:

```hlsl shader
[Shader("Glazed Clay", Description = "Clay under a clear glaze.")]

[Map("Clay", Holds = "Color")] float3 Clay = float3(0.5, 0.25, 0.15);
[Map("Normal", Holds = "Normal")] float3 Normal;
[Map("Glaze")] float Glaze = 1;
[Param("Glaze Roughness", 0, 1)] float Roughness = 0.1;

[Fragment] Layer Draw() {
    Layer clay = matte(Clay, 0.8, Normal);
    Layer glaze = gloss(Roughness, Point.Normal);
    return cover(glaze * Glaze, clay);
}
```

There are no lights in it. The **Raster** view lights the layers by the scene's lights, the environment and the probes, area lights as the areas they are; the **Ray Traced** view follows rays through them. Both make the same surface of it, and it keeps its energy: what the glaze mirrors does not reach the clay.

The surfaces of the app's own profiles can be said so too. Choose **New** › **Material shader** › **Flat Color**, **Simple PBR** or **OpenPBR** to have such a source, to read or to change.

## What a layer can be {#kinds}

Each of these makes a layer of one kind. What stands after `=` is what a value is when it is left out; `normal` is the way the mesh faces unless it is given.

| Function | What it is |
| --- | --- |
| `matte(color, roughness = 0, normal)` | Light goes in and comes out on all sides, in the color: paper, plaster, paint. A roughness makes it flatter and brighter at the edge, as clay is. |
| `gloss(roughness, normal, ior = 1.5)` | Light mirrored off the top of something clear, as glass, water or varnish: little of it seen straight on, all of it from the side. `ior` is its index of refraction: 1.33 for water, 1.5 for most plastics and glass. |
| `shine(color, roughness, normal)` | Light mirrored in a color, which is what is mirrored seen straight on; from the side it goes to white. What Simple PBR has for both metals and the rest. |
| `metal(color, roughness, normal, edge = 1)` | A metal of that color. `edge` tints it where it turns away from the eye. |
| `coat(color, roughness, normal, ior = 1.5, darkening = 1)` | A clear gloss that colors what is below it, by how far light goes through it: lacquer, varnish, tinted glaze. What is below a coat is darker, as light is sent down again from within; `darkening` says how much of that there is. |
| `fuzz(color, roughness, normal)` | Fine fibers that stand up from the surface, and catch the light from the side: velvet, dust, a peach. |
| `glass(color, roughness = 0, normal, ior = 1.5, depth = 0)` | What is seen through something clear and solid: glass, water, a gem. See [Glass and flesh](#bodies). |
| `body(color, radius, roughness = 0.3, normal, ior = 1.5, onward = 0)` | Something light goes into and wanders about in before it comes out near by: skin, wax, marble, milk. See [Glass and flesh](#bodies). |
| `pane(color, roughness = 0, normal, ior = 1.5)` | What is seen through a clear sheet that is thin: a window, a soap bubble, a plastic bag. Nothing is bent by it. |
| `leaf(color, onward = 0.5, roughness = 0, normal)` | A thin sheet that light shines through: a leaf, paper, a lampshade. `onward` is how much of the light goes on to the far side rather than back. |
| `glow(color)` | Light of its own, in the units of the scene, as the Emission of a material: it lights what is around it. |
| `plain(color)` | A color shown as it is, whatever light there is and however the camera is exposed. |

A roughness runs from 0, as smooth as a mirror, to 1.

Two functions change how a `gloss`, `shine`, `metal` or `coat` mirrors, and are written straight round it:

| Function | What it does |
| --- | --- |
| `stretch(gloss, amount, along)` | Stretches the highlight, as brushed metal does: `amount` from 0, round, to 1, and `along` the way it is stretched in the world: the way the maps run to the right unless it is given. A map that holds a [tangent](material-shaders.md#maps) gives one. |
| `film(gloss, thickness, ior = 1.4, weight = 1, above = 1, below = 0)` | Lays a thin film on it that shows the colors of a soap bubble or of oil on water. `thickness` is in micrometers: 0.1 to 1 show the most color. `above` and `below` are the indices of what is on either side of it; with 0, `below` is that of the gloss itself. |

```hlsl shader
[Shader("Tempered Steel", Description = "Brushed steel, blued by heat.")]

[Map("Heat")] float Heat = 0.6;
[Map("Roughness")] float Roughness = 0.35;
[Map("Brushing", Holds = "Tangent")] float3 Brushing;

[Fragment] Layer Draw() {
    float3 steel = float3(0.55, 0.53, 0.5);
    return film(stretch(metal(steel, Roughness), 0.7, Brushing), 0.05 + 0.25 * Heat, 2.4);
}
```

## Glass and flesh {#bodies}

`glass`, `body`, `pane` and `leaf` are what light does once it is past the top of a surface. The top itself is a `gloss` laid over them, with the same roughness and index:

```hlsl shader
[Shader("Amber", Description = "Clear resin, darker the deeper it is, cloudy in places.")]

[Map("Normal", Holds = "Normal")] float3 Normal;
[Map("Cloudiness")] float Cloudiness = 0.1;
[Param("Roughness", 0, 1)] float Roughness = 0.05;

[Fragment] Layer Draw() {
    Layer resin = cloud(glass(float3(0.9, 0.45, 0.08), Roughness, Normal, 1.54, 0.02), Cloudiness);
    return cover(gloss(Roughness, Normal, 1.54), resin);
}
```

- The `depth` of `glass` is how many meters of it light goes through to take on the color: thin parts stay clear, and thick ones are deep in color. With 0 the color is on the surface alone, however thick the glass.
- The `radius` of a `body` is how far light gets in it before it is scattered, in meters, for each of red, green and blue: about `float3(0.01, 0.005, 0.0025)` for something as soft as wax. Red that goes the furthest is what makes the edge of a shadow on skin red. `onward`, from -1 to 1, is how much light keeps its way as it is scattered.

Glass and bodies are for closed meshes, which have an inside. For a single sheet, take `pane` or `leaf`.

| Function | What it does |
| --- | --- |
| `cloud(glass, scatter, onward = 0)` | Scatters light on its way through a `glass` that has a depth, in the color `scatter`: milky glass, smoke, juice. |
| `disperse(glass, amount = 1, abbe = 20)` | Bends each color its own way, so a `glass` shows rainbows. `abbe` is its Abbe number: about 60 for window glass, 55 for diamond, and the lower it is, the more the colors part. |

`stretch` goes round `glass`, `body` and `pane` too, for a rough one brushed one way. Each of these is written straight round the call that makes the layer.

The **Ray Traced** view follows light through the inside as it goes. The **Raster** view shows what stands behind the glass in the picture, bent as through a slab of it 10 cm thick, and the environment where nothing does; its bodies are softened on the screen, where the render profile has that switched on.

## Putting layers together {#together}

| Written | What it makes |
| --- | --- |
| `cover(top, below)` | One laid over the other. What is below gets the light that the top one leaves. This is how layers go together where one lies on another. |
| `lerp(a, b, t)` | One passing into the other: `a` at 0, `b` at 1. For rust that eats into paint, or metal and not metal. |
| `a + b` | Both at once. Each sends on the light as if the other were not there, so more can leave the surface than came: right for a `glow`, and for parts that are made to share. |
| `layer * amount` | So much of the layer: half of a coat covers half as much. |
| `tint(layer, color)` | Its light in a color. What it lets through to what is below stays as it is. |
| `occlude(layer, visibility)` | The layer in a hollow, where only so much of what is round it is seen, from 0 to 1: what an Ambient Occlusion map says. It dims light from all round, not that of a lamp. |
| `fade(layer, opacity)` | So much of the surface there, and past the rest what is behind it. For a pass whose heading says `Blend = "Alpha"` (see [How a pass is drawn](material-shaders.md#heading)). |

A `Layer` is kept in a variable, given to a function and returned by one, as a number is, so a surface can be put together of parts with names:

```hlsl shader
[Shader("Old Car", Description = "Lacquered paint, rusty and dusty by its maps.")]

[Map("Paint", Holds = "Color")] float3 Paint = float3(0.5, 0.02, 0.02);
[Map("Normal", Holds = "Normal")] float3 Normal;
[Map("Rust")] float Rust = 0.3;
[Map("Dust")] float Dust = 0.2;
[Param("Flakes", 0, 1)] float Flakes = 0.4;

Layer Lacquered() {
    Layer paint = lerp(matte(Paint, 0, Normal), metal(Paint, 0.5, Normal), Flakes);
    return cover(coat(float3(1, 0.98, 0.95), 0.05), paint);
}

Layer Rusty() {
    float3 color = lerp(float3(0.2, 0.05, 0.02), float3(0.4, 0.15, 0.05), Rust);
    return cover(gloss(0.9, Normal), matte(color, 1, Normal));
}

[Fragment] Layer Draw() {
    Layer body = lerp(Lacquered(), Rusty(), smoothstep(0.4, 0.6, Rust));
    return cover(fuzz(float3(0.6, 0.55, 0.45), 0.8) * Dust, body);
}
```

`discard` and `clip` cut holes in a surface of layers as in any other.

## What it cannot do {#not}

- A function that returns a `Layer` reads no `Lights`, and does not call `ambientLight`, `reflectedLight` or `simplePbrLight`: the view lights what it returns. A shader of several [passes](material-shaders.md#passes) can have some that return a `Layer` and some that return a color, so an outline or a glow can be drawn round a surface of layers.
- A pass that is added to what is behind it, or multiplies it, returns a color. A surface of layers is there or not, or is there in part.
- A `Layer` is made of numbers, and no numbers are made of it: it has no color to read, and is not compared, kept in an array or put in a structure. Work out the numbers first.

## What layers cost {#cost}

Every kind of layer a shader names is worked out for each light at each point, so one with a coat, a fuzz and a film takes longer to draw than a matte. A point is made of 12 at most, and 2 of them coats, whichever way its `if`s go; a loop makes none, as how many there are must be known before it runs.

What `* 0` leaves out is still worked out. A layer that a whole material has or has not is best put behind a [keyword](keywords.md), with `When` on its maps, so that a material without it is not asked for them and costs nothing for it:

```hlsl shader
[Shader("Varnished Wood", Description = "Wood, with a varnish that can be left out.")]

[Map("Wood", Holds = "Color")] float3 Wood = float3(0.35, 0.2, 0.1);
[Map("Roughness")] float Roughness = 0.7;
[Keyword("Varnish")] bool VARNISH = true;
[Map("Varnish Color", Holds = "Color", When = VARNISH)] float3 VarnishColor = float3(1, 0.85, 0.6);

[Fragment] Layer Draw() {
    Layer wood = cover(gloss(Roughness), matte(Wood));
#if VARNISH
    wood = cover(coat(VarnishColor, 0.1), wood);
#endif
    return wood;
}
```
