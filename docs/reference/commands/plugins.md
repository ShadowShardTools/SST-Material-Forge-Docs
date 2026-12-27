---
title: Plugins from the command line
description: The run and plugin commands — run a plugin's command on a project from a script or a render farm, and list, install and remove plugins.
sidebar_position: 6.5
---

`sstmf run` runs one command of one [plugin](../settings/plugins.md) on a project, and `sstmf plugin` keeps the plugins installed. Both also take the [options every command takes](../command-line.md#common-options).

## run {#run}

```text
sstmf run <project> [command] --plugin <plugin> [--open <material>] [--on <path>]… [--set <name=value>]…
          [--give <file>]… [--files <folder>] [--save] [--out <file>] [options]
```

| Argument or option | | Left out |
| --- | --- | --- |
| `<project>` | The project file (`.sstmfproj`). | |
| `[command]` | The command, by its name in the editor's menus. | The plugin's commands are listed |
| `--plugin <plugin>` | The plugin: the id of an installed one, or a plugin file (`.zip`) or folder. A file or folder runs without being installed. | It must be given |
| `--open <material>` | The material to have open, for a command that works on the open one. | The one open when the project was saved |
| `--on <path>` | A thing to run the command on, by its name or its place in the Explorer: `Package/Folder/Name`, `Scene/Camera`. For a command of the Explorer's right-click menus. Repeatable. | Every thing of the command's kind |
| `--set <name=value>` | A setting that the command asks for in [a dialog](../dialogs/plugin-command.md) in the editor. Repeatable. Run it with no command to see the settings of each and what they can be. | As each starts |
| `--give <file>` | A file the plugin gets where it asks the user to choose one. Repeatable: it gets those with the endings it asks for. | A plugin that asks for a file stops |
| `--files <folder>` | The folder for the files the plugin saves, and the one it gets where it asks for a folder. | A plugin that saves a file stops |
| `--save` | Save the project in place. | Not saved |
| `--out <file>` | Save the project as another file, leaving this one as it was. | Not saved |

- **One plugin runs**: the one you name. The others you have installed do not start.
- **It can do what it can in the editor**, and no more. A plugin that is only run, and not installed, keeps nothing between runs.
- **What it logs** is printed. An error in it ends the run with exit code 1.
- **There are no windows.** A panel, a section or a drawing the plugin adds is not shown, and bringing a window forward is an error.
- Where the plugin changed the project and neither `--save` nor `--out` is given, a warning says that the change is not kept.

**On a render farm.** Put the plugin's file where every machine reads it, and name it with `--plugin`: nothing needs installing. To name it once for all runs, put it in the [config file](../studio-pipeline.md#defaults-and-environment) beside the project: `{ "run": { "plugin": "//server/plugins/Colors.zip" } }`.

**For a plugin's author.** `sstmf run` with your plugin's folder tests a command on a project without the editor open, in the editor's own code: run it on a test project with `--out`, and hold what it made to what you expect with [`diff`](./check-and-compare.md#diff).

**Examples.**

```sh
sstmf run Rocks.sstmfproj --plugin soften-noise
sstmf run Rocks.sstmfproj "Soften noise" --plugin soften-noise --open Granite --save
sstmf run Rocks.sstmfproj Scatter --plugin scatter --set amount=200 --set seed=7 --save
sstmf run Rocks.sstmfproj "Save average colors…" --plugin //server/plugins/Colors.zip --on Granite --files colors
```

## plugin {#plugin}

```text
sstmf plugin list [options]
sstmf plugin install <file> [--allow] [options]
sstmf plugin remove <id> [options]
```

- **list** prints a line for each plugin: its id, name, version and author, and whether it is on. With `--json` it gives all its `plugin.json` says.
- **install** prints what the plugin asks to be allowed, and why its author says it needs that. It installs it only with `--allow`, in place of one with the same id.
- **remove** takes one out, with what it kept. The folder of a linked plugin stays.

The plugins are those the editor lists in [Settings](../settings/plugins.md). An editor that is running learns of the change when it starts next. These commands need no GPU.

A server for AI agents ([`serve --mcp`](./runs.md#serve)) runs only plugins that you installed, and installs and removes none.
