---
title: Writing your own material shaders
description: Shaders written in code that change a material’s maps where it is shown and say how it takes the lights of the scene — what they read, what stays as it is, and how a material is given one.
sidebar_position: 12
---

A material shader is code that says how a surface looks under a light: in steps like a drawing, soft like cloth, or in colors no real surface has. It can also change the material's maps by where the surface is and how it is turned, as snow lies on whatever faces up. It is written in the same language as a custom node and edited in the same **Code** panel. Shaders are kept in the package's **Material Shaders** folder, and one saved as a file is a `.sstmfsl` file. A material's nodes still make its maps, and can make [maps for the shader alone](#channels); the shader takes them and the scene's lights, and gives the light that reaches the eye. It works in both the **Raster** and the **Ray Traced** view.

```hlsl shader
[Shader("Stepped Light", Description = "Takes light in steps, like a drawing.")]

[Param("Steps", 1, 8)] int Steps = 3;
[Color("Shade")] float3 Shade = float3(0.05, 0.05, 0.12);

static const float PI = 3.14159265;

[Light] float3 Lit() {
    float facing = saturate(dot(Surface.Normal, Light.Direction));
    float stepped = ceil(facing * Steps) / Steps;
    return Surface.BaseColor * lerp(Shade, 1, stepped) * Light.Color / PI;
}
```

## Making a material shader {#making-a-material-shader}

