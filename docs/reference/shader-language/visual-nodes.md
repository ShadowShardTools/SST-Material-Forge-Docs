---
title: The nodes of visual effects
description: "Every node a render effect can be built from, by category, and what each does."
sidebar_position: 17
---

Every node of the graphs that make a [render effect](./visual-graphs.md), by category, as the node menu lists them. A [shader subgraph](../../how-to/subgraphs-and-structures.md#shader-subgraphs) is built from the same nodes, and ends in the **Output** listed under Subgraphs. Hover a node's settings and ports in the editor, or press <kbd>F1</kbd> over it, for what each of them does.

## Frame {#frame}

| Node | What it does |
| --- | --- |
| **Frame Color** | The picture, or the light, as the effects before this one left it. |
| **Frame Depth** | How far what the pixel shows is from the camera, in meters along the way it looks. Only the Raster view has it: an effect that reads it is left out of the Ray Traced view. |
| **Depth Fade** | How far off what the pixel shows is, as a share: 0 at Near or closer, 1 at Far or farther. Only the Raster view has it: an effect that reads it is left out of the Ray Traced view. |
| **Frame Normal** | Which way the surface the pixel shows faces, 1 long; 0 where nothing is. Only the Raster view has it: an effect that reads it is left out of the Ray Traced view. |
| **Frame Roughness** | How rough the surface the pixel shows is: 0 is a mirror. Only the Raster view has it: an effect that reads it is left out of the Ray Traced view. |
| **Frame Occlusion** | How open the surface the pixel shows is to the light from all round. Only the Raster view has it: an effect that reads it is left out of the Ray Traced view. |
| **Frame Before** | What this effect itself left in the frame before: for trails, and anything that builds up over time. The view draws at full rate while an effect reads it. |
| **World Position** | Where in the world what the pixel shows is, in meters. Only the Raster view has it: an effect that reads it is left out of the Ray Traced view. |
| **Look Direction** | The way the eye looks through the pixel, in the world, 1 long. |
| **Camera** | Where the camera is and how it is turned. |
| **Screen** | Where the pixel is in the picture, and how large the picture is. |
| **Time** | Time since the view was opened. The view draws at full rate while an effect reads it; in a camera render it is 0. |
| **Render Effect Output** | What the effect leaves in the frame’s place. Drawn says when: over the light, over the finished picture, or instead of one of the view’s own steps. |

## Passes {#passes}

| Node | What it does |
| --- | --- |
| **Pass** | Draws what is wired in to an image once, and gives that image. Read it as often as you like, at any place: what is wired in is not worked out again for each. Nodes that read around a pixel, such as Blur, read it directly. |
| **Read Image** | Reads a pass, or the frame, at a place you choose: to move it, bend it, or look at a neighboring pixel. Anything else wired in is drawn to an image first. |
| **Last Round** | In a Pass that repeats, what the round before left: change it and wire it to the Pass, and each round goes a step on from the last. It is of the Pass it leads to. Only nodes that work pixel by pixel can stand between the two, not those that draw a pass of their own, such as Blur. |
| **Buffer** | A list of numbers that is still there in the next frame: a count, a level that eases over, where a thousand sparks are. All are 0 at first. Compute nodes write to it and Read Buffer nodes read it. |
| **Read Buffer** | One place of a buffer. It gives what this frame’s Compute nodes have written there; or what the last frame left, inside the Compute that writes it and in all that Compute itself needs. |
| **Write Buffer** | Puts a value in a place of a buffer, in place of what was there. Wire it to a Compute node, which says how often it is done. |
| **Add to Buffer** | Adds to a place of a buffer of whole numbers. Many pixels can add to one place at once and none is lost: for counting them, or adding them up. Wire it to a Compute node, which says how often it is done. |
| **Compute** | Does what is wired to it many times over in every frame, all of them side by side: once for each pixel of a picture, or as many times as you say. It is done before anything that reads what it writes. Of several that write to one buffer, those run once are first, then those with a Write Buffer, then those that only add; After sets it otherwise. |
| **Compute Place** | In what leads to a Compute node, which of its many runs this is. |

## Values {#values}

| Node | What it does |
| --- | --- |
| **Number** | A number typed in. |
| **Color** | A color picked. |
| **Boolean** | A yes or a no. |
| **Math Constant** | A number mathematics has a name for. |
| **Random Float** | A number picked at random, the same everywhere. For one that differs from place to place, use a noise. |
| **Temperature Color** | The color something glows at a temperature: red coals, a warm lamp, daylight, a blue star. |

## 2D Noise {#2d-noise}

| Node | What it does |
| --- | --- |
| **2D White Noise** | A random value for each cell of a grid, with nothing smooth between. |
| **2D Value Noise** | Soft blotches: a random value at each corner of a grid, blended between. |
| **2D Gradient Noise** | Smooth hills and valleys of one size, with no grid to be seen. |
| **2D Fractal Noise** | Layers of finer and finer noise: clouds, stains, terrain, smoke. |
| **2D Worley Noise** | Cells around scattered points: stones, scales, cracks, bubbles. |
| **3D Fractal Noise** | Layers of noise through space rather than across the picture: read at World Position, it holds to the surfaces. |

## Patterns {#patterns}

| Node | What it does |
| --- | --- |
| **Checkerboard** | Squares of two values, by turns. |
| **Stripes** | Straight lines side by side. |
| **Grid** | Lines crossing in squares. |
| **Dots** | Round dots in rows. |
| **Bricks** | Rows of bricks, every other row moved along. |
| **Hexagons** | Six-sided cells, as in a honeycomb. |
| **Circle** | A disc, or an oval. |
| **Ring** | A circle’s outline. |
| **Rectangle** | A box, its corners rounded or not. |
| **Polygon** | A shape of so many equal sides. |
| **Star** | A star of so many points. |
| **Gradient** | A ramp from 0 to 1 across the picture, out from a point, or round one. |

## Adjustments {#adjustments}

| Node | What it does |
| --- | --- |
| **Contrast** | Pushes values away from a middle, or pulls them toward it. |
| **Saturation** | Makes colors stronger or grayer, their brightness staying. |
| **Vibrance** | Strengthens the grayer colors more than those already strong. |
| **HSL** | Turns the hue round, and changes how strong and how light the color is. |
| **Exposure** | Brightens or darkens as a camera does, in stops. |
| **Levels** | Sets what becomes black and what becomes white, and bends what is between. |
| **Lift Gamma Gain** | Tints and moves the shadows, the middle tones and the highlights apart. |
| **Invert** | 1 minus the color: a negative. |
| **Luminance** | How bright a color looks, as one number: green counts most and blue least. |
| **Tint** | Colors a picture with one color, keeping its brightness. |
| **White Balance** | Warms or cools the picture, and leans it toward green or magenta. |
| **Color Bands** | Cuts a color into flat levels, each channel apart or its brightness alone. |
| **Replace Color** | Changes one color, and those near it, into another. |
| **Color Key** | A mask of where a color is. |
| **Colorspace Conversion** | Reads a color as numbers of another kind. |
| **Gradient Map** | Colors a picture by its brightness, or any number by a ramp: 0 takes the gradient’s start, 1 its end. |
| **Dither** | Turns a smooth value into a pattern of dots of two or more flat levels, as old screens and print do. |

## Effects {#effects}

| Node | What it does |
| --- | --- |
| **Kuwahara** | Smooths the picture without crossing its edges, which leaves it looking painted: each pixel takes the color of whichever patch around it is the most even. |
| **Denoise** | Smooths what is nearly one color and leaves edges alone. |
| **Median** | Gives each pixel the most ordinary color of the nine around it: single odd pixels go, edges stay. |
| **Grow and Shrink** | Spreads the light parts of the picture over the dark, or the dark over the light. |
| **Blur** | Softens the picture evenly all round. |
| **Directional Blur** | Smears the picture along a line. |
| **Radial Blur** | Smears the picture out from a point, as if rushing toward it. Of a bright part alone, added to the picture, it makes rays of light. |
| **Spin Blur** | Smears the picture round a point, as a wheel turning. |
| **Lens Blur** | Blurs as a lens out of focus does: every bright point opens into a disc. Wire a value into Radius to blur in places: Depth Fade for a far background, a Gradient for a tilted lens. |
| **Glow** | Light that spills from the bright parts of the picture over what is around them. |
| **Sharpen** | Makes edges crisper by adding what a blur would take away. |
| **Edge Detect** | Lines where the picture changes from one color or brightness to another. |
| **Outline** | Lines along the shapes of the scene: where one thing stands in front of another, and along creases. Only the Raster view has what it reads. |
| **Emboss** | The picture as if pressed into gray paper and lit from one side. |
| **Halftone** | The picture as printed dots or lines: larger where it is darker. |
| **Crosshatch** | Pen strokes that cross where the picture is darker, one more layer for each step down. |
| **Pixelate** | The picture in large square blocks. |
| **Chromatic Aberration** | Pulls red and blue apart toward the edges of the picture, as a cheap lens does. |
| **Vignette** | Darkens the picture toward its corners, or colors it. |
| **Film Grain** | Fine noise over the picture, another every frame, as film has. |
| **Scanlines** | The dark lines and color stripes of an old screen. |
| **Fog** | Fades what is far off into a color, thicker near the ground where asked. Only the Raster view has the distance it reads. |
| **Trails** | What moves leaves a fading trail. It builds on what this effect left in the frame before, so wire it last. |

## Transform {#transform}

| Node | What it does |
| --- | --- |
| **Tiling and Offset** | Repeats what is drawn so many times, and slides it along. |
| **Rotate** | Turns what is drawn about a point. |
| **Scale** | Makes what is drawn larger or smaller about a point. |
| **Polar Transform** | Bends straight across into round: how far out becomes across, and the way round becomes down. |
| **Swirl** | Winds what is drawn around a point, most at its middle. |
| **Bulge** | Swells or pinches what is drawn around a point, as a round lens laid on it. |
| **Radial Shear** | Drags what is drawn round a point, more the farther out it is. |
| **Skew** | Leans what is drawn to one side. |
| **Mirror** | Folds what is drawn, so one side is the other’s reflection. |
| **Kaleidoscope** | Repeats one slice of what is drawn all round a point, every other one mirrored. |
| **Pixelate UV** | Snaps places to the middle of large squares, so what is read there turns to blocks. |
| **Warp** | Pushes each place by a value: wire a noise in for heat haze, water or old glass. |
| **Lens Distortion** | Bows straight lines out or in, as a wide or a long lens does. |
| **Flipbook** | Shows one picture after another of a sheet of them. |
| **Square UV** | The place in the picture measured alike both ways, so a circle drawn there is round whatever the picture’s shape. |

## Composite {#composite}

| Node | What it does |
| --- | --- |
| **Blend** | Lays one value over another, mixed as the mode says. |
| **Alpha Over** | Lays a color over another by its alpha, and gives the alpha of the two together. |

## Surface {#surface}

| Node | What it does |
| --- | --- |
| **Fresnel** | 0 where the surface faces the eye, 1 where it turns away: the rim of a shape. |
| **Bumpy Normal** | Roughs up the way a surface faces with bumps through space: no seams, and no map needed. |
| **Normal Strength** | Makes what a Normal map says stronger or weaker, against the way the surface would face without it. |
| **Normal Blend** | Leans one direction toward another. |
| **Facing Mask** | A mask of what faces a way: up for snow and dust, down for drips and moss. |
| **Height to Normal** | Which way a picture taken as heights would face: light is high. |

## Channels {#channels}

| Node | What it does |
| --- | --- |
| **Combine 2** | Puts two numbers together as one value: a place, a size. |
| **Combine 3** | Puts three numbers together as one value: a color, a direction. |
| **Combine 4** | Puts four numbers together as one value: a color and its alpha. |
| **Separate** | Takes a value apart into its numbers: a color’s red, green, blue and alpha. |
| **Rearrange Channels** | Gives a value’s numbers in another order, or one of them in several places. |
| **Flip Channels** | Turns a value’s numbers round, each on its own: 0 to 1 becomes 1 to 0, or a direction points the other way. |
| **Channel Mixer** | Makes each of a color’s channels out of all three. |

## Math {#math}

| Node | What it does |
| --- | --- |
| **Add** | A plus B. |
| **Subtract** | A minus B. |
| **Multiply** | A times B. |
| **Divide** | A divided by B. Dividing by 0 gives 0. |
| **Modulo** | What is left of A once B has gone into it as often as it can, on the same side of 0 as B: it repeats the same way below 0 as above. Of a B of 0 it is 0. |
| **One Minus** | 1 minus the value: 0 becomes 1 and 1 becomes 0. |
| **Absolute Value** | The value without its sign. |
| **Negate** | The value with its sign turned round. |
| **Reciprocal** | 1 divided by the value. Of 0 it is 0. |
| **Multiply Add** | The value times Multiply, plus Add. |
| **Difference** | How far apart A and B are, never below 0. |
| **Power** | The value raised to Exponent. A value below 0 has a power for a whole exponent: −2 squared is 4. For any other it gives 0, as 0 does for an exponent below 0. Safe Power goes on through 0 instead. |
| **Safe Power** | The value raised to Exponent as if it had no sign, which it then gets back: a curve that goes on through 0 without a break. |
| **Square Root** | The square root of the value; 0 below 0. |
| **Reciprocal Square Root** | 1 divided by the square root of the value; 0 at 0 and below. |
| **Log** | The logarithm of the value: what the base is raised to to give it. |
| **Exponential** | The base raised to the value. |
| **Fractional Part** | What is after the point: a ramp from 0 to 1 that starts again at each whole number. |
| **Clamp** | The value held between Min and Max. |
| **Saturate** | The value held between 0 and 1. |
| **Minimum** | The smaller of A and B. |
| **Maximum** | The larger of A and B. |
| **Remap** | Moves a value from one range to another: From Min becomes To Min, From Max becomes To Max, and what is between follows. What is outside goes on past the ends, unless Clamp holds it. |
| **Wrap** | The value brought back between Min and Max by going round: past Max it goes on from Min. |
| **Ping-Pong** | The value folded back and forth between Min and Max: up to Max, back down to Min, over and over. |
| **Smooth Minimum** | The smaller of A and B, the corner where they meet rounded off. |
| **Smooth Maximum** | The larger of A and B, the corner where they meet rounded off. |
| **Floor** | The whole number at or below the value. |
| **Ceiling** | The whole number at or above the value. |
| **Round** | The nearest whole number. |
| **Truncate** | The value with what is after the point cut off. |
| **Sign** | 1 above 0, −1 below it, and 0 at 0. |
| **Step** | 1 where the value is at Edge or above, 0 below it: a hard cut. |
| **Posterize** | The value taken down to the step below it, of so many in each whole number. For flat bands from black to white, use Color Bands. |
| **Snap** | The nearest multiple of Increment. One of 0 leaves the value as it is. |
| **Sine** | The sine of an angle in radians: a wave between −1 and 1. |
| **Cosine** | The cosine of an angle in radians: a wave between −1 and 1 that starts at 1. |
| **Tangent** | The tangent of an angle in radians. |
| **Arcsine** | The angle, in radians, whose sine is the value. |
| **Arccosine** | The angle, in radians, whose cosine is the value. |
| **Arctangent** | The angle, in radians, whose tangent is the value. |
| **Arctangent 2** | The angle, in radians from −π to π, of the point that is X across and Y up. |
| **Hyperbolic Sine** | The hyperbolic sine of the value. |
| **Hyperbolic Cosine** | The hyperbolic cosine of the value. |
| **Hyperbolic Tangent** | The hyperbolic tangent of the value: it flattens smoothly toward −1 and 1. |
| **Degrees to Radians** | An angle in degrees as one in radians. |
| **Radians to Degrees** | An angle in radians as one in degrees. |
| **Sine Wave** | A smooth wave between 0 and 1, one for each whole number. |
| **Triangle Wave** | Straight up from 0 to 1 and straight back, once for each whole number. |
| **Square Wave** | 0, then 1 for the last Width of each whole number. |
| **Sawtooth Wave** | Straight up from 0 to 1, then at once back to 0, once for each whole number. |
| **Lerp** | Blends from A to B: A where T is 0, B where it is 1, a mix between. |
| **Inverse Lerp** | How far the value is from A to B: 0 at A, 1 at B. |
| **Smoothstep** | 0 up to Min, 1 from Max on, and an S-shaped slope between: a soft cut. Min above Max turns it round, and with both the same it is a hard cut. |
| **Smootherstep** | As Smoothstep, with a slope that starts and ends softer still. |
| **Bias** | Bends the range from 0 to 1 up or down, its ends staying put: what was 0.5 becomes Bias. |
| **Gain** | An S-shaped curve through the middle of the range from 0 to 1, which stays put with its ends: above 0.5 it is steeper there, for more contrast, and below it flatter. |
| **Ease** | Bends values from 0 to 1 along one of the curves things are moved by: slow at the start, slow at the end, overshooting or bouncing. |
| **Dot Product** | How far two vectors point the same way: for directions, 1 when they are alike, 0 at a right angle, −1 when opposite. |
| **Cross Product** | The vector at a right angle to both A and B. |
| **Normalize** | The vector made 1 long, keeping its direction. One of no length stays 0. |
| **Length** | How long a vector is. |
| **Vector Distance** | How far apart two points are. |
| **Reflect** | The direction something leaves in after bouncing off a surface. Only the direction of the normal counts; one of no length leaves it as it came. |
| **Refract** | The direction light goes on in as it enters another material. Only the directions of both count. 0 where it is thrown back instead. |
| **Projection** | The part of A that lies along B. |
| **Rejection** | The part of A at a right angle to B. |
| **Rotate Vector** | Turns a vector about an axis. About Z, the axis it starts with, two numbers turn in the picture, clockwise. An axis of no length turns nothing. |
| **Reduce Components** | One number of all those a value is made of: the least, the most, their sum or their average. |
| **Slerp** | Turns A into B by T along the arc between them, at an even pace, where Lerp cuts straight across and leaves a direction too short. Alike or opposite, they are blended as Lerp does. |
| **Sphere Mask** | 1 inside a ball, or a circle in a picture, and 0 outside it, with a soft edge. |
| **Matrix Compose** | A matrix of a scale, then a turn, then a move. Wire it into Matrix Transform to use it, or into Matrix Multiply to put another after it. |
| **Matrix Construction** | A matrix of vectors, as its columns or its rows. A vector of fewer numbers is filled out by those that change nothing, as one left unwired is. |
| **Matrix Split** | A matrix’s columns or rows, each a vector. A matrix smaller than the size chosen is filled out by the numbers that change nothing. |
| **Matrix Transform** | A vector moved, turned and stretched by a matrix. A matrix of three numbers a side works on the first three of the vector, and what is past them stays; a vector of fewer is made longer first. |
| **Matrix Multiply** | What A does after what B does, as one matrix, as large as the larger of the two. |
| **Matrix Inverse** | The matrix that undoes this one. One that flattens what it moves cannot be undone, and gives one that changes nothing. |
| **Matrix Transpose** | The matrix with its rows as its columns. Of one that only turns, it is the turn back. |
| **Matrix Determinant** | How much a matrix stretches an area, or a volume: 1 for a turn or a move, 0 where it flattens, below 0 where it mirrors. |

## Conditional {#conditional}

| Node | What it does |
| --- | --- |
| **Compare** | Compares two numbers, and gives a yes or a no. |
| **If** | Gives one value where the condition is yes and another where it is no. Both are worked out. |
| **And** | Yes where both are yes. |
| **Or** | Yes where either is yes. |
| **Xor** | Yes where one is yes and the other is no. |
| **Not** | Yes where it is no, and no where it is yes. |
| **Any or All** | Asks each of a value’s numbers whether it is above 0. |
| **Keyword** | Gives the value wired to the choice a keyword is set to. Wire an input to it that has Keyword on in its Properties: a Boolean gives the node an On and an Off, an Enum one port for each of its choices. Only the chosen branch goes into the shader, with the passes and settings it needs, so what is not chosen costs nothing. |

## Custom {#custom}

| Node | What it does |
| --- | --- |
| **Code** | A function you write in the Code panel: its arguments are the node’s inputs, and what it returns is its output. For what would take many nodes, or a loop. Press Edit Code in its Properties to open it. |

## Subgraphs {#subgraphs}

| Node | What it does |
| --- | --- |
| **Output** | The shader subgraph’s results: every output declared here becomes a port on the nodes using it. |
