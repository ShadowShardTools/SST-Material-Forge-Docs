---
title: Your first graph in five minutes
description: Add a noise, wire it into a material, grow a chain of nodes from a wire, change a setting and tidy the result — the Graph panel's essentials in five minutes.
sidebar_position: 0
---

This tutorial builds a small stone material — a noise for its height, colored and turned into a normal map — and on the way uses every gesture you need daily in the Graph panel. It takes about five minutes. Every step names its mouse gesture first and its keyboard way after it.

By the end the graph holds four nodes:

![The finished graph: a 2D Fractal Noise feeding a Gradient Map and a Height to Normal, all three wired into the Output node's Base Color, Normal and Height slots, inside a group titled Stone](/img/guide/graph/first-graph.png)

## Start a material {#start}

1. Choose **File → New project** (<kbd>Ctrl</kbd>+<kbd>N</kbd>). If the project open has unsaved changes, you are asked first.

   *You see:* a material, **New Material**, open in the Graph panel with only its **Output** node — a stack of slots, **Base Color**, **Normal (Tangent Space)**, **Metallic**, **Roughness**, **Height** and the rest. The 3D View shows it plain gray.

## Add a node {#add-a-node}

1. Right-click bare canvas to the left of the Output node — or click there and press <kbd>Space</kbd>. The node menu opens at the pointer.
2. Type `fractal`. The menu lists the matches flat; **2D Fractal Noise** is highlighted. Press <kbd>Enter</kbd>, or click it.

   *You see:* the noise where the menu opened, its thumbnail a cloudy gray, and under it the size it is held at, *2048 × 2048 · 16-bit* or the like. Properties shows its settings.

## Wire it in {#wire-it-in}

1. Point at the noise's output — the diamond on its right edge; the pointer turns to a crosshair. Drag from it to the Output node's **Height** slot and let go on the diamond there.

   *You see:* a gray wire — gray for grayscale — and both diamonds filled, as every connected port is. The 3D View's sphere turns bumpy.

## Grow a chain from a wire {#grow-a-chain}

1. Drag from the noise's output again — an output feeds as many inputs as you like — and let go over **bare canvas** above the Output node. The node menu opens there.
2. Type `gradient map` and press <kbd>Enter</kbd>.

   *You see:* a **Gradient Map**, already wired to the noise: a wire let go of over bare canvas asks what to put there, and joins it up.
3. Drag from the Gradient Map's output to the Output's **Base Color**.
4. Now the other way round: drag *from* the Output's **Normal (Tangent Space)** slot out to bare canvas, type `height to normal` and press <kbd>Enter</kbd>. The new node arrives feeding the Normal slot — pulled from an input, the menu finds you something to feed it.
5. Drag from the noise's output to the **Height to Normal**'s input.

   *You see:* the sphere colored by the ramp, its bumps catching the light.

## Change a setting {#change-a-setting}

1. Click the noise. In Properties, drag its **Scale** slider.

   *You see:* the thumbnails of the noise and of everything downstream change as you drag, and the 3D View with them. Only the node you changed and what it feeds run again.
2. Press <kbd>Ctrl</kbd>+<kbd>Z</kbd> to undo the change, and <kbd>Ctrl</kbd>+<kbd>Y</kbd> to do it again. Every change to the graph is a step of undo.

## Tidy up {#tidy-up}

1. Drag on bare canvas round the three new nodes to select them — a box selects every node it touches.
2. Press <kbd>Ctrl</kbd>+<kbd>G</kbd>, type `Stone` and press <kbd>Enter</kbd>. A group now frames them: drag its title bar and they move with it.
3. Press <kbd>F</kbd> to frame the whole graph.
4. Read the footer: how many nodes the graph has, the size it is shown at, the GPU memory its outputs hold and how long it last took to evaluate.

## Where next {#where-next}

- [A tiling brick material](./tiling-material.md) builds a full material in twenty minutes.
- [Nodes, ports and wires](../reference/panels/graph/nodes-and-wires.md) explains what every port color carries and what connects to what.
- [Editing a graph](../reference/panels/graph/editing.md) covers copying, pasting, rewiring and deleting; [Keys and mouse](../reference/panels/graph/keys-and-mouse.md) lists every gesture.
- [Organising a graph](../how-to/organising-a-graph.md) keeps a large graph readable.
