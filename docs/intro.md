---
title: Introduction
slug: /intro
sidebar_position: 0
description: What SST Material Forge is, how this documentation is laid out, and where to start reading.
---

SST Material Forge builds tileable PBR materials — base color, normal, roughness, metallic, height and ambient occlusion maps and more — from a graph of nodes, and shows them on models in scenes it lights and renders. Every node runs on your GPU, so changes show up as you make them, and a finished material bakes out as the texture files your engine reads. It is a desktop application for Windows and Linux.

## How this documentation is laid out

| Part | What you find there |
| --- | --- |
| [Get started](./get-started/welcome.md) | Requirements, a tour of the interface, your first material, and the key ideas in one page. |
| [Tutorials](./tutorials/tiling-material.md) | Step-by-step lessons from a blank project to a finished result: a tiling material, wear and layering, baking from a model, lighting a scene, a node of your own, a batch run. |
| [How-to guides](./how-to/material-settings-and-presets.md) | Short answers to one task each: presets, subgraphs, images, exporting for an engine, theming the app, recovering work… |
| [Concepts](./concepts/ports-and-values.md) | How things work: ports and values, how a graph is evaluated, color, resolution and memory, scenes, and each family of nodes. |
| [Reference](./reference/menus.md) | Every menu, panel, Properties editor, dialog and Settings page, the custom node language, the command line, files, keys, a glossary and an FAQ. |
| [Node reference](./nodes/index.md) | Every node on a page of its own: its ports, every setting with what it does, its default and range, pictures, tips and related nodes. |

## Where to start

1. Check the [requirements](./get-started/requirements.md) — the editor needs a graphics card with WebGPU (Direct3D 12 or Vulkan).
2. Take the [tour of the interface](./get-started/the-interface.md) and read the [key ideas](./get-started/key-ideas.md).
3. Follow [your first material](./get-started/first-material.md), then the [tiling material tutorial](./tutorials/tiling-material.md).

:::tip

Inside the editor, every heading of Properties and of the Settings window has a question mark that opens its page here, and <kbd>F1</kbd> opens the page about whatever the pointer is over — a setting, a node, a panel. <kbd>Shift</kbd>+<kbd>F1</kbd> opens this guide inside the editor, which works without a connection, and <kbd>?</kbd> lists every keyboard shortcut as it is currently bound.

:::
