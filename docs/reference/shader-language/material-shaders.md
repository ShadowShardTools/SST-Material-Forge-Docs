---
title: Writing your own material shaders
description: Shaders written in code that draw a material themselves — the maps they ask a material for, the passes they draw the mesh in, how they read the scene’s lights, cut holes, move the mesh, keep something from picture to picture — and how a material is given one by its profile.
sidebar_position: 12
---

A material shader is code that draws a surface: it is asked for every point, and answers with the color of the light that leaves it. With one you can light a model in steps like a drawing, put a line of ink round it, cut holes in it, let what is behind it shine through, or have it wave in the wind. It also says which maps a material of it has. It is written in the same language as a custom node and edited in the same **Code** panel. Shaders are kept in the package's **Material Shaders** folder, and one saved as a file is a `.sstmfsl` file. All of it works in both the **Raster** and the **Ray Traced** view.

```hlsl shader
[Shader("Stepped Light", Description = "Takes light in steps, like a drawing.")]

[Map("Base Color", Holds = "Color")] float3 BaseColor = 0.8;
[Param("Steps", 1, 8)] int Steps = 3;

static const float PI = 3.14159265;

[Fragment] float4 Draw() {
    float3 light = ambientLight(Point.Normal);
    for (int i = 0; i < Lights.Count; i++) {
        float facing = saturate(dot(Point.Normal, Lights[i].Direction));
        light += ceil(facing * Steps) / Steps * Lights[i].Color;
    }
    return float4(BaseColor * light / PI, 1);
}
```

## Making a material shader {#making-a-material-shader}

A material is given a shader by its [profile](../properties/profile.md): the profile says what outputs a material has, and the shader says it for the profile.

1. Right-click **Material Shaders** in the Explorer — or, while there is none, the package — and choose **New** › **Material shader**, then what to start from. A working shader is added under that name. Right-click it and choose **Edit source** to open its code.
2. Choose **New** › **Material profile** on the package. In the profile's Properties, set **Parent** to **Custom**, and drop the shader on the **Shader** field under it, or pick it there. The profile now has an output for each map the shader declares, and no others.
3. On a material's **Output** node, set **Profile** to **Custom** and drop your profile on the field under it. The node shows the shader's maps in place of Base Color, Roughness and the rest: wire the material's nodes to them.
4. Edit the code. Each pause in typing compiles it again, and the 3D View shows the result. A map you add is an output of every material of the profile at once, and one you take out goes from them. While the code does not compile, the last version that did keeps drawing.

