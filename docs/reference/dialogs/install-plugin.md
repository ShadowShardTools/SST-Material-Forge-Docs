---
title: Install a plugin
description: What the editor asks before it installs a plugin or runs one from a folder.
sidebar_position: 5
---

Asked when you choose a plugin's file or folder on the [Plugins page of Settings](../settings/plugins.md), or drop a file on it, and when you install one from the [Asset Library](../panels/asset-library.md#plugins). Nothing of the plugin has run yet, and **Cancel** leaves everything as it was.

## What it tells you {#fields}

| Part | What it is |
| --- | --- |
| The title | **Install**, or **Replace** where you have the plugin already |
| Version and author | As the plugin's file gives them. Nobody has checked them, us included |
| **The one you have is by …** | You have a plugin of the same id by another author. Going on replaces it, and removes what it kept |
| **It may** | What the plugin asks to do, and why, in its author's words. Once installed it can do this and nothing more. If a reason does not fit what the plugin is for, cancel |
| The folder | Where a linked plugin runs from |

| It may | What that means |
| --- | --- |
| **Nothing of your project or your computer** | It can add commands and write to the Console |
| **Read the open project** | It can read your materials, scenes and files, take pictures with your cameras, and see what you pick |
| **Change the open project** | It can read it, make new things in it, and change, wire, set and remove what is there. What each of its commands changes is a step of undo |
| **Draw in the 3D View with shaders the editor cannot check** | The [render effects written in WGSL](../shader-language/render-effects.md#allow-wgsl) that it brings are drawn without asking you for each. One that is too slow can stop the graphics card, and the editor then has to reload |

**Install and run**, or **Link and run**, installs the plugin and starts it. It runs again each time the editor starts, until you turn it off.

A linked plugin that later asks for more than you allowed does not run until you link its folder again and are asked again.
