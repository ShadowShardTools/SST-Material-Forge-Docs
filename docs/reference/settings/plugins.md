---
title: Plugins
description: The Plugins page of Settings — installing a plugin, seeing what it may do, turning it on and off, and running one from a folder while you write it.
sidebar_position: 8
---

A plugin is a small program someone wrote to add commands and panels to the editor. The Plugins page installs them, says what each may do, and turns them on and off. Plugins run in the desktop app only.

![The Settings window on its Plugins page: Install…, Link folder… and New… under Add a plugin, and one plugin under Installed](/img/guide/settings/plugins.png)

Plugins are new and are still being worked out: what they can do, and how one is written, may change from version to version while the editor is in Early Access.

**Plugins → Manage plugins…** in the editor's menu opens this page too. The page has no **Reset page…**: it holds files, not settings of its own.

## Add a plugin {#add}

- **Install…** asks for a plugin's file, a `.zip`. You can also drop the file on the page. A zip you make of a plugin's folder yourself works too, whether the plugin is at its top or in one folder in it.
- **From the asset library**: double-click a plugin there, or choose **Install plugin…** in its menu (see [Asset Library](../panels/asset-library.md#plugins)). This is how a plugin reaches everyone who shares a library on a server.
- **Link folder…** asks for a folder with a plugin in it, for one you are writing: it runs from there, and starts over each time you save a file it uses.
- **New…** starts a plugin of your own: see [below](#new).

Each time you are asked first, and told what the plugin may do (see [Install a plugin](../dialogs/install-plugin.md)); **Cancel** leaves everything as it was. Installing a plugin you have already puts the new one in its place. If the one you have is by another author, you are told so first.

The commands and panels a plugin adds are in the **Plugins** menu while it runs, with its name beside them. A panel can be docked, floated and moved to a window as any other, and is there again when you next start the editor.

A plugin can also bring nodes, in the node menu under **Custom** with its name, and presets for the **Engine** list of the [Bake dialog](../dialogs/bake.md). A node you use is copied into the project, so the project opens the same without the plugin.

### Starting your own {#new}

**New…** asks for a name and a place, and makes a folder there with a small plugin in it: its code, what it says of itself, and the files by which a code editor checks what you write. The folder is then linked, so the plugin runs and starts over as you save. [Write a plugin](../../how-to/write-a-plugin.md) says how to go on.

## Installed {#installed}

| Part | What it is |
| --- | --- |
| The tick | Whether the plugin is on. One that is on runs each time the editor starts |
| Its state | **Running**, **Starting…**, **Off**, or what is wrong, with why under it |
| **Reload** | Starts it over, its files read again |
| **Remove** | Takes it off the list and deletes its files. A linked folder is yours and stays as it is |
| **Open folder** | Shows a linked plugin's folder in the file browser |
| **Save as file…** | Makes a linked plugin into one `.zip` file, to give to others |
| **Save to asset library** | Keeps the plugin as a `.zip` file in the **Plugins** folder of your [asset library](../panels/asset-library.md#plugins), in place of the same plugin saved there before |
| **Update…** | Shown when your asset library has a later version: see [below](#newer) |
| **Settings** | The settings the plugin has of its own, while it runs: see [below](#own-settings) |
| **Keys** | The commands it has in the **Plugins** menu, while it runs, each with a key you can give it: see [below](#keys) |
| Under its name | Who says they wrote it, what it is for, and what it may do, with the author's reason for each thing |

| State | What it means |
| --- | --- |
| **Waiting for its commands** | It is on, and starts when you first use one of its commands or import a file it reads. Until then it takes no memory |
| **Not answering** | It has been busy with something for five seconds or more. The editor works on; turn it off or reload it to end it |
| **Stopped** | It could not start, sent more than the editor can take, or took more memory than a plugin is given (2 GB) |
| **Cannot run** | Its files are missing or will not read, it was written for a newer version of the editor, or it now asks to do more than you allowed |

What a plugin writes, and what goes wrong in it, is in the [Console](../console.md) under the source **Plugin**.

A plugin's command that takes a while is in the bar at the bottom of the editor's window, with **Cancel**. A command still running when you open another project is stopped.

When you start a new year's version of the editor for the first time, it takes your plugins over from the year before, with what they keep.

### A newer version in the asset library {#newer}

Where the **Plugins** folder of your [asset library](../panels/asset-library.md#plugins) has a later version of a plugin you have, the plugin's row says so, with **Update…**. It asks as any installing does, and tells what the new version may do. The editor also tells you once of each new version, as it starts. So one person saves a new version to a shared library, and everyone who has the plugin hears of it.

A later version is one with higher numbers: 1.10 comes after 1.9. It has to be by the same author and run in your version of the editor. Nothing is updated by itself, and a plugin linked to a folder is left alone.

## A plugin's settings {#own-settings}

Some plugins have settings of their own. Open **Settings** under the plugin to change them: each takes effect at once and is kept for the next start. They are there while the plugin runs, in an editor that is open. Removing the plugin removes them.

What a command asks for each time it runs is not here but in [a dialog](../dialogs/plugin-command.md).

## A key for a plugin's command {#keys}

A plugin's command has no key until you give it one. Open **Keys** under the plugin, click **No key**, and press the combination you want. A key that another command has is refused, as on the [Shortcuts](shortcuts.md#changing-a-key) page, and the arrow beside the row takes the key away again.

The key is shown beside the command in the **Plugins** menu and works only while the plugin runs. Removing the plugin frees its keys.

## What a plugin cannot do {#limits}

A plugin runs apart from the editor and has only what the editor hands it. It cannot reach the network, your files, except those you choose or drop for it, the clipboard, other plugins or the graphics card, and one that hangs or fails does not take the editor with it. What it may do beyond adding commands it has to ask for, and you see that before it is installed.

## Starting without plugins {#safe-start}

A [safe start](../../how-to/theme-the-app.md#safe-start) runs no plugins. This page says so, with **Run them** to start them after all. A command line run starts none but the one that [`sstmf run`](../commands/plugins.md#run) names.