| Start | What it shows |
| --- | --- |
| **Stepped light** | Light in flat bands, as a drawing has it. The shortest of them. |
| **Outlined** | A surface lit as Simple PBR lights one, and a line of ink round it, drawn by a second [pass](#passes). |
| **Cloth** | Soft threads, and a sheen of loose fibers where the cloth turns away from the eye. |
| **Two-layer paint** | Metal flakes whose color turns with the angle, under a smooth clear coat with a highlight of its own. |
| **Snow** | Snow on whatever faces up: the maps changed by where the point is, then lit as Simple PBR. |
| **Dissolve** | A surface that burns away in patches, glowing along the edges. It cuts [holes](#holes). |
| **Shadow catcher** | Nothing but the shadow that falls on the surface, dark over what is behind it: a floor for an object to stand on in front of a picture, or on nothing at all, in an image rendered with a transparent background. |
| **Flat Color**, **Simple PBR**, **OpenPBR** | The surface the profile of that name has, said in [layers](layers.md) that the view lights. |

The **Shader** field also lists the material shaders of [your asset library](../panels/asset-library.md) and those the plugins you run bring. Choosing one copies it into the package's **Material Shaders** folder, so the project opens the same on any machine.

The settings the code declares are in the Properties of each material of the profile, under [Shader](../properties/material.md#shader), so two materials can use one shader and be set apart. Changing one compiles nothing. One setting can [show or hide others](syntax.md#when).

## What a shader declares {#declaring}

A material shader's source starts with `[Shader]`, where a node's starts with `[Node]`.

| Part | What it says |
| --- | --- |
| `[Shader("Name", Description = "…")]` | That this is a material shader. Without a name it is called whatever its entry in the Explorer is. |
| `[Map]` | A map the material's nodes make: an output of every material of the profile. See [Maps](#maps). |
| `[Param]`, `[Color]`, `[Gradient]`, `[Curve]`, `[Toggle]`, `[Option]` | Its settings, as [a node's are](syntax.md#attributes). |
| `[Keyword]` | A setting it is compiled again for, so that `#if` can leave out what is switched off (see [Keywords](keywords.md)). |
| `[Texture]` | A picture of the project, chosen beside the shader's settings. See [Textures of its own](#textures). |
| `[Fragment]` | The function that gives the color of a point, or [what the surface is made of](layers.md) there. A shader has one for each of its passes. |
| `[Vertex]` | A function that moves the mesh, and may [hand numbers on](#handing-on) to the `[Fragment]`. See [Moving the mesh](#vertex). |
| `[Pass("Name")] { … }` | The mesh drawn once, by the functions in the braces. See [Passes](#passes). A shader of one pass can leave it out, as the one above does. |

It has no `[Input]` or `[Output]`: it draws no images. It may have as many other functions, structures and constants as it needs, and any of its passes can call them.

## Maps {#maps}

A material of a shader has the maps the shader asks for, and nothing else: no Base Color, Roughness or Normal that it does not declare.

```hlsl shader
[Shader("Worn Paint", Description = "Bare metal where the paint is worn off.")]

[Map("Paint", Holds = "Color")] float3 Paint = float3(0.1, 0.3, 0.6);
[Map("Metal", Holds = "Color")] float3 Metal = float3(0.8, 0.75, 0.7);
[Map("Normal", Holds = "Normal")] float3 Normal;
[Map("Wear")] float Wear = 0.3;
[Param("Edge", 0.01, 0.5)] float Edge = 0.1;

[Fragment] float4 Draw() {
    float bare = smoothstep(0.5 - Edge, 0.5 + Edge, Wear);
    return float4(simplePbrLight(lerp(Paint, Metal, bare), lerp(0.6, 0.3, bare), bare, Normal), 1);
}
```

A map is a `float`, `float2`, `float3` or `float4`, read by its name. The first argument is what the output is called, up to 32 characters. What it is set to, `= 0.3`, is what it is where nothing is wired: 0 when it is left out. A shader has at most 12 maps that hold a color, 32 of a single number and 8 of any other kind; several numbers can share one, as the parts of a `float4`.

| `Holds =` | What the shader reads |
| --- | --- |
| `"Data"` | The numbers as the nodes made them, not held to 0 to 1. So it is without `Holds`. |
| `"Color"` | A color as light, ready to be multiplied by a light: a `float3`, or a `float4` with an opacity. |
| `"Normal"` | Which way the surface faces in the world, as the normal map bends it: a `float3` of length 1. With nothing wired it is the way the mesh faces. |
| `"Tangent"` | A way across the surface in the world, from a map of directions, as brushed metal is brushed: a `float3` of length 1. With nothing wired it is the way the maps run to the right. |

Rename a map and it is another output: what was wired to the old one is left on the material as an output of its own, to be wired again. Move it, or change its size, and the wire stays.

A map can be there only while a setting asks for it, said with `When` as for [a setting](syntax.md#when). While it is hidden, the shader reads it as if nothing were wired to it, and the Output shows it only if something is. A wire into it is kept, and works again when the map is back.

```hlsl shader
[Shader("Dusty", Description = "A layer of dust that can be switched off.")]

[Map("Base Color", Holds = "Color", As = "Base Color")] float3 BaseColor = 0.8;
[Map("Polish", As = "Roughness")] float Polish = 0.5;
[Toggle("Dust")] bool Dusty = false;
[Map("Dust Amount", When = Dusty)] float Dust = 0.5;
[Color("Dust Color", When = Dusty)] float3 DustColor = float3(0.4, 0.35, 0.3);

[Fragment] float4 Draw() {
    float dust = Dusty ? Dust : 0;
    return float4(simplePbrLight(lerp(BaseColor, DustColor, dust), lerp(Polish, 1, dust), 0, Point.Normal), 1);
}
```

Maps are evaluated, tiled and shown in the Node View like any map, and exported under their own names. A file of a map that holds a color or a normal is written as one.

### For an engine {#standard-channels}

The engine presets of the export dialog ask for the maps of the standard materials: a base color, a roughness, a normal. A shader's maps can be called anything, so `As =` says which of those a map is, by its name on the Output of **Simple PBR** or **OpenPBR**: `As = "Roughness"` above. The presets are offered for a material whose shader says so of at least one map. What no map stands for is written as it is with nothing wired.

## What a point reads {#reading}

The `[Fragment]` function takes nothing. It returns the color of the light that leaves the point toward the eye, in linear light, and how much of the surface is there: a `float4`, or a `float3` for a surface that is all there. Below 0 a color is taken as 0. It can return a `Layer` instead: [what the surface is made of](layers.md), for the view to light.

`Point` is the point it draws:

| Value | What it is |
| --- | --- |
| `Point.Position` | Where it is in the world, in meters: a `float3`. [Assign it](#own-depth) for a surface that lies deeper than the mesh. |
| `Point.Normal` | Which way the mesh faces there, in the world, on the side that is seen: a `float3` of length 1. A `[Map]` that holds a normal says how the material's normal map bends it. |
| `Point.Tangent`, `Point.Bitangent` | The ways the maps run across it, to the right and up, in the world. |
| `Point.UV` | Its place on the maps: a `float2`, (0, 0) their top left. Past 0 and 1 where the maps repeat. |
| `Point.UV1` to `Point.UV8`, `Point.Color` | [What the model's file says of it](#mesh-data): its place on each set of texture coordinates, and its vertex color. |
| `Point.Triangle`, `Point.Corners` | [Which triangle of the mesh it is in](#mesh-data), and where in it. |
| `Point.ToCamera` | The way from it to the eye: a `float3` of length 1. |
| `Point.IsFront` | Whether it is seen from the front of the surface: a `bool`. |
| `Point.Screen` | Where in the picture it is seen: a `float2`, (0, 0) the top left and (1, 1) the bottom right. |
| `Point.Depth` | How far ahead of the camera it is, in meters: a `float`. |
| `Time` | Seconds since the view was opened. In a render it is 0, so that a render is the same each time. |
| `Step` | How long a step of what a shader [keeps from picture to picture](#compute) takes, in seconds. For its `[Compute]` functions. |

A shader that reads `Time` keeps the **Raster** view drawing, as an animated render effect does. The **Ray Traced** view gathers one picture over many frames, so there time stands still as it was when the picture was begun.

## What the model's file holds {#mesh-data}

A model's file can say more of its mesh than where it is, and a shader reads it as it does the rest of `Point`:

| Value | What it is |
| --- | --- |
| `Point.Color` | The vertex color, blended across the triangle: a `float4`, as it was painted, white and 1 where the file has none. `srgbToLinear(Point.Color.rgb)` is the light of it, to color a surface by. |
| `Point.UV1` to `Point.UV8` | Its place on each set of texture coordinates of the file: a `float2`, (0, 0) the top left, without the tiling and offset the maps are laid with. A set the file has not is its first. |
| `Point.Triangle` | Which triangle of its model it is in, from 0: an `int`. |
| `Point.Corners` | How near it is to each corner of its triangle, 1 at the corner and 0 along the edge across from it: a `float3` whose numbers are 1 together. |

What no shader reads is not kept with the mesh. A model whose triangles or corners are read has each corner for a vertex of its own, about three times as many as it has otherwise, and is drawn without its levels of detail.

Colors are painted for a use as often as for their look: here red says how worn a place is, and the second set of texture coordinates lays a picture of the scratches, which are nowhere near the edges of a triangle by chance:

```hlsl shader
[Shader("Worn", Description = "Bare metal where the vertices are painted red.")]

[Map("Base Color", Holds = "Color")] float3 BaseColor = float3(0.1, 0.3, 0.5);
[Texture("Scratches")] Texture2D<float> Scratches;

[Fragment] Layer Draw() {
    float bare = saturate(Point.Color.r * 2 - Scratches.Sample(Point.UV2));
    return lerp(matte(BaseColor), metal(float3(0.6, 0.6, 0.62), 0.35), bare);
}
```

And here the mesh shows its own triangles:

```hlsl shader
[Shader("Wires", Description = "Lines along the edges of the triangles.")]

[Param("Paint")] float3 Paint = float3(0.1, 0.8, 0.6);
[Param("Width", 0, 0.3)] float Width = 0.05;

[Fragment] float4 Draw() {
    float edge = min(Point.Corners.x, min(Point.Corners.y, Point.Corners.z));
    return float4(edge < Width ? Paint : 0.02, 1);
}
```

## The object and the camera {#object-and-camera}

Both functions of a pass can read the model that wears the material, as `Object`:

| Value | What it is |
| --- | --- |
| `Object.Position` | Where its own origin is in the world, in meters: a `float3`. |
| `Object.Scale` | How many times as large it is made along each of its own axes: a `float3`. |
| `Object.Middle` | The middle of its bounds, in the world, in meters: a `float3`. What to turn or stretch it about. |
| `Object.Size` | How far its bounds reach along each of its own axes, in meters, as large as it stands: a `float3`. |
| `Object.ToWorld`, `Object.FromWorld` | From its own space, in meters, to the world, and back: `float4x4`s. A place is `mul(Object.ToWorld, float4(place, 1)).xyz`, and a way `float4(way, 0)`. |
| `Object.Random` | A number of its own, 0 to 1, that it keeps for as long as it is in the scene: to make each of many copies a little different. |
| `Object.Index` | Which of the scene's models it is, from 0: an `int`. |

And the camera the picture is seen by, as `Camera`:

| Value | What it is |
| --- | --- |
| `Camera.Position` | Where it is in the world, in meters: a `float3`. |
| `Camera.Forward`, `Camera.Right`, `Camera.Up` | The ways it looks, and what is right and up in its picture: `float3`s of length 1, in the world. |
| `Camera.Slope` | How far right and up of the middle the picture's edges are for each meter ahead: a `float2`. |
| `Camera.Near`, `Camera.Far` | The nearest and the farthest it sees, in meters ahead of it. |
| `Camera.ToView`, `Camera.FromView` | From the world to what the camera sees, and back: `float4x4`s. There X is to its right, Y up and Z ahead of it, in meters. |
| `Camera.ToScreen`, `Camera.FromScreen` | From the world to the picture, and back: `float4x4`s. What comes of them is divided by its `w`. In the picture X and Y run from −1 to 1, to the right and up, and Z from 0 at the nearest to 1 at the farthest. |

In a shadow, a reflection or a light probe the camera is still the one the picture is seen by. Here a model is painted by its own height, wherever it stands and however it is turned, and each copy of it in a shade of its own:

```hlsl shader
[Shader("Dipped", Description = "Painted up to a height of its own.")]

[Map("Base Color", Holds = "Color")] float3 BaseColor = 0.8;
[Param("Paint")] float3 Paint = float3(0.8, 0.2, 0.1);
[Param("Up To", 0, 1)] float UpTo = 0.5;

[Fragment] Layer Draw() {
    float3 place = mul(Object.FromWorld, float4(Point.Position, 1)).xyz * Object.Scale;
    float height = place.y / Object.Size.y + 0.5;
    float3 shade = Paint * lerp(0.6, 1, Object.Random);
    return matte(height < UpTo ? shade : BaseColor);
}
```

## From pixel to pixel {#slopes}

A shader can ask how a number changes from the pixel being drawn to those beside it. These take a `float` or a vector, and give as many numbers as they are given:

| Function | Gives |
| --- | --- |
| `ddx(x)`, `ddx_coarse(x)`, `ddx_fine(x)` | How much `x` changes to the next pixel to the right. |
| `ddy(x)`, `ddy_coarse(x)`, `ddy_fine(x)` | How much it changes to the one below. |
| `fwidth(x)` | The two together, whichever way each goes: `abs(ddx(x)) + abs(ddy(x))`. |

A line drawn as wide as `fwidth` says is as wide in the picture wherever it is seen from, and its edge is smooth:

```hlsl shader
[Shader("Blueprint", Description = "A grid of lines as wide as a pixel, from near and from far.")]

[Param("Paper")] float3 Paper = float3(0.02, 0.1, 0.3);
[Param("Ink")] float3 Ink = float3(0.7, 0.85, 1);
[Param("Squares", 1, 64)] float Squares = 12;
[Param("Width", 1, 8)] float Width = 1.5;

[Fragment] float4 Draw() {
    float2 across = Point.UV * Squares;
    float2 pixel = fwidth(across);
    float2 fromLine = 0.5 - abs(frac(across) - 0.5);
    float2 line = 1 - smoothstep((Width - 1) * 0.5 * pixel, (Width + 1) * 0.5 * pixel, fromLine);
    return float4(lerp(Paper, Ink, max(line.x, line.y)), 1);
}
```

`normalize(cross(ddy(Point.Position), ddx(Point.Position)))` is the way the flat triangle faces, for a look of facets. Ask before an `if` or a loop, not inside: where the pixel beside went another way through the function, there is nothing to compare, and in the **Raster** view what comes of it is anyone's guess.

`ddx_coarse`, `ddy_coarse`, `ddx_fine` and `ddy_fine` say how exact the **Raster** view is to be. Pixels are drawn there four together, and one that is coarse is the same for all four. In the **Ray Traced** view they are the plain ones.

A `[Vertex]` function draws no pixels, and has none of these.

## Light {#light}

Nothing lights a surface but its shader, unless the shader returns [layers](layers.md) for the view to light. That is the way to a surface as it is in the world; what follows is for one lit in a way of its own. It has three ways to the light of the scene.

**The scene's lights** are `Lights`: `Lights.Count` says how many reach the point, and `Lights[i]` is one of them.

| Value | What it is |
| --- | --- |
| `Lights[i].Direction` | The way from the point to the light: a `float3` of length 1. |
| `Lights[i].Color` | The light that reaches the point, less what its shadow takes: a `float3`. |
| `Lights[i].Unshadowed` | The same as if nothing stood in the light's way. |
| `Lights[i].Shadow` | How much of the light is not in shadow, 0 to 1. It is in `Color` already. |

`Color` is in real units, the lux that arrive on a surface facing the light: about 100,000 for the sun, a few hundred for a lamp in a room. So multiply by it rather than compare it with 1, and to be as bright as the standard materials, divide by π, as the examples do: a matte surface sends the light it gets out over half a sphere. A color with no light in it is almost black under a camera exposed for the day.

Lights the mesh faces away from are left out. Up to 16 are there at one point, the brightest where there are more.

**The light from all round**, the environment's and what bounces off other surfaces, is asked for with `ambientLight(way)`: what arrives on a surface that faces `way`, in the units of a light's `Color`. **The light along a reflection** is asked for with `reflectedLight(way, roughness)`: the light that comes from `way`, as blurred as a surface of that roughness, 0 to 1, blurs it. It is the light itself, so it is not divided by π. A point may ask for four of these in all.

| Function | Gives |
| --- | --- |
| `ambientLight(way)` | The light that arrives from all round on a surface facing `way`: a `float3`. |
| `reflectedLight(way, roughness)` | The light that comes from `way`, blurred as a surface of that roughness blurs it: a `float3`. |
| `lightBehind(way, roughness)` | What is seen past the surface, as [What is behind the surface](#behind) tells: a `float3`. |
| `traceRay(start, way, farthest = 1000)` | What is met first along `way`, as [A ray through the scene](#rays) tells: a `RayHit`. |
| `simplePbrLight(baseColor, roughness, metallic, normal, occlusion = 1)` | All the light a surface of **Simple PBR** sends to the eye: a `float3`. |

**A whole surface** is lit by `simplePbrLight(baseColor, roughness, metallic, normal)`, all of the above as the **Simple PBR** profile does it, with an occlusion from 0 to 1 as a fifth number where there is one. Start from it to change a standard surface rather than the light on it:

```hlsl shader
[Shader("Tide Line", Description = "Wet below a height, and dark at the edge of it.")]

[Map("Base Color", Holds = "Color")] float3 BaseColor = 0.5;
[Map("Normal", Holds = "Normal")] float3 Normal;
[Map("Roughness")] float Roughness = 0.8;
[Param("Height", -2, 2)] float Height = 0;
[Param("Edge", 0.01, 0.5)] float Edge = 0.1;

[Fragment] float4 Draw() {
    float wet = 1 - smoothstep(Height - Edge, Height + Edge, Point.Position.y);
    float3 normal = normalize(lerp(Normal, float3(0, 1, 0), 0.2 * wet));
    return float4(simplePbrLight(BaseColor * (1 - 0.5 * wet), lerp(Roughness, 0.3, wet), 0, normal), 1);
}
```

What a surface sends out lights what is around it too: in the **Ray Traced** view as it does so, and in baked light probes in both views.

This shader keeps the shadow's edge soft, tints it, and adds a rim where the surface turns away from the eye:

```hlsl shader
[Shader("Velvet", Description = "Soft light with a bright rim.")]

[Map("Base Color", Holds = "Color")] float3 BaseColor = float3(0.4, 0.05, 0.1);
[Color("Shadow Tint")] float3 ShadowTint = float3(0.12, 0.05, 0.1);
[Param("Wrap", 0, 1)] float Wrap = 0.4;
[Param("Rim", 0, 4)] float Rim = 1.5;

static const float PI = 3.14159265;

[Fragment] float4 Draw() {
    float rim = Rim * pow(1 - saturate(dot(Point.Normal, Point.ToCamera)), 4);
    float3 color = BaseColor * ambientLight(Point.Normal);
    for (int i = 0; i < Lights.Count; i++) {
        float facing = dot(Point.Normal, Lights[i].Direction);
        float wrapped = saturate((facing + Wrap) / (1 + Wrap));
        float shadow = Lights[i].Shadow;
        color += (BaseColor * lerp(ShadowTint, 1, shadow) + rim * shadow) * wrapped * Lights[i].Unshadowed;
    }
    return float4(color / PI, 1);
}
```

## Holes {#holes}

| Written | What it does |
| --- | --- |
| `discard` | Cuts the surface away at the point, as if it had a hole there, and leaves the function. |
| `clip(x)` | Does so where `x` is below 0, or where any part of a `float2`, `float3` or `float4` is, and otherwise goes on. |

This shader cuts slats that open and close, and lights their edges:

```hlsl shader
[Shader("Slats", Description = "Glowing slats that open.")]

[Map("Base Color", Holds = "Color")] float3 BaseColor = 0.6;
[Param("Slats", 1, 40)] int Slats = 10;
[Param("Open", 0, 1)] float Open = 0.5;
[Toggle("Glow")] bool Glows = true;
[Color("Glow Color", When = Glows)] float3 GlowColor = float3(1, 0.5, 0.1);
[Param("Glow Strength", 0, 20, When = Glows)] float Strength = 2;

[Fragment] float4 Draw() {
    float across = abs(frac(Point.UV.y * Slats) * 2 - 1);
    clip(across - Open);
    float3 color = simplePbrLight(BaseColor * (Point.IsFront ? 1 : 0.3), 0.6, 0, Point.Normal);
    if (Glows) color += GlowColor * Strength * smoothstep(0.1, 0, across - Open);
    return float4(color, 1);
}
```

Light goes through the holes: the shadow has them, in both views. In the **Ray Traced** view, each hole and see-through surface light meets is one more question to the shader, and a sample follows a few dozen of them. Many layers of such a surface behind one another take longer, and past that many come out darker.

## A surface deeper than its mesh {#own-depth}

A `[Fragment]` can find a surface of its own inside the mesh: a marble in a box, a landscape under a sheet of flat triangles, followed point by point along the way the eye looks. Assign the place to `Point.Position`, and the surface hides what is past it, and is hidden by what is before it, there and not where the mesh is:

```hlsl shader
[Shader("Marble in a Box", Description = "A round marble where the model is, whatever its shape.")]

[Color("Color")] float3 Color = float3(0.5, 0.1, 0.05);
[Param("Radius", 0.1, 0.5)] float Radius = 0.45;

static const float PI = 3.14159265;

[Fragment] float4 Draw() {
    // Where the way from the eye first meets the marble.
    float radius = Radius * min(Object.Size.x, min(Object.Size.y, Object.Size.z));
    float3 way = -Point.ToCamera;
    float3 from = Camera.Position - Object.Middle;
    float along = dot(from, way);
    float inside = along * along - dot(from, from) + radius * radius;
    clip(inside);
    Point.Position = Camera.Position + way * (-along - sqrt(inside));

    float3 normal = normalize(Point.Position - Object.Middle);
    float3 light = ambientLight(normal);
    for (int i = 0; i < Lights.Count; i++) light += saturate(dot(normal, Lights[i].Direction)) * Lights[i].Color;
    return float4(Color * light / PI, 1);
}
```

- A surface is where the mesh is or farther. One said to be nearer stays at the mesh, as what stands before that is before the surface too. Make the mesh as large as what is to be seen in it.
- Only how far it is along the way it is seen counts: that is the depth of the pixel. `Point.Depth`, and `Point.Position` itself, are what was assigned from there on, in the functions called as well.
- It is for a pass that is solid. One that is seen through hides nothing.
- What the view finds for the point is found where the mesh is: its lights and their shadows, what `ambientLight` gathers. The shadow the surface casts is the mesh's, with its holes.
- Past the mesh, the **Ray Traced** view asks what other mesh is nearest, not how deep that one's shader says it is. Keep two such surfaces apart.

## Passes {#passes}

A pass draws the mesh once. A shader of one pass has its functions standing by themselves; to draw the mesh more than once, put the functions of each pass in the braces of a `[Pass]`:

```hlsl shader
[Shader("Outlined", Description = "A line of ink round the model.")]

[Map("Base Color", Holds = "Color")] float3 BaseColor = 0.8;
[Color("Ink")] float3 InkColor = float3(0.02, 0.02, 0.03);
[Param("Width", 0, 0.02)] float Width = 0.003;

[Pass("Surface")] {
    [Fragment] float4 Draw() {
        return float4(simplePbrLight(BaseColor, 0.6, 0, Point.Normal), 1);
    }
}

[Pass("Outline", Sides = "Back")] {
    [Vertex(Reach = 0.02)] void Swell() {
        Vertex.Position += Vertex.Outward * Width;
    }
    [Fragment] float4 Ink() {
        return float4(InkColor, 1);
    }
}
```

The first pass is the mesh itself: it casts the shadow, and it is what mirrors, light probes and the rest of the scene see. Each pass after it is drawn round that, for the eye alone. It needs a `[Vertex]` function that moves it off the first, as the two would lie on each other else — but where it is [seen past what hides it](#depth). Here the second is seen from its back alone, so that its near side, which would hide the model, is left out, and what shows of its far side is a rim.

The maps, settings, textures and other functions stand outside the braces, and every pass reads them. In the braces are the pass's own `[Fragment]` and `[Vertex]`, one of each at most, and functions only it calls. One `[Vertex]` may stand outside them too: it moves the mesh for every pass that has none of its own. Two passes can each have a function of the same name.

### How a pass is drawn {#heading}

| In the heading | What it does |
| --- | --- |
| `Blend = "Opaque"` | The surface is solid, but for its holes. So it is without `Blend`. |
| `Blend = "Dither"` | The surface is solid, and each of its pixels is there or not, as many of them as the opacity says: leaves, hair, a model that fades out. It hides, lights and shades as any solid surface does, holes and all, and looks see-through once pixels are blended: with **Anti-Aliasing** at **TAA**, or in the **Ray Traced** view. |
| `Blend = "Alpha"` | What is behind the surface shows through it by as much as the opacity returned leaves open. |
| `Blend = "Premultiplied"` | As `"Alpha"`, but the color is added as it is, not by as much as the opacity says. One surface can so hide what is behind it in places and only add its light in others: smoke with a glow in it. |
| `Blend = "Add"` | The color is added to what is behind it, by as much as the opacity says: a flame, a beam, a hologram. |
| `Blend = "Screen"` | The color is added to what of what is behind it that color leaves, so that the two never go past white: a soft glow over something bright. The pass reads no light. |
| `Blend = "Multiply"` | What is behind it is multiplied by the color, by as much as the opacity says: a color filter, a stained pane, a dark smear. A color above 1 makes it brighter. |
| `Writes = "RG"` | It is drawn into these colors of the picture alone, any of red, green and blue; in the others what is behind it shows as if it were not there. `"None"` leaves it out of the picture, with its shadow still cast. |
| `Sides = "Both"` | It is seen from its front and its back. So it is without `Sides`. |
| `Sides = "Front"` | Seen from behind, it is not there, and casts no shadow. |
| `Sides = "Back"` | It is seen from its back alone, as an outline is. For a pass after the first. `Point.Normal` then points the way that is seen, into the model; `Vertex.Outward` still points out of it. |
| `Shadow = false` | It casts no shadow: all light goes past it. For the first pass, as the others cast none. |
| `Shadow = "Only"` | It is the shadow, and is not seen: the first pass then casts none. For a pass after the first, which may be shaped, moved or cut away in its own way. |
| `Hides = true` | Of the see-through surfaces that say so, only the nearest is seen, so that a ghost does not show its own back through its front. What is opaque behind them still shows. |
| `Depth = "Nearest"` | It is seen where nothing stands before it. So it is without `Depth`. |
| `Depth = "Hidden"` | It is seen only where something opaque stands before it. For a pass after the first. |
| `Depth = "Always"` | It is seen whatever stands before it. For a pass after the first. |
| `Marks = "Window"` | It makes the mark of that name on the picture wherever it is seen, for other passes to go by. See [Marks](#marks). |
| `Where = "Window"` | It is drawn only where the picture has that mark. |
| `Except = "Window"` | It is left out where the picture has that mark. |
| `Subdivide = 3` | Each triangle of the mesh is split in four, and each of those again, so many times: from 0 to 6. See [The triangles of a pass](#triangles). |
| `Smooth = true` | What is subdivided is rounded, by the way the mesh faces at its corners. Without it, it stays as flat as it was. |
| `Copies = 16` | Each triangle is there so many times, up to 64, for the pass's `[Vertex]` to take each elsewhere. |

A shader with no `[Pass]` says these beside its description: `[Shader("Ghost", Blend = "Alpha")]`.

A surface laid by `"Add"` or `"Screen"` never darkens anything, so it casts no shadow. One that multiplies colors the light that goes through it, and the shadow it casts has that color, never brighter than the light; what it returns is a share of what is behind it and not light, so its lights are of little use to it. `Writes` is of the picture alone: the shadow is as it would be without it. Before nothing but the camera's background color, light is added to that color as it is shown, and a surface that multiplies only darkens it, by as much as its brightest channel holds back.

See-through surfaces are drawn in the order they stand behind one another, whichever way each goes with what is behind it, and look alike in both views.

```hlsl shader
[Shader("Hologram", Blend = "Add", Description = "Lines of light that run up the surface.")]

[Color("Color")] float3 Tint = float3(0.1, 0.6, 1);
[Param("Strength", 0, 10)] float Strength = 1;
[Param("Lines", 1, 200)] float Lines = 60;

[Fragment] float4 Projected() {
    float edge = 1 - abs(dot(Point.Normal, Point.ToCamera));
    float lines = 0.5 + 0.5 * sin((Point.Position.y - Time * 0.05) * Lines * 6.283);
    return float4(Tint * Strength * (0.1 + edge * edge) * lines, 1);
}
```

### Seen past what hides it {#depth}

A pass with `Depth = "Hidden"` or `Depth = "Always"` is laid over the finished picture, past whatever stands before it: a figure seen through a wall, the bones of a hand, an object pointed out to whoever looks for it.

```hlsl shader
[Shader("Seen Through Walls", Description = "Shows as a glow where something stands before it.")]

[Map("Base Color", Holds = "Color")] float3 BaseColor = 0.8;
[Color("Glow")] float3 Glow = float3(1, 0.4, 0.1);

[Pass("Surface")] {
    [Fragment] float4 Draw() {
        return float4(simplePbrLight(BaseColor, 0.6, 0, Point.Normal), 1);
    }
}

[Pass("Behind", Depth = "Hidden", Blend = "Add", Sides = "Front")] {
    [Fragment] float4 Shine() {
        float edge = 1 - saturate(dot(Point.Normal, Point.ToCamera));
        return float4(Glow * (0.1 + edge * edge), 1);
    }
}
```

- It may stand where the first pass does, and needs no `[Vertex]` that moves it.
- What hides a surface is what is opaque: a wall, not a see-through surface or glass. The model hides itself too, an arm the body behind it; `Sides = "Front"` leaves out its own far side.
- Fog does not lie over it, and glass does not bend it: it is in the picture, not in the scene. It is lit as a surface at its place in the scene is.
- Such passes hide one another by which is nearer, and go with what is behind them, the picture among it, as their `Blend` says.
- In the **Ray Traced** view, a surface that a material shader cuts holes in hides what is behind the holes as well.

### Marks {#marks}

A pass can mark the pixels it is seen at, and another, of the same shader or of any other in the scene, be drawn only where that mark is, or only where it is not: what lies behind a portal, an outline that stays off the thing it goes round, a cut through a model that shows its inside.

```hlsl shader
[Shader("Selected", Description = "A band of color round the model, never over it.")]

[Map("Base Color", Holds = "Color")] float3 BaseColor = 0.8;
[Color("Band")] float3 Band = float3(1, 0.6, 0.1);
[Param("Width", 0, 0.05)] float Width = 0.01;

[Pass("Surface", Marks = "Selected")] {
    [Fragment] float4 Draw() {
        return float4(simplePbrLight(BaseColor, 0.6, 0, Point.Normal), 1);
    }
}

[Pass("Band", Except = "Selected", Depth = "Always")] {
    [Vertex(Reach = 0.05)] void Grow() { Vertex.Position += Vertex.Outward * Width; }
    [Fragment] float3 Color() { return Band; }
}
```

- A mark is a name in quotes, the same for every shader of the scene. A picture tells four of them apart; one of a fifth name is not made.
- All marks are made first, before anything is drawn, so the order of the passes and of the models does not matter. A pass that makes a mark is therefore not drawn by one.
- A mark is made where its pass is seen by its `Depth`: where nothing opaque stands before it, only where something does, or wherever it is. It is not made in the holes the pass cuts. What is itself drawn by a mark hides none.
- `Writes = "None"` makes a pass that is not seen, and only marks: a window cut into what lies before another room.
- `Where` and `Except` can both be said, of two marks.
- Marks are of the camera's picture. The shadow of a surface is all of it, whatever the marks. In a reflection there are no marks: a surface drawn `Where` one is, is not reflected, and one drawn `Except` where one is, is reflected whole.

A shader has at most eight passes. Each draws the whole mesh again, and each after the first takes one of the 1024 material slots a scene has for every slot that wears the material; where there is no room left, the pass is left out. With a [keyword](keywords.md) round it, a pass that is switched off costs nothing. In the **Raster** view, what is worked out from the picture itself, as Screen Space Reflections and Ambient Occlusion are, sees the later passes too. **Wireframe**, **Solid** and **Debug** leave them out.

## What is behind the surface {#behind}

A pass that is seen through can ask what solid surface the camera sees behind the point, as `Behind`:

| Value | What it is |
| --- | --- |
| `Behind.IsThere` | Whether there is one: a `bool`. |
| `Behind.Distance` | How far past the point it is, along the way it is seen, in meters. Very far, a million, where there is none. |
| `Behind.Position` | Where it is in the world, in meters: a `float3`. |
| `Behind.Normal` | Which way it faces, in the world: a `float3`. Flat, as the mesh's triangles are, without its maps. |

This water takes on its color with its depth, and foams where it is shallow:

```hlsl shader
[Shader("Shore", Blend = "Alpha", Description = "Water over ground, foaming at its edge.")]

[Color("Deep")] float3 Deep = float3(0.01, 0.08, 0.12);
[Param("Clear For", 0.01, 10)] float ClearFor = 1;
[Param("Foam", 0, 1)] float Foam = 0.1;

[Fragment] float4 Draw() {
    float depth = Behind.Distance;
    float foam = 1 - smoothstep(0, Foam, depth);
    float murk = 1 - exp(-depth / ClearFor);
    return float4(simplePbrLight(lerp(Deep, 0.8, foam), lerp(0.05, 0.9, foam), 0, Point.Normal), max(foam, murk));
}
```

- It is for a pass with a `Blend` other than `"Opaque"` and `"Dither"`, one of glass [layers](layers.md), one that asks for `lightBehind`, or one with a `Depth`. A solid pass is drawn before what would be behind it is known.
- What counts is what is solid: neither see-through surfaces nor glass. Under `Depth = "Hidden"` or `"Always"` it may be nearer than the point, and `Behind.Distance` is then below 0.
- Light on its way through the surface is told of nothing behind it, so a shadow does not follow `Behind`.

**The light from behind** is asked for with `lightBehind(way, roughness)`: what is seen from the point along `way`, going on from the far side of the surface, as blurred as a surface of that roughness, 0 to 1, blurs a reflection. The pass is solid, without a `Blend`, and what it returns stands in the place of what is behind it. So it can bend it, blur it, and do with it what no `Blend` does: turn it round, take its colors out, show it only by its brightness.

```hlsl shader
[Shader("Night Glass", Description = "Shows what is behind it brighter, in greens.")]

[Param("Strength", 0, 20)] float Strength = 4;
[Param("Waves", 0, 0.2)] float Waves = 0.02;
[Param("Blur", 0, 1)] float Blur = 0.1;

[Fragment] float4 Draw() {
    float3 bent = -Point.ToCamera + Point.Tangent * sin(Point.UV.y * 60) * Waves;
    float seen = luminance(lightBehind(normalize(bent), Blur));
    return float4(float3(0.1, 1, 0.3) * seen * Strength, 1);
}
```

- To see straight through, ask along `-Point.ToCamera`; as through glass, along `refract(-Point.ToCamera, Point.Normal, 0.67)`.
- It is one of the four things a point may ask the scene for.
- No surface that asks for `lightBehind` is in it, its own far side and those of other materials alike: they are seen past as if they were not there.
- What is of glass is not in it either in the **Raster** view, which looks for the light in the picture: there, what the camera does not see is not found, and the environment is seen in its place.
- The surface keeps the light from what is behind it, as a solid one does. `Shadow = false` lets it past.

## A ray through the scene {#rays}

`traceRay(start, way, farthest = 1000)` sends a ray from `start` along `way` and says what it meets first, no farther than `farthest` meters: how thick the thing is here, how near its neighbor stands, whether anything is above. It gives a `RayHit`:

| Value | What it is |
| --- | --- |
| `RayHit.IsHit` | Whether the ray met anything: a `bool`. |
| `RayHit.Distance` | How far it went, in meters: `farthest` where it met nothing. |
| `RayHit.Position` | Where that is in the world, in meters: a `float3`. |
| `RayHit.Normal` | Which way the surface it met faces, on the side the ray came from: a `float3`. Flat, as the mesh's triangles are; 0 where it met nothing. |

This stone lets light into its thin parts, and darkens where something stands close:

```hlsl shader
[Shader("Jade", Description = "Lighter where it is thin.")]

[Color("Deep")] float3 Deep = float3(0.02, 0.12, 0.06);
[Color("Thin")] float3 Thin = float3(0.45, 0.8, 0.5);
[Param("Clears In", 0.005, 1)] float ClearsIn = 0.05;
[Param("Near", 0.01, 1)] float Near = 0.1;

[Fragment] float4 Draw() {
    RayHit through = traceRay(Point.Position, -Point.Normal);
    RayHit above = traceRay(Point.Position, Point.Normal, Near);
    float3 color = lerp(Deep, Thin, exp(-through.Distance / ClearsIn));
    return float4(simplePbrLight(color, 0.2, 0, Point.Normal, above.Distance / Near), 1);
}
```

- It meets everything the view draws, the surface itself included, as its `[Vertex]` function moves it. All of it counts as solid: a hole cut by `discard`, a see-through surface and glass are met as any other.
- What is nearer than a tenth of a millimeter is not met: that is the surface the ray starts on. So start from `Point.Position` as it is.
- It says where a surface is and not what it looks like. For light that comes from there, ask with `reflectedLight` or `lightBehind`.
- It is for a `[Fragment]` function, and works the same in both views. The first shader to use it makes the **Raster** view build what rays go through, which takes a moment in a large scene; the rays meet nothing until then, and it is built again when things move.
- A ray is as much work as twelve image reads, so a point may send about twenty. [How the picture is lit](#light) already has shadows and the light from all round: send rays for what it does not.

## Moving the mesh {#vertex}

A `[Vertex]` function is asked once for each vertex of what wears the material, and moves it by assigning to `Vertex.Position`:

```hlsl shader
[Shader("Flag", Description = "Waves in the wind, held along one edge.")]

[Map("Base Color", Holds = "Color")] float3 BaseColor = float3(0.7, 0.1, 0.1);
[Param("Waves", 0.5, 8)] float Waves = 2;
[Param("Height", 0, 0.3)] float Height = 0.1;
[Param("Speed", 0, 10)] float Speed = 3;

[Vertex(Reach = 0.3)] void Waved() {
    float free = Vertex.UV.x;
    float wave = sin((free * Waves - Time * Speed / 6.283) * 6.283);
    Vertex.Position += Vertex.Normal * wave * free * Height;
}

[Fragment] float4 Draw() {
    return float4(simplePbrLight(BaseColor, 0.8, 0, Point.Normal), 1);
}
```

| Value | What it is |
| --- | --- |
| `Vertex.Position` | Where the vertex is in the world, in meters: a `float3`. |
| `Vertex.Normal` | Which way the mesh faces there, in the world: a `float3` of length 1. |
| `Vertex.Outward` | Which way is out of the mesh there: a `float3` of length 1. It is the same for all the vertices that stand at one place, whichever way each of them faces. |
| `Vertex.Tangent`, `Vertex.Bitangent` | The ways the maps run across the mesh there, to the right and up, in the world. |
| `Vertex.UV` | Its place on the maps: a `float2`, (0, 0) their top left. |
| `Vertex.UV1` to `Vertex.UV8`, `Vertex.Color` | [What the model's file says of it](#mesh-data). |
| `Vertex.Index` | Which of its model's vertices it is, from 0: an `int`. Two that stand at one place are told apart by it. |
| `Vertex.Corner`, `Vertex.Copy`, `Vertex.Copies`, `Triangle` | [The triangle it is a corner of](#triangles). |
| `Object`, `Camera`, `Time` | [As a point reads them](#object-and-camera). |

A mesh that is moved by `Camera` is made again as the camera moves.

`Reach` is how far the function moves a vertex at most, in meters, and it must be said by one that assigns to `Vertex.Position`: shadows, and what is out of sight, are worked out by it. A vertex sent further is held at that distance.

The function reads the shader's settings, up to eight of its [maps](#maps) and its [textures](#textures), whose `.Sample` gives the picture in full here. So a map can push the surface in and out, as the Height of the standard materials does:

```hlsl shader
[Shader("Pushed Out", Description = "A height moves the surface.")]

[Map("Base Color", Holds = "Color")] float3 BaseColor = 0.8;
[Map("Height")] float Height = 0.5;
[Param("Amount", 0, 0.2)] float Amount = 0.05;

[Vertex(Reach = 0.2)] void Push() {
    Vertex.Position += Vertex.Outward * (Height * 2 - 1) * Amount;
}

[Fragment] float4 Draw() {
    return float4(simplePbrLight(BaseColor, 0.6, 0, Point.Normal), 1);
}
```

It does not read `Point` or `Lights`, nor a map that holds a normal or a tangent: nothing of the surface is known until it is where it is. The other way round, `Vertex` is its alone.

Only vertices move, and what is between them goes along in straight lines, so a wave needs a mesh fine enough for it: `[Shader("Waves", Subdivide = 3)]` splits each triangle of a coarse one in four, three times over, and [Tessellation](../properties/node.md) on the material's Output leaves how often to each model. The surface is shaded as it is after the move, its normals made again from it (or [as you say](#turning)), and its shadow is that of the moved mesh. Where a mesh has a hard edge, two vertices stand at one place and face two ways: moved along `Vertex.Normal` they part and leave a gap. Move them along `Vertex.Outward`, which they share, and the mesh stays closed.

Each pass starts from the mesh as the scene has it, not from where another pass moves it. A `[Vertex]` that stands outside the braces moves the mesh for every pass without one of its own. To have a pass go the same way and then further, put the way both go in a function, and call it from both.

Moving is for the look alone: the model stays where it is to select, to snap to and to export.

### Turning the mesh {#turning}

Assign to `Vertex.Normal` to say which way the mesh faces at a vertex, in the world. `Point.Normal` is then that, blended across each triangle, and so is what the light sees. Leaves and grass look softer lit as one round body than leaf by leaf:

```hlsl shader
[Shader("Soft Crown", Description = "Leaves lit as one round body.")]

[Map("Base Color", Holds = "Color")] float3 BaseColor = float3(0.2, 0.5, 0.1);
[Param("Roundness", 0, 1)] float Roundness = 0.8;

[Vertex] void Round() {
    float3 away = normalize(Vertex.Position - Object.Middle);
    Vertex.Normal = normalize(lerp(Vertex.Normal, away, Roundness));
}

[Fragment] float4 Draw() {
    return float4(simplePbrLight(BaseColor, 0.8, 0, Point.Normal), 1);
}
```

A function that only turns the mesh says no `Reach`. One that moves it and does not assign to `Vertex.Normal` has the normals of the mesh as it then stands.

### Handing numbers on {#handing-on}

A `[Vertex]` function may give a `struct`, and the `[Fragment]` function of its pass take it. What each vertex gave is blended across the triangle between its corners:

```hlsl shader
[Shader("Ripples", Description = "Waves, lighter the higher they stand.")]

[Color("Low")] float3 Low = float3(0.02, 0.1, 0.2);
[Color("High")] float3 High = float3(0.6, 0.9, 1);
[Param("Height", 0, 0.2)] float Height = 0.05;

struct Wave
{
    float Crest;
    nointerpolation int Corner;
};

[Vertex(Reach = 0.2)] Wave Shape() {
    Wave wave;
    wave.Crest = sin(Vertex.Position.x * 20 + Time) * 0.5 + 0.5;
    wave.Corner = Vertex.Index;
    Vertex.Position += Vertex.Outward * wave.Crest * Height;
    return wave;
}

[Fragment] float4 Draw(Wave wave) {
    float tint = 0.9 + 0.1 * (wave.Corner % 2);
    return float4(simplePbrLight(lerp(Low, High, wave.Crest) * tint, 0.3, 0, Point.Normal), 1);
}
```

What is worked out so is worked out once a vertex and not once a pixel. It is what the vertex knew, too: where it stood before it was moved, or how far it went.

A word before a field says how it is blended:

| Field | What a point has |
| --- | --- |
| `float Crest;` | What the corners gave, blended as the surface lies between them. `linear` before it says the same. |
| `nointerpolation int Corner;` | What the first corner of its triangle gave, the same all over the triangle. An `int`, a `uint` or a `bool` is always one of these. |
| `noperspective float2 Line;` | What the corners gave, blended evenly across the picture and not across the surface: for lines drawn on the screen. |

The struct holds numbers and vectors, at most 16 numbers together. They are kept in fours, each of the three kinds in fours of its own, so one `int` and one `float` take two of the four there are. A semantic after a field (`: TEXCOORD0`) is allowed and ignored. A `[Fragment]` need not take what is given; a `[Vertex]` that stands outside the braces hands it to every pass that does and has none of its own.

### The triangles of a pass {#triangles}

`Subdivide` and `Copies` in a pass's heading make more triangles of those the mesh has. `Subdivide = 2` splits each in 16, for the `[Vertex]` function to shape them finely. `Copies = 24` has each triangle there 24 times, all in one place, and the function takes each copy somewhere else: the shells of a fur, blades of grass, splinters.

What tells the copies apart, and what the function knows of the triangle:

| Value | What it is |
| --- | --- |
| `Vertex.Copy` | Which of its triangle's copies the vertex is of, from 0: an `int`. |
| `Vertex.Copies` | How many there are: an `int`. |
| `Vertex.Corner` | Which corner of the triangle it is: 0, 1 or 2. |
| `Triangle.Index` | Which triangle it is, from 0, of those the model has of the material: an `int`, the same for all its copies. |
| `Triangle.Positions` | Where its three corners are in the world, in meters: a `float3x3`, a row for each. |
| `Triangle.Normals` | Which way the mesh faces at each: a `float3x3`. |
| `Triangle.UVs` | Where on the maps each lies: a `float3x2`. |
| `Triangle.Middle` | Where its middle is in the world: a `float3`. |
| `Triangle.Normal` | Which way it faces, flat: a `float3` of length 1. |
| `Triangle.Area` | How large it is, in square meters. |

A weight for each corner, together 1, is a place in the triangle, and `mul` finds what is there: `mul(weights, Triangle.Positions)` is where that place is, `mul(weights, Triangle.UVs)` where on the maps. Here each copy becomes a blade that stands at a place of its own:

```hlsl shader
[Shader("Lawn", Description = "Blades of grass on the ground they grow from.")]

[Color("Root")] float3 Root = float3(0.03, 0.1, 0.02);
[Color("Tip")] float3 Tip = float3(0.3, 0.6, 0.1);
[Param("Height", 0, 0.1)] float Height = 0.03;
[Param("Width", 0, 0.02)] float Width = 0.003;

struct Blade
{
    float Up;
};

[Pass("Ground")] {
    [Fragment] float4 Draw() {
        return float4(simplePbrLight(Root, 0.9, 0, Point.Normal), 1);
    }
}

[Pass("Blades", Copies = 12)] {
    [Vertex(Reach = 0.12)] Blade Grow() {
        // Anywhere in the triangle, as likely in one part of it as in another.
        float out1 = sqrt(hash(Triangle.Index, Vertex.Copy, 1));
        float along = hash(Triangle.Index, Vertex.Copy, 2);
        float3 weights = float3(1 - out1, out1 * (1 - along), out1 * along);
        float3 root = mul(weights, Triangle.Positions);
        float3 up = normalize(mul(weights, Triangle.Normals));

        float turn = hash(Triangle.Index, Vertex.Copy, 3) * 6.283;
        float3 ahead = normalize(cross(up, float3(cos(turn), 0.3, sin(turn))));
        Blade blade;
        blade.Up = Vertex.Corner == 2 ? 1 : 0;
        float side = Vertex.Corner == 0 ? -0.5 : Vertex.Corner == 1 ? 0.5 : 0;
        float bend = sin(Time * 2 + root.x * 10) * 0.2;
        Vertex.Position = root + ahead * side * Width + (up + cross(up, ahead) * bend) * blade.Up * Height;
        Vertex.Normal = up;
        return blade;
    }
    [Fragment] float4 Draw(Blade blade) {
        return float4(simplePbrLight(lerp(Root, Tip, blade.Up), 0.7, 0, Point.Normal), 1);
    }
}
```

- `Reach` is measured from the triangle, not from the corner the vertex was: a copy goes anywhere on its triangle, and at most that far off it.
- A copy that is not wanted is one whose three corners are put at one place, `Triangle.Middle` for one: it covers nothing, so nothing of it is seen.
- A pass of copies assigns to `Vertex.Position`, as the copies lie in one another else. Assign to `Vertex.Normal` as well where a copy is a new shape, as the blades here do.
- The triangle is as the scene has it, subdivided if the pass says so, and pushed out by the material's **Height**. Nothing that another copy does is known.
- `Vertex.Corner` and `Triangle` can be read without `Copies`, as by a pass that pushes the triangles of a model apart.
- With `Subdivide` in the first pass, the passes after it draw what it made, but for those that say their own. It stands in the place of the **Subdivision** of the material on a model.

Every triangle made is held on the GPU with three corners of its own, and moved by the function: 64 copies of a mesh of 10,000 triangles are 640,000. A model is drawn with at most 1,000,000 for its copies. Past that each triangle is there fewer times, and the editor says so. `Vertex.Copies` is then how many there are.

## Textures of its own {#textures}

A map is laid over the surface as the material's nodes make it. A picture the shader reads in some other way — a ramp of colors looked up by how bright the light is, a pattern laid out in the world — is a `[Texture]`:

```hlsl shader
[Shader("Ramp", Description = "Light read from a picture, from the dark at its left to the lit at its right.")]

[Map("Base Color", Holds = "Color")] float3 BaseColor = 0.8;
[Texture("Ramp", Edges = "Hold")] Texture2D<float3> Ramp;
[Texture("Pattern", Default = 1)] Texture2D<float> Pattern;
[Param("Pattern Size", 0.05, 4)] float Size = 0.5;

static const float PI = 3.14159265;

[Fragment] float4 Draw() {
    float3 color = BaseColor * Pattern.Sample(Point.Position.xz / Size);
    float3 light = ambientLight(Point.Normal);
    for (int i = 0; i < Lights.Count; i++) {
        float facing = saturate(dot(Point.Normal, Lights[i].Direction)) * Lights[i].Shadow;
        light += Ramp.Sample(float2(facing, 0.5)) * Lights[i].Unshadowed;
    }
    return float4(color * light / PI, 1);
}
```

Each is a row beside the shader's settings in the material's Properties: drop a texture on it from the Explorer, or pick one. Two materials with one shader can have different pictures. A texture chosen so goes with the material into a package, as one its nodes read does.

It is declared as a node's image input is, `Texture2D<float>` to `Texture2D<float4>`, and [read in the same ways](functions.md#reading-images). `uv` runs from the top left to the bottom right, and `Point.UV` lays the picture as the maps lie. `.Sample(uv)` reads as much of its detail as can be seen from there. `.SampleLevel(uv, level)` reads a smaller copy, half the size for each level: 0 is the picture itself.

| Beside the name | What it says |
| --- | --- |
| `Default =` | What it reads with no picture chosen: a number, or `float4(r, g, b, a)`. White without it. |
| `Edges = "Repeat"` | Past its edges the picture starts again. So it is without this. |
| `Edges = "Hold"` | Past an edge, the picture goes on as the edge is. What a ramp needs: repeated, its brightest end would blend into its darkest. |
| `Filter = "Smooth"` | What is read between its texels is blended of them. So it is without this. |
| `Filter = "Point"` | Its texels are not blended: pixel art, numbers that stand for something. |
| `Columns =`, `Rows =` | How many slices the picture holds. See [Slices, volumes and surroundings](#texture-shapes). |
| `Holds = "Color"` | It is read as light, as a map that holds a color is. |
| `Holds = "Data"` | It is read as the numbers stored in it: for a mask, a height, a normal map. |
| `Group =`, `When =` | As for [any setting](syntax.md#settings). |

Without `Holds`, a texture imported as a **Normal map** or **Grayscale** is read as data and any other as a color.

A shader has at most four. All of them are held at the size of the largest, up to 2048, whatever shape they are, so give small pictures to a shader of their own, or make them as large as the rest. Several gray ones can share one picture, as its red, green and blue.

### Slices, volumes and surroundings {#texture-shapes}

One picture can hold more than one flat image, and the type says what is in it:

| Type | The picture is | Read by |
| --- | --- | --- |
| `Texture2D<float3>` | One image | `uv` |
| `Texture2DArray<float3>` | Many images, its slices, side by side in rows from its top left: a sheet of leaves, the frames of an animation | `float3(uv, slice)`, the slices counted from 0 |
| `Texture3D<float3>` | The slices of a block, one behind another: a cloud, a color table | `float3(uv, depth)`, each 0 to 1; between two slices it is blended |
| `TextureCube<float3>` | Everything round a point, as a latitude-longitude panorama: its middle is what lies toward +X, its top edge straight up | a direction, of any length |

`Columns` and `Rows` say how many slices lie across and down the picture, up to 64 each:

```hlsl shader
[Shader("Flipbook", Description = "Sixteen pictures from one sheet, one after another, and a room that shows in it.")]

[Texture("Frames", Columns = 4, Rows = 4, Default = 0.5)] Texture2DArray<float4> Frames;
[Texture("Room", Default = 0.1)] TextureCube<float3> Room;
[Param("Frame", 0, 15)] float Frame = 0;
[Param("Blur", 0, 8)] float Blur = 2;

[Fragment] float4 Draw() {
    float4 before = Frames.Sample(float3(Point.UV, floor(Frame)));
    float4 after = Frames.Sample(float3(Point.UV, floor(Frame) + 1));
    float4 picture = lerp(before, after, frac(Frame));
    float3 mirrored = Room.SampleLevel(reflect(-Point.ToCamera, Point.Normal), Blur);
    return float4(picture.rgb + mirrored * 0.04, 1);
}
```

- Each slice has edges of its own: nothing of the one beside it shows, however far away it is seen from. Make the size of the picture a multiple of its columns and rows.
- `Edges` is said of each slice, and of the first and the last of a block. Past the last slice of a `Texture2DArray` there is only the last.
- `.Sample`, `.SampleLevel`, `.SampleBias` and `.SampleGrad` read any of them. `.SamplePoint` and `.Load(int3(x, y, slice))` read slices too. `.GetDimensions(width, height, slices)` gives the size of one slice, and how many there are.
- A picture counts as one of the four textures a shader has, however many slices are in it, and all of it is at most 2048 to a side.

## Keeping something from picture to picture {#keeping}

A `[Fragment]` begins from nothing at every point of every picture. What is to go on — water that has been stirred, a cloth that swings, sparks that fall — is kept in a **buffer**, a list of numbers that is still there in the next picture, and brought on by a `[Compute]` function, which draws nothing and writes to it:

```hlsl shader
[Shader("Rippling Pool", Steps = 120, Description = "Water in a bowl, struck by a drop now and then.")]

[Color("Deep")] float3 Deep = float3(0.01, 0.08, 0.12);
[Param("Calm", 0.9, 1)] float Calm = 0.985;
[Param("Bump", 0, 4)] float Bump = 1.5;

static const int SIZE = 96;

// How high the water stands in x, and how fast it rises in y.
[Buffer(Count = SIZE * SIZE)] RWStructuredBuffer<float2> Water;
// How high it was a moment ago, for every place to be worked out from the same.
[Buffer(Count = SIZE * SIZE)] RWStructuredBuffer<float> Before;

int placeOf(int2 at) {
    at = clamp(at, 0, SIZE - 1);
    return at.y * SIZE + at.x;
}

[Compute(Count = SIZE * SIZE)] void Remember(int i) {
    Before[i] = Water[i].x;
}

[Compute(Count = int2(SIZE, SIZE))] void Move(int2 at) {
    float round = Before[placeOf(at + int2(1, 0))] + Before[placeOf(at - int2(1, 0))]
        + Before[placeOf(at + int2(0, 1))] + Before[placeOf(at - int2(0, 1))];
    float rise = (Water[placeOf(at)].y + (round / 4 - Before[placeOf(at)])) * Calm;
    int second = (int)Time;
    float2 drop = float2(hash(second, 0, 1), hash(second, 0, 2)) * SIZE;
    if (frac(Time) < Step && distance((float2)at, drop) < 4) rise -= 0.5;
    Water[placeOf(at)] = float2(Before[placeOf(at)] + rise, rise);
}

float heightAt(float2 uv) {
    float2 place = frac(uv) * SIZE - 0.5;
    int2 corner = (int2)floor(place);
    float2 along = place - corner;
    float top = lerp(Water[placeOf(corner)].x, Water[placeOf(corner + int2(1, 0))].x, along.x);
    float low = lerp(Water[placeOf(corner + int2(0, 1))].x, Water[placeOf(corner + int2(1, 1))].x, along.x);
    return lerp(top, low, along.y);
}

[Fragment] float4 Draw() {
    float2 pixel = float2(1.0 / SIZE, 0);
    float2 slope = float2(heightAt(Point.UV + pixel.xy) - heightAt(Point.UV - pixel.xy), heightAt(Point.UV + pixel.yx) - heightAt(Point.UV - pixel.yx));
    float3 normal = normalize(Point.Normal - (Point.Tangent * slope.x - Point.Bitangent * slope.y) * Bump);
    return float4(Deep * ambientLight(normal) + reflectedLight(normal, 0.05) * 0.3, 1);
}
```

### Buffers {#buffers}

`[Buffer(Count = n)]` stands before a `RWStructuredBuffer` of numbers, vectors, matrices or a [struct](syntax.md#structs) of those, and says how many it holds. `Drops[i]` is one of them, counted from 0. For rows and columns, count along the rows: `Water[at.y * SIZE + at.x]`.

- Everything in a buffer is 0 to begin with.
- Past its ends it reads as 0, and what is written there is lost.
- Every function of the shader reads it: a `[Fragment]`, a `[Vertex]` that moves the mesh by it, and those they call. `[Compute]` functions alone write to it.
- The buffers of a shader may take 16 MB together. A `float` takes 4 bytes and a `float4` 16; a `float3` takes 16 too, and a struct is as large as a whole number of its largest field.

Each material has buffers of its own, and so has each 3D View. They are not saved: they begin anew as the project is opened, and as the shader is written anew. A setting that is changed changes only what is worked out from then on.

### Compute functions {#compute}

`[Compute(Count = n)]` stands before a function that is run once for every place it counts, and takes the number of that place. `Count = int2(w, h)` counts across and down, and the function takes an `int2`; `int3` counts three ways. One function is run for at most 1,048,576 places, and as at a point of a surface each may do the work of 256 image reads.

| Beside `Count` | When it is run |
| --- | --- |
| `At = "Step"` | 60 times a second, as time goes on. So it is without this. |
| `At = "Start"` | Once, before anything else: to set out what is there at first. |

`Step` is how long one step takes, in seconds: a sixtieth, always, so that a movement goes as fast on every computer. Where a picture takes longer than four steps, time in the buffers goes slower than it does outside.

- All the places of a function are worked out side by side, in no order. One that reads what another writes finds what was there before or after, by chance. Copy what is to be read into another buffer first, in a function of its own, as the pool does.
- The functions themselves are run one after another, from the top of the source to its end: each finds what those above it wrote.
- A `[Compute]` function reads the settings, `[Texture]`s, `Camera` and `Time`, which is the time of the step. It belongs to the material and not to any point of it, so it has no `Point`, `Vertex`, `Object`, maps or lights.
- It returns nothing, and `return` ends it for its place.

`Steps =` in the heading runs so many steps before the first picture, up to 600, ten seconds of them: `[Shader("Rippling Pool", Steps = 120)]`. A render is a picture of one moment, and shows what is kept as it is after those, the same each time. So does the first picture of a view.

While the picture of a **Ray Traced** view is gathered, what is kept stands still, as [`Time`](#reading) does.

### Changed by many at once {#interlocked}

`Hits[i] += 1` reads, adds and writes. Where two places do so at the same time, one is lost. An `Interlocked` function does it in one go. It takes a place of a buffer of `int` or `uint`:

| Function | What it does to the place |
| --- | --- |
| `InterlockedAdd(place, x)` | Adds `x`. |
| `InterlockedMin(place, x)`, `InterlockedMax(place, x)` | Keeps the lower, or the higher. |
| `InterlockedAnd(place, x)`, `InterlockedOr(place, x)`, `InterlockedXor(place, x)` | Joins the bits. |
| `InterlockedExchange(place, x, before)` | Puts `x` there. |
| `InterlockedCompareExchange(place, was, x, before)` | Puts `x` there if it holds `was`. |
| `InterlockedCompareStore(place, was, x)` | The same, without saying what was there. |

`before` is a variable that is set to what was there. The first six take it too, at their end, and can do without. `InterlockedAdd(Next[0], 1, place)` gives every one that calls it a number of its own, for a list that is filled by many:

```hlsl shader
[Shader("Counted Dots", Description = "The dots that fall on the left half are gathered in a list, and drawn.")]

[Param("Seed", 0, 100)] int Seed = 1;
[Param("Size", 0.005, 0.05)] float Size = 0.02;

[Buffer(Count = 1)] RWStructuredBuffer<int> Next;
[Buffer(Count = 48)] RWStructuredBuffer<float2> Dots;

[Compute(Count = 48, At = "Start")] void Gather(int i) {
    float2 dot = float2(hash(i, 0, Seed), hash(i, 1, Seed));
    if (dot.x > 0.5) return;
    int place;
    InterlockedAdd(Next[0], 1, place);
    Dots[place] = dot;
}

[Fragment] float4 Draw() {
    float ink = 0;
    for (int i = 0; i < 48; i++) {
        if (i >= Next[0]) break;
        ink = max(ink, step(distance(Point.UV, Dots[i]), Size));
    }
    return float4(lerp(float3(0.8, 0.8, 0.75), float3(0.1, 0.1, 0.3), ink), 1);
}
```

A buffer changed so is changed in no other way than these and a plain `=`: `+=` and `++` on it are errors.

### Waves {#waves}

A graphics card works out many places at the same time, 4 to 128 of them together: a **wave**. Those of one wave can tell one another a number without a buffer, which is much faster than each writing it down:

| Function | What it gives |
| --- | --- |
| `WaveActiveSum(x)`, `WaveActiveProduct(x)`, `WaveActiveMin(x)`, `WaveActiveMax(x)` | Of all the `x` of the wave, together |
| `WavePrefixSum(x)`, `WavePrefixProduct(x)` | Of those before it in the wave, without its own |
| `WaveActiveAllTrue(c)`, `WaveActiveAnyTrue(c)` | Whether `c` holds for all of them; for any |
| `WaveReadLaneFirst(x)` | What the first of them has |
| `WaveIsFirstLane()`, `WaveGetLaneIndex()`, `WaveGetLaneCount()` | Whether it is the first; which it is, from 0; and how many there are |

```hlsl shader
[Shader("Average", Description = "The even gray of four thousand random ones.")]

[Buffer(Count = 1)] RWStructuredBuffer<int> Total;

[Compute(Count = 4096, At = "Start")] void AddUp(int i) {
    int sum = WaveActiveSum((int)(hash(i, 0, 1) * 1000));
    if (WaveIsFirstLane()) InterlockedAdd(Total[0], sum);
}

[Fragment] float4 Draw() {
    float average = Total[0] / 4096.0 / 1000;
    return float4(average, average, average, 1);
}
```

Which places are in a wave, and how many, is the card's to choose. Write so that it comes out the same whatever it chooses, as above. On a card that has no waves each place is a wave of one, and the same code gives the same answer.

## In the Ray Traced view {#ray-traced}

The shader itself draws the surface in both views, and in the **Ray Traced** view its light, its reflections and its shadows are traced. What differs is how each finds the light, and what is beside a point:

- The **Ray Traced** view keeps at most four lights at a point for each sample. Where more reach it, some are drawn by chance and stand for the rest, so a scene of many lights takes more samples to come clean.
- An area light, or a point or spot light with a radius, is one place on the light for each sample there, and in the **Raster** view one direction that stands for the whole of it. An even shading comes out the same; a hard band is softer in the **Ray Traced** view.
- Light on its way through a surface that is half there gets through whole for half of the samples there, and in the **Raster** view comes through half as bright. An even shading comes out the same; a band lit through such a surface is dimmer in the **Ray Traced** view, and in another place in the **Raster** view.
- What `ambientLight` and `reflectedLight` find is traced there, and looked up in the environment and the probes in the **Raster** view. Multiplied and added, it comes out right. A shader that does something else with it, as putting it through a hard step, is answered in the **Ray Traced** view by a guess of that light first, and the traced light follows from there.
- [How a number changes from pixel to pixel](#slopes) is found there by running the shader for the points a pixel to the right and a pixel below as well, which takes longer; what is seen in a mirror or through glass has its pixels as wide as they are there. A point may ask for 16 of them: those past that are 0.

While the 3D View shades plain, in **Wireframe**, **Solid** or **Debug**, no light is drawn, and so nothing of the shader's but its holes and where it moves the mesh.

## Limits {#limits}

A point is drawn in every frame, a few times over, so a `[Fragment]` or `[Vertex]` function may do the work of 256 image reads each time it is asked. The compiler counts each loop at the most its bounds allow, a setting at the top of its range, and refuses a shader that could go past the limit:

```hlsl shader error="Draw could do the work of 1,001 image reads at one point, and may do 256, as it is asked for every one in every frame: shorten its loops, end them on a number or a setting, or lower what a setting they end on goes up to"
[Shader("Too Slow")]

[Fragment] float4 Draw() {
    float3 sum = 0;
    for (int i = 0; i < 4000; i++) sum += sin(Point.Position * i);
    return float4(sum, 1);
}
```

[Limits and performance](limits.md) says what each kind of work costs.