1. Right-click **Material Shaders** in the Explorer — or, while there is none, the package — and choose **New** › **Material shader**, then what to start from. A working shader is added under that name. Right-click it and choose **Edit source** to open its code.
2. Click a material in the Explorer and, under **Shader** in its Properties, choose the shader. The material is lit by it wherever it is shown. See [Shader](../properties/material.md#shader) for the rows.
3. Give the scene a light, if it has none: a shader is asked about the lights under **Lights** in the Explorer, not about the environment (see [What stays as it is](#what-stays)).
4. Edit the code. Each pause in typing compiles it again, and the 3D View shows the result. While it does not compile, the last version that did keeps lighting the material.

| Start | What it shows |
| --- | --- |
| **Stepped light** | Light in flat bands, as a drawing has it. The shortest of the four; the light from all round stays the material's. |
| **Cloth** | Soft threads, and a sheen of loose fibers where the cloth turns away from the eye. Its `[Ambient]` function keeps reflections off it. |
| **Two-layer paint** | Metal flakes whose color turns with the angle, under a smooth clear coat with a highlight of its own. |
| **Snow** | Snow on whatever faces up. Its `[Surface]` function changes the maps, and the material's own shading lights them. |

The **Shader** row also lists the material shaders of [your asset library](../panels/asset-library.md) and those the plugins you run bring. Choosing one copies it into the package's **Material Shaders** folder, so the project opens the same on any machine.

The settings the code declares appear under the shader in the material's Properties, so two materials can use one shader and be set apart. Changing one compiles nothing.

## What a shader declares {#declaring}

A material shader's source starts with `[Shader]`, where a node's starts with `[Node]`.

| Part | What it says |
| --- | --- |
| `[Shader("Name", Description = "…")]` | That this is a material shader. Without a name it is called whatever its entry in the Explorer is. |
| `[Param]`, `[Color]`, `[Toggle]`, `[Option]` | Its settings, as [a node's are](syntax.md#attributes). |
| `[Keyword]` | A setting it is compiled again for, so that `#if` can leave out what is switched off (see [Keywords](keywords.md)). |
| `[Channel]` | A map of the shader's own, filled by the material's nodes. See [Channels of its own](#channels). |
| `[Light]` | A function that gives what a light adds: a `float3`, taking nothing. |
| `[Ambient]` | A function that gives what share of the light from all round the surface sends on. It goes with a `[Light]` one. See [The light from all round](#ambient). |
| `[Surface]` | A function that changes the maps before any light reaches them. See [Changing the maps](#surface). |

A shader has a `[Light]` function, a `[Surface]` one, or both, and no more than one of each.

It has no `[Input]`, `[Pass]` or `[Output]`: it draws no images, and the ones it reads are the material's. It may have as many other functions, structures and constants as it needs.

## What it reads {#reading}

The `[Light]` function is asked once for each light of the scene that the point faces. `Surface` is the point, `Light` the light:

| Value | What it is |
| --- | --- |
| `Surface.BaseColor` | The material's Base Color, in linear light: a `float3`. |
| `Surface.Normal` | Which way the surface faces in the world, as the Normal map bends it: a `float3` of length 1. |
| `Surface.Roughness`, `Surface.Metallic` | The material's Roughness and Metallic: a `float`, 0 to 1. |
| `Surface.Occlusion` | The Ambient Occlusion map: 1 is open, 0 closed in. |
| `Surface.UV` | The place on the maps: a `float2`, (0, 0) their top left. Past 0 and 1 where the maps repeat. |
| `Surface.Position` | Where the point is in the world, in meters: a `float3`. |
| `Surface.ToCamera` | The way from the point to the eye: a `float3` of length 1. |
| `Light.Direction` | The way from the point to the light: a `float3` of length 1. |
| `Light.Color` | The light that reaches the point, less what its shadow takes: a `float3`. |
| `Light.Unshadowed` | The same as if nothing stood in the light's way. |
| `Light.Shadow` | How much of the light is not in shadow, 0 to 1. It is in `Light.Color` already. |

What the function returns is added to the picture as light. Light below 0 is taken as 0.

`Light.Color` is in real units, the lux that arrive on a surface facing the light: about 100,000 for the sun, a few hundred for a lamp in a room. So multiply by it rather than compare it with 1, and to be as bright as the standard material, divide by π, as the example above does: a matte surface sends the light it gets out over half a sphere. A function that returns a color without `Light.Color` in it gives a fixed light, almost black under a camera exposed for the day.

This one keeps the shadow's edge soft, tints it, and adds a rim where the surface turns away from the eye:

```hlsl shader
[Shader("Velvet", Description = "Soft light with a bright rim.")]

[Color("Shadow Tint")] float3 ShadowTint = float3(0.12, 0.05, 0.1);
[Param("Wrap", 0, 1)] float Wrap = 0.4;
[Param("Rim", 0, 4)] float Rim = 1.5;

static const float PI = 3.14159265;

float rim() {
    float away = 1 - saturate(dot(Surface.Normal, Surface.ToCamera));
    return pow(away, lerp(2, 6, 1 - Surface.Roughness));
}

[Light] float3 Lit() {
    float facing = dot(Surface.Normal, Light.Direction);
    float wrapped = saturate((facing + Wrap) / (1 + Wrap));
    float3 lit = Surface.BaseColor * wrapped * lerp(ShadowTint, 1, Light.Shadow);
    return (lit + Rim * rim() * wrapped * Light.Shadow) * Light.Unshadowed / PI;
}
```

## The light from all round {#ambient}

A scene has more light than its lights: the environment's, its map's sun included, and what bounces off other surfaces. A shader leaves that light to the material's shading model, reflections and all, unless it has an `[Ambient]` function:

```hlsl shader
[Shader("Chalk", Description = "Flat light in two tones, no reflections.")]

[Color("Shade")] float3 Shade = float3(0.25, 0.25, 0.4);

static const float PI = 3.14159265;

[Light] float3 Lit() {
    float lit = step(0.3, dot(Surface.Normal, Light.Direction) * Light.Shadow);
    return Surface.BaseColor * lit * Light.Unshadowed / PI;
}

[Ambient] float3 Around() {
    return Surface.BaseColor * Shade;
}
```

`[Ambient]` takes nothing and reads `Surface` alone: this light comes from everywhere, so there is no `Light` to ask about. It returns the share of it the surface sends on, for red, green and blue: 0 is none, 1 is all of it. More than 1 is taken as 1, so that light bouncing between surfaces always dies down. The surface then sends that light on evenly, like chalk, and reflects nothing. The Ambient Occlusion map darkens it as it does a standard material; do not multiply by `Surface.Occlusion` yourself.

A material with glass (**Transmission**) keeps its own reflections and what is seen through it, whatever the function says.

## Changing the maps {#surface}

A material's nodes make its maps once, the same wherever the material is used. A `[Surface]` function changes them where the material is shown, by what the nodes cannot know: where the point is in the world, how it is turned, and from where it is seen. It gives nothing back; it assigns to the maps in `Surface`:

```hlsl shader
[Shader("Tide Line", Description = "Wet below a height, and dark at the edge of it.")]

[Param("Height", -2, 2)] float Height = 0;
[Param("Edge", 0.01, 0.5)] float Edge = 0.1;
[Param("Darker", 0, 1)] float Darker = 0.5;

[Surface] void Wet() {
    float wet = 1 - smoothstep(Height - Edge, Height + Edge, Surface.Position.y);
    Surface.BaseColor *= 1 - Darker * wet;
    Surface.Roughness *= lerp(1, 0.4, wet);
    Surface.Normal = lerp(Surface.Normal, float3(0, 1, 0), 0.2 * wet);
}
```

It is asked once for each point, before any light. What it may assign to is `Surface.BaseColor`, `Surface.Normal`, `Surface.Roughness`, `Surface.Metallic` and `Surface.Occlusion`; a map it leaves alone stays as the nodes made it. The rest of `Surface` can be read and not changed, and there is no `Light` yet. Once it is done, the normal is brought back to a length of 1, and the other four are held to 0 to 1.

The Roughness a shader reads is already raised where the Normal map's bumps are too small to see from there, so that they do not glitter. Change it by what it is, as the example does, rather than set one number; a number set outright on a bumpy material sparkles from afar, and the two views draw it less alike.

What then lights the point sees the maps as they were left: the `[Light]` and `[Ambient]` functions of the same shader or, in a shader without a `[Light]`, the material's own shading, with its reflections and the light from all round. So a shader of a `[Surface]` alone is lit just as the material is without one.

Emission, Opacity, displacement and the layers of OpenPBR beside its base, such as the coat, are not `Surface`'s to change. Glass keeps the color of the shadow it casts. The far side of a glass ball, or of skin the light goes into, is changed as the near side is.

## Channels of its own {#channels}

A shader may need to know something of the surface that no standard map says: where it is worn, how thick the fur is, what color lies under the paint. Declare a `[Channel]` for it, and the material's nodes fill it as they fill Base Color:

```hlsl shader
[Shader("Worn Paint", Description = "Bare metal where the paint is worn off.")]

[Channel("Wear", Default = 0.3)] float Wear;
[Channel("Under Color", Default = float3(0.75, 0.7, 0.65))] float3 UnderColor;
[Param("Edge", 0.01, 0.5)] float Edge = 0.1;

[Surface] void Worn() {
    float bare = smoothstep(0.5 - Edge, 0.5 + Edge, Wear);
    Surface.BaseColor = lerp(Surface.BaseColor, srgbToLinear(UnderColor), bare);
    Surface.Metallic = lerp(Surface.Metallic, 1, bare);
    Surface.Roughness = lerp(Surface.Roughness, 0.35, bare);
}
```

A channel is a `float`, `float2`, `float3` or `float4`, read by its name in any function of the shader, and assigned to in none. The first argument is what it is called in the editor, up to 32 characters. `Default` is its value where nothing is wired, 0 without one. A shader has at most four; several numbers can share one, as the parts of a `float4`.

When a material is given the shader, its **Output** node gets an input for each channel, by the channel's name, below the others. An output of the material's already called that is used, and takes the channel's type. Wire anything to it: it is evaluated, tiled and shown in the Node View like any map, and can be exported like any [output of your own](../properties/node.md#outputs). Two shaders that share a channel's name share its input, so changing one for the other leaves the wires where they are. Take the shader off, and the inputs it added go with it, but for those something is wired to.

What arrives is what the nodes made, not held to 0 to 1. Colors come as they are stored in an image, so pass one through `srgbToLinear` before mixing it with `Surface.BaseColor` or light, as the example does.

A material whose shader has channels is drawn by the surface of the **OpenPBR** shading model, whatever its own, as that is the one with room for more maps. With **Simple PBR** its maps mean what they did, and a rough surface may look slightly flatter.

## What stays as it is {#what-stays}

The shader answers for the lights you place in the scene. The rest is the material's own, as its shading model makes it:

- the light from all round, unless the shader has an `[Ambient]` function, though it falls on the maps as a `[Surface]` function leaves them;
- the material's Emission, Opacity, displacement, and glass.

Light probes are baked with the shader: what a surface sends on to those around it is what its shader makes of the light.

For a look of the shader's lights alone, set the environment's color to black.

A light that the point faces away from, by its smooth shape or as its Normal map bends it, is not asked about: both views leave such lights out. The function is asked in shadow, so a shadow can be given a color.

The **Ray Traced** view keeps at most four lights at a point for each sample. Where more reach it, some are drawn by chance and stand for the rest, so a scene of many lights takes more samples to come clean. An area light, or a point or spot light with a radius, is one place on the light for each sample there, and in the **Raster** view one direction that stands for the whole of it: an even shading comes out the same, a hard band softer in the **Ray Traced** view.

A material of the **Flat Color** shading model takes no light, and so no shader. While the 3D View shades plain, in **Wireframe**, **Solid** or **Debug**, no light is drawn, and so nothing of `[Light]` and `[Ambient]`; **Debug** shows the maps as `[Surface]` leaves them. Exported maps are the material's own, whatever its shader: another program does not read it.

## Limits {#limits}

A point may be lit by dozens of lights in every frame, so one call of any of the three functions may do the work of 64 image reads. The compiler counts each loop at the most its bounds allow, a setting at the top of its range, and refuses a shader that could go past the limit:

```hlsl shader error="Lit could do the work of 501 image reads for one light at one point, and may do 64, as it is asked for every one in every frame: shorten its loops, end them on a number or a setting, or lower what a setting they end on goes up to"
[Shader("Too Slow")]

[Light] float3 Lit() {
    float3 sum = 0;
    for (int i = 0; i < 2000; i++) sum += sin(Surface.BaseColor * i);
    return sum * Light.Color;
}
```

[Limits and performance](limits.md) says what each kind of work costs.
