---
title: Key ideas
description: Graphs, nodes, ports, resolution, materials, subgraphs and scenes in a few lines each, with where to read more.
sidebar_position: 4
---

A few ideas run through everything SST Material Forge does. This page gives each in a few lines, with the page that explains it in full.

## Materials are graphs of nodes {#graphs-and-nodes}

A material is built from a graph of nodes. Each node makes an image or changes the ones wired into it, and every node runs on your GPU, so a change shows up as you make it. The node menu holds the nodes by category, in the order a graph is built: make something, change it, read a surface out of it, then the plumbing that carries values about.

- [Building a material](./first-material.md) adds, connects and adjusts nodes, step by step.
- [Node categories](../concepts/node-categories.md) lists what each category of the menu holds, and the [node families](../concepts/node-families/noise.md) explain how the nodes of each family work together.

## The Output node {#the-output-node}

Every material ends in one **Output** node. Its slots — Base Color, Normal, Metallic, Roughness, Height, Ambient Occlusion and Emission, and more for OpenPBR — are the maps the material gives: whatever reaches them appears in the 3D View and is exported, and empty slots keep the material's defaults. Settings on the node say what kind of material it is. See [Building a material](./first-material.md).

## Ports, wires and values {#ports-and-values}

Outputs are on the right of a node and inputs on its left, and a wire runs from one to the other. A port's color says what it carries — gray for grayscale, yellow for color, purple for color with alpha, and colors of their own for integers, booleans, curves, 2D signed distance fields, matrices, structures, text, fonts and drawings. A node carries values, not just colors: they may be negative or go far above 1, even where a thumbnail shows only black or white. See [Ports and values](../concepts/ports-and-values.md).

## Resolution {#resolution}

Each material and subgraph has a resolution of its own, from 64 to 8192, kept as set. Higher is sharper and slower, and each node output takes GPU memory. See [Resolution and GPU memory](../concepts/resolution-and-gpu-memory.md).

## Materials, subgraphs and packages {#materials-and-subgraphs}

A package holds **Materials** and **Subgraphs**, with the profiles, custom nodes and imported resources they use. A subgraph is a piece of a graph you can use in several materials, and a material can be used inside another, so one material can be built on another. A material's inputs are the settings it offers — a wear amount, a tint, a switch — and its presets are named sets of their values.

- [Material settings and presets](../how-to/material-settings-and-presets.md)
- [Subgraphs, structures and materials on one wire](../how-to/subgraphs-and-structures.md)
- [Driving settings with images](../how-to/driving-settings-with-images.md) — a setting that varies across the texture instead of being one value everywhere.

## Scenes {#scenes}

A scene is how a material is looked at: its models, each with its own place and material, the environment that lights them, its lights and its cameras. Every project has at least one, and each 3D View shows a scene of its own. Opening or picking another material never changes what a model wears — only dropping a material on it does — so a finished floor can stay in view while you edit the tile it uses. See [Scenes](../concepts/scenes/index.md).

## Projects {#projects}

A project file holds the whole workspace: every package with its materials, subgraphs and imported files, and its scenes. A package can also be saved on its own to hand to someone else, and so can one material, subgraph or profile. The asset library keeps what you use again and again outside any project. See [Saving, opening and exporting](../how-to/saving-and-exporting.md) and [The asset library](../how-to/asset-library.md).
