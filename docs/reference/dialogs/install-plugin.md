---
title: Install a plugin
description: What the editor asks before it installs a plugin or runs one from a folder.
sidebar_position: 5
---

Asked when you choose a plugin's file or folder on the [Plugins page of Settings](../settings/plugins.md), or drop a file on it. Nothing of the plugin has run yet, and **Cancel** leaves everything as it was.

## What it tells you {#fields}

| Part | What it is |
| --- | --- |
| The title | **Install**, or **Replace** where you have the plugin already |
| Version and author | As the plugin's file gives them. Nobody has checked them, us included |
| **It may** | What the plugin asks to do. Once installed it can do this and nothing more |
| The folder | Where a linked plugin runs from |

| It may | What that means |
| --- | --- |
| **Nothing of your project or your computer** | It can add commands and write to the Console |
| **Read the open project and change it** | It can read your materials, make new ones, and add, wire and set nodes. Each change it makes is a step of undo in each material it touches |

**Install and run**, or **Link and run**, installs the plugin and starts it. It runs again each time the editor starts, until you turn it off.

A linked plugin that later asks for more than you allowed does not run until you link its folder again and are asked again.
