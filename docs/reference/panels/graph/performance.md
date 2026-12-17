---
title: Reading a graph's cost
description: What the Graph panel's footer says about size, memory and time, how to read the GPU cost heatmap and its key, and what to change when a graph is slow or runs out of GPU memory.
sidebar_position: 6
---

Every node runs on the graphics card, and the Graph panel says what that costs: the footer for the graph as a whole, the heatmap node by node. How evaluation works — what runs when, and what is kept — is explained in [Graphs and evaluation](../../../concepts/graphs-and-evaluation.md).

## The footer {#footer}

| Readout | What it means | What to do about it |
| --- | --- | --- |
| *N* selected, *N* nodes | How many nodes are selected, and how many the graph has | — |
| Size, *2048 × 2048* | The resolution the graph is evaluated at: its own **Resolution**, or lower for now where the GPU ran out of memory | Lower the material's Resolution while you work; exports and bakes have sizes of their own |
| **Live at *N*** | At its Resolution the material needs more GPU memory at once than node outputs may hold. Edits are shown at *N*; once they settle, the full size is rendered in tiles. Point at it for how much it needs and the budget | Nothing need be done: exports and bakes use its Resolution. A larger **GPU memory for node outputs** in **Settings → Editor** shows more of it whole |
| **Not enough GPU memory for *N*** | The card ran out at its Resolution, so the graph is shown smaller for now. Its Resolution stays, and exports and bakes still use it | It is tried again when there is room: a larger budget, a material closed, or its Resolution chosen again |
| **Held in 16-bit float** | The card ran out at 32-bit float, so node outputs are held at half precision for now. Its Precision, exports and bakes are unchanged | As above, or choose 16-bit float as its Precision |
| Memory, *1.2 GB* | The GPU memory evaluated node outputs hold now, in every graph. Point at it for the budget they may hold | See [Resolution and GPU memory](../../../concepts/resolution-and-gpu-memory.md) |
| Time, *12.4 ms* | How long the graph last took to evaluate | Turn on the heatmap to see where the time goes |
| **Evaluating… (*N*)** | Evaluating now, *N* nodes still to run | Wait; the thumbnails fill in as their nodes finish |
| **Materials held** | The editor restarted after a problem and is holding materials back: nothing is evaluated until **Show materials** is chosen | See [Recovering work](../../../how-to/recover-work.md) |

## The GPU cost heatmap {#heatmap}

![The heatmap on: a strip under each node's title giving its GPU time in a color from dark to bright yellow, and the GPU µs key in the corner of the canvas](/img/guide/graph/heatmap.png)

**GPU cost heatmap** — the flame in the header — measures how long each node takes on the graphics card. Turning it on evaluates every open graph once more, to measure it, and keeps measuring while it is on. It is on or off in every Graph panel at once.

Each node then shows a **heat strip** under its title: its time, *842µs* or *3.18ms*, on a color that runs from near black for the cheapest through purple, red and orange to pale yellow for the costliest. Point at it for *GPU time …*. A node shows **?** in cyan, its hint *GPU time not measured*, until it is measured, or where it cannot be.

The key, **GPU µs**, sits in the bottom right corner of the canvas — above the mini map when the map is there — and gives the range of each color in microseconds:

| Row | Microseconds |
| --- | --- |
| 1 | 0–3 |
| 2 | 4–7 |
| 3 | 8–15 |
| 4 | 16–31 |
| 5 | 32–63 |
| 6 | 64–127 |
| 7 | 128–255 |
| 8 | 256–511 |
| 9 | 512–1023 |
| 10 | 1024+ |
| cyan | unknown |

Each color is twice the time of the one before, so cheap and costly nodes stay apart across three orders of magnitude. Click the key's title to fold it to its title (*Hide the GPU cost key*), and again to open it (*Show the GPU cost key*): it stays as you leave it the next time the heatmap is turned on.

Some graphics cards and drivers cannot time their work. Then every node says **?**, and the key says *GPU timing is not available on this machine*.

The time a node took the last time it ran is also its **Compute** row in [Properties](../../properties/node.md).

## When a graph is slow {#when-slow}

1. Turn on the heatmap and look for the brightest strips. One or two nodes usually take most of the time: wide blurs, many-octave noises, distance and flood operations at a large size.
2. Give a heavy node a smaller **Resolution** of its own in Properties — a blur that feeds a soft mask rarely needs the full size — or a lower **Bit Depth** where it holds a mask or a color (see [Resolution and GPU memory](../../../concepts/resolution-and-gpu-memory.md)).
3. Lower the material's **Resolution** while you build, and raise it at the end: exports and bakes are made at their own size.
4. Keep **Settings → Editor → Lower resolution while dragging** on, so a dragged setting renders at half size until you let go.
5. Every Graph panel has the graph it shows evaluated whole, for its thumbnails: close the Graph panels of large graphs you are not working in.

A thumbnail that stays blank or a footer that keeps saying **Evaluating…** is covered in [Troubleshooting](./troubleshooting.md#nothing-updates).
