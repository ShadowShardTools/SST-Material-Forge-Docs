---
title: Node categories
description: The categories of the node menu, in the order a graph is built, and the nodes each one holds.
sidebar_position: 3
---

The menu lists them in the order a graph is built: make something, change it, read a surface out of it, then the plumbing that carries values about.

| Category | What it holds |
| --- | --- |
| 2D Noise | 2D Fractal Noise, 2D Worley Noise, 2D White Noise, 2D Blue Noise, 2D Anisotropic Noise, 2D Gabor Noise, 2D Wave Noise, 2D Flake Noise, 2D Curl Noise — every one tiles, with Scale, Seed and the Shape settings (Warp, Warp Scale, Warp Detail, Stretch) in the same places; see 2D Noise, below. |
| Patterns | Bricks, Tiles, Shape, Checkerboard, Grid, Scatter, and Text and SVG, which draw words and vector images (see [Text and drawings](./node-families/text-and-drawings.md)) |
| 2D Splines | 2D Spline Path, 2D Spline Paths, 2D Spline Circle, 2D Spline Shape, 2D Spline Growth, 2D Spline Flow Lines, 2D Spline Trace, 2D Spline Text Outline; 2D Spline Render, 2D Spline Fill, 2D Spline Text, 2D Spline Ribbon, 2D Spline Direction Field, 2D Spline Scatter; 2D Spline Transform, 2D Spline Reverse, 2D Spline Smooth, 2D Spline Randomize, 2D Spline Warp, 2D Spline Sample, 2D Spline Profile, 2D Spline Trim, 2D Spline Dash, 2D Spline Offset, 2D Spline Wiggle, 2D Spline Resample, 2D Spline Simplify, 2D Spline Hang, 2D Spline Append, 2D Spline Join, 2D Spline Connect, 2D Spline Pick, 2D Spline Loft, 2D Spline Loft Ribbon, 2D Spline Instancer, 2D Spline Array |
| Gradients | Gradient, the ramps and the splits |
| Values | Constant (any value type, from a boolean to a color, an imported image, a matrix, a named choice or a gradient), Random Float, Random Color, Image Statistics |
| Adjustments | Levels, Curves, HSL, Vibrance, Shadows/Highlights, Contrast, Color Correct, Gradient Map, Color Bands, Dither, Colorspace Conversion, Replace Color, Color Key, Luminance, Temperature, White Balance, Remove AO, Soft Threshold, Value Squeeze, Value Band, Value Cycle, Auto Range, Equalize, Color Match |
| Effects | Blur, Sharpen, High Pass, Morphology, Glow & Shadow, Denoise, Anti-Aliasing, Edge Detect, Emboss, Pixelate, Bevel, Kuwahara, Erosion, Flatten Lighting |
| Transform | UV Transform, Perspective Pin, Crop, Auto Crop, Mirror, Skew, Swirl, Tile It, Anti-Tile, Make Seamless, Polar Transform, Warp |
| Composite | Blend, Height Mix |
| Masks | Find Islands (+ Island Random Value, Island Random Color, Island Random Pick, Island Order, Island UV, Island Size, Island Ramp, Island Stamp, Island Sample Color), Distance, Facing Mask |
| 2D SDF | 2D SDF Shape, 2D SDF Combine, 2D SDF Blend, 2D SDF Modify, 2D SDF Transform, 2D SDF Scatter, 2D SDF to Mask, Mask to 2D SDF, Spline to 2D SDF |
| Surface | Height to Normal, Height to Curvature, Height to AO, Height to Shadow, Height to Bent Normal, Normal to Height, Normal to Curvature, Normal to AO, Normal to Bent Normal, Normal to Roughness, Normal Blend, Normal Normalize, Normal Rotate, Normal UV Transform, Fresnel, IOR, UV, which gives the texture coordinates as a signal, or a model's own set of them, Model Data Extract, which draws a model's own data onto its texture coordinates, and Model Bake, which bakes maps from models (see [Baking maps from models](../how-to/baking-from-models/index.md)) |
| Channels | Extract, Convert, Combine 2–4, Separate 2–4, Rearrange Channels, Premultiply Alpha, Structure Split, Structure Combine (see [Structures](../how-to/subgraphs-and-structures.md#structures)) |
| Math | Opens into sub-headings. **Arithmetic**: Add, Subtract, Multiply, Divide, Multiply Add, Difference, Negate, Reciprocal, Absolute Value, One Minus, Modulo. **Exponents**: Power, Safe Power, Square Root, Reciprocal Square Root, Exponential, Log. **Range**: Clamp, Saturate, Minimum, Maximum, Smooth Minimum, Smooth Maximum, Remap, Fractional Part, Wrap, Ping-Pong. **Rounding**: Floor, Ceiling, Round, Truncate, Sign, Step, Snap, Posterize. **Trigonometry**: the sines, cosines and tangents, their inverses and hyperbolic forms, and degrees to radians and back. **Waves**: Sine, Triangle, Square and Sawtooth waves of period 1. **Interpolation**: Lerp, Slerp, Inverse Lerp, Smoothstep, Smootherstep, Bias, Gain, Ease. **Vector**: Vector Distance, Dot Product, Cross Product, Reflect, Refract, Projection, Rejection, Normalize, Length, Rotate Vector, Reduce Components, Matrix Transform — which read a color as a direction rather than as three numbers. **Matrix**: Matrix Compose, Construction, Determinant, Inverse, Multiply, Split and Transpose — one 2 × 2, 3 × 3 or 4 × 4 matrix for the whole image |
| Conditional | If, If Greater, If Greater or Equal, If Less, If Less or Equal, If Equal, If Not Equal, Switch, And, Or, Xor, Not |
| Routing | Teleport Send and Teleport Receive, which carry a wire across the graph without drawing it (see [Organising a graph](../how-to/organising-a-graph.md)); a reroute, made by double-clicking a wire, is one too. Repeat Start and Repeat End run the nodes between them several times over (see [Running a subgraph several times](../how-to/subgraphs-and-structures.md#repeat)) |
| Inputs | Not in the menu: the Input node, which reads one of the graph's own inputs, is made by dragging an input out of the Inputs list |
| Subgraphs | Your subgraphs; the Output node is part of the graph rather than something to add |
| Material | The Output node, one per material, Material Extract, Material Blend and Material Adjust (see [Materials on one wire](../how-to/subgraphs-and-structures.md#materials-on-one-wire)), PBR Range Check, Specular to Metallic (a specular/glossiness material’s maps as metallic/roughness ones), and the package's materials used as nodes |

Hover a node in the menu for a description of what it does. Select it and the **?** at the top of Properties shows what it does, what its ports take and give, and what each of its settings does.
