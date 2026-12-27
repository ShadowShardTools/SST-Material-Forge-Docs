---
title: Settings of a plugin's command
description: What a plugin's command asks for before it runs.
sidebar_position: 6
---

Some commands of [plugins](../settings/plugins.md) need to know something first: how many, how large, which way. Their names end in dots in the menus, and choosing one opens this dialog. Its title is the command's, and under it stand the plugin's name and what the command does, where its author says so.

The settings start as you last ran the command with them, until the editor is closed. Set them and press the button to run the command. **Cancel** runs nothing.

What the command then changes is one step of undo, however many things it touches. While it works, the bar at the bottom of the window shows how far it is, with a **Cancel** that ends it there. What it did until then stays, and undo takes it back in one step.

From a [command line](../commands/plugins.md) the same settings are given with `--set`.
