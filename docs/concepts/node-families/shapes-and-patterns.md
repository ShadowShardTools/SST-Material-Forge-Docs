---
title: Shapes and patterns
description: The Shape node and its shapes, outlines, rounding and stretch; Checkerboard, Grid and the scatters.
sidebar_position: 2
---

The **Shape** node draws one shape as a mask. Choose it from **Shape**:

- **Circle**, **Square** and **Diamond**, and **Dome** — a circle that rises to a rounded height in the middle rather than being flat, ready for Height to Normal.
- **N-gon**, a regular polygon of **Sides** sides, and **Star**, of **Points** points whose hollows reach in to **Inner Radius** — near 1 is a polygon with a slight dent between points, 0.4 the classic star.
- **Cloverleaf**, **Heart**, **Teardrop**, **Crescent** (a disc with a **Bite** taken out) and **Gear** (with **Teeth** cut **Tooth Depth** into its rim).
- **Pie**, a slice **Sweep** degrees wide, and **Arc**, a curved band of the same.
- The shapes it shares with 2D SDF Shape: **Ellipse**, **Rhombus**, **Parallelogram** (**Skew**), **Trapezoid** (**Top Width**), **Triangle**, **Isosceles Triangle**, **Hexagram**, **Egg** (**Point**), **Vesica** (**Narrowness**), **Cut Disk** (**Kept**), **Tunnel**, **Stairs** (**Steps**) and **Capsule** (**Top Size**).
- The drawn ones, whose width is **Thickness**: **Line**, a bar with round ends; **Cross**; **X**; **Arrow**; **Chevron**; and **Spiral**, wound **Turns** times from the centre out.

Each shape faces up where it has a way to face — a polygon's point, a pie's opening, an arrow's head — and **Rotation** turns it clockwise from there. **Size** is how far across it reaches, **Centre** places it, y measured down as the image is seen, and a shape placed across an edge comes back in at the opposite one, so it tiles. Three settings change any shape:

- **Stretch X** and **Stretch Y** make it wider or taller: a circle becomes an ellipse, a square a rectangle. An Ellipse, Rhombus, Isosceles Triangle or Tunnel stretched keeps an exact edge, as 2D SDF Shape's **Aspect** does.
- **Corner Rounding** rounds the corners of the shapes that have them — squares, polygons, stars, pies, crosses, gears, arrows and the shapes from 2D SDF Shape — keeping their flat sides where they were.
- **Outline** keeps only a band **Outline Width** wide inside the edge: a ring from a circle, a frame from a square, a star drawn as a line.

**Softness** fades the edge inward. Shape draws a single shape; for many of them, feed it into **Scatter**. Shape is the quick way to a mask in one node; to join shapes smoothly, cut one from another, offset, ring or repeat them, start from **2D SDF Shape** instead (see [2D signed distance fields](./sdf.md)).

**Checkerboard** and **Grid** fill the image with **Columns** cells across and **Rows** down — whole numbers, so either always tiles. Checkerboard alternates white squares and black, the bottom-left square white: color it with a **Gradient Map**, or use it as a mask. Grid draws white lines on black, **Thickness** being a share of a cell's shorter side, so the lines are as thick across as down however unlike the columns and rows. Its **X Offset** slides each row along by that share of a cell more than the row below it, and **Y Offset** does the same for columns, downward: 0.5 gives brickwork, and a smaller offset steps the rows into a diagonal. A grid stays seamless when the offset adds up to whole cells over the image — X Offset times Rows, and Y Offset times Columns, each a whole number.

**Scatter** places its **Pattern** many times over the image. Its **Shapes** setting says what each copy is: on **Single**, that one image; on **Multi**, one of several shapes picked at random — the fields of a structure on its **Shapes** input, put together with **Structure Combine**, up to 16, each at its own size. **2D Spline Scatter** and **2D SDF Scatter** have the same choice. Every scatter — Scatter, **2D SDF Scatter**, **2D Spline Scatter** and **2D Spline Instancer** — has the same settings, meaning the same thing on each:

- **Mode** says where the copies go. Over an area: **Grid** lays **X Amount** by **Y Amount**, every other row moved along by **Stagger** (half gives brickwork), each copy **Scale** of its cell across; **Random** places **Count** copies **Size** across anywhere, spread evenly enough that none is far from the next but in no grid — pebbles, rivets, debris; **Radial** puts **Count** copies in a ring **Radius** from the middle, and **Face Outward** turns each to point away from it. Along a curve: **Even** spaces **Count** copies along each curve by distance, **Random** puts them anywhere along it.
- **Rotation** turns every copy clockwise. **Random Scale** shrinks each copy by up to that share of its size, **Random Rotation** turns it up to that many degrees either way, and **Random Offset** moves it either way by up to half that share of the way to its neighbour — across its cell, round the ring or along the curve. **Random Value** darkens each copy of an image by up to that much; on Scatter, **Random Hue** turns each copy's colors round the color wheel and **Random Saturation** greys them. Over an area, **Random Quarter Turns** turns each copy a whole quarter at random, and **Random Flip X** and **Random Flip Y** are the chance each copy is mirrored. Each comes from its own part of the **Seed**, so turning one up leaves the others as they were.
- On Scatter, a **Color** image tints each copy with its color under the copy's centre, one color a copy: a gradient or a noise gives every copy its own tint.
- **Density** thins the copies out, and a **Mask** thins them where it is dark — read once per copy, so a copy is wholly there or wholly gone. A map on Scale, Size or Density is read the same way, under each copy's centre, so a copy is one size throughout.
- On Scatter, a **Direction** map — a vector in red and green, or an angle — turns each copy to point its way (**Turn Copies**) and moves it that way (**Move Copies**). Its **ID**, **Copy UV** and **Centre** outputs tell the copy that shows at each pixel, for coloring, shading or masking each copy on its own.
- **Blend**, on the scatters of images, decides what overlapping copies do: **Max** joins them, which is what a height or a mask wants; **Add** accumulates; **Over** lets later copies cover earlier ones by their alpha.

A scatter tiles: a copy running off one edge is the same copy arriving at the other.
