---
title: Math
sidebar_position: 21
description: How the Math nodes treat channels, division by zero and other edge cases, and the ones worth knowing by name.
---

Every Math node works on each channel its inputs carry, a Vector 4's fourth included, so a channel-packed mask goes through Add or Multiply whole. A grayscale input is one number for every channel, so multiplying a color by a grayscale scales all of it. A result narrower than four channels keeps A's alpha.

A Math node never hands on a value that would break the nodes after it. Division, Modulo and Reciprocal by zero give 0; Power of a negative number takes a whole exponent (−2 squared is 4) and gives 0 for a fractional one, which has no real answer; and a result too large to hold is kept at the largest value there is rather than becoming infinite. Reflect and Refract normalize their normal first, so only its direction counts.

Bounds — Clamp's and Remap's, a Step's Edge — are typed rather than slid, so a height in centimetres or a value from 0 to 255 is clamped or remapped as easily as one from 0 to 1. Lerp, Inverse Lerp and Remap each have a switch that keeps the result within its range.

A few nodes are worth knowing by name. **Smooth Minimum** and **Smooth Maximum** merge two heights with a rounded fillet where Minimum and Maximum leave a crease. **Wrap** and **Ping-Pong** repeat a ramp, as a sawtooth and as a triangle. **Snap** rounds to a step of any size. **Bias** and **Gain** bend 0 to 1 toward one end or into an S-curve, keeping the ends where they are. **Rotate Vector** turns a flow or a normal about an axis, Z by default, and **Reduce Components** folds a vector into one number, its largest channel for a packed mask.
