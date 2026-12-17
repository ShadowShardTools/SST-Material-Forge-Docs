---
title: Requirements
description: What SST Material Forge needs to run, and how each year installs beside the one before.
sidebar_position: 2
---

SST Material Forge is a desktop application for Windows and Linux. Every node is evaluated on the GPU through **WebGPU**, so it needs a graphics card with **Direct3D 12** (Windows) or **Vulkan** (Linux) — almost every card from the last ten years — and up-to-date drivers. Without WebGPU — usually because of out-of-date graphics drivers — the editor says so when it starts instead of loading. Virtual machines and remote-desktop sessions often offer no WebGPU even on a capable machine. Every feature works within the least WebGPU allows of any card — sixteen textures a shader, among the rest — so a card or software renderer that gives no more than that draws everything as any other does, with one bound: a scene's models hold fewer triangles there (see the [Models](../concepts/scenes/models.md#models) of a scene). Ray traced pictures of every size — a 3D View as large as the screen, a Render Image up to 8192 × 8192 — and model bakes from high polys of tens of millions of triangles work there as on any other card.

Saving a project or exporting maps opens a save dialog, and links open in your browser.

Each year is an application of its own — SST Material Forge 2027, SST Material Forge 2028 — with its own folder, its own Start menu entry and its own settings, so a new year installs beside the one you have rather than over it, and the two can run at once. The first time a new year starts, it takes your settings from the newest year before it: preferences, shortcuts and themes, where the asset library is, the studio preset file, the command line's config, the recent projects and the window's place. From then on, each year's settings are its own. A studio licence is for one year and does not come along.
