---
title: Reporting a problem
description: Finding what went wrong in the Console, gathering what a bug report needs — the Console's lines, the error details, the build details, the desktop app's log — checking it before you share it, and sending it.
sidebar_position: 14
---

When something goes wrong, the editor has usually said so: in the [Console](../reference/console.md), and in the problems **Help → Report a problem…** lists. A report that carries those words, the build you run and what you did gets fixed far sooner than one that says "it broke". This page gathers them, and checks them before they leave your computer — nothing leaves it unless you send it yourself.

## 1. Find what went wrong {#find-it}

1. Click the count of errors and warnings in the status bar — **1 error** — or choose **Window → Console**.
2. Turn **Info** off with its button, so only errors and warnings are left. The newest is at the foot.
3. Click the arrow before the error to fold out its details. A **Problem** says where it was caught — `Caught by: gpu-memory`, `Caught by: project` — then the trail of code it came from (see [Problems](../reference/console.md#problems)).
4. Read the lines just before it, with **Verbose** turned on: what the editor began, and the commands run, are often the cause.

![The Console with Info and Verbose turned off: only an error and a warning are left](/img/guide/console/console-filter.png)

The error may already say what to do — a file missing, a project not saved, memory run out at a size — and [Troubleshooting](../reference/troubleshooting.md) covers the problems met most often. If it does not, report it.

## 2. Make it happen again {#reproduce}

A log that holds only the problem is easier to read than a day's work.

1. Click **Clear** in the Console — copy anything you may still need first: it cannot be undone.
2. Do again, step by step, what went wrong. Note each step as you go: it is the most useful part of the report.
3. If it does not happen again, keep the log you had: copy it before clearing.

## 3. Gather the details {#gather}

| What | How | What it holds |
| --- | --- | --- |
| The Console's lines | Turn every level on — **Verbose** too — choose **All sources**, empty the search, then **Copy**, or **Save…** as `Console.txt` | Every line shown, with its date and time, level, source, message and details (see [Copy and Save](../reference/console.md#copy-and-save)) |
| The error details | **Help → Report a problem… → Copy error details** | The version, the browser engine and system as the editor identifies itself, your language, the window's size, the graphics card, the resolution and GPU memory budget, how many materials and nodes are open, whether the GPU was lost — and the last 100 problems recorded, with their stacks. As text, in JSON |
| The build details | **Help → About SST Material Forge → Copy build details** | The version, the graphics card, the GPU memory for node outputs and the platform |
| The desktop app's log | Desktop app only, after the editor stopped or hung: the file `logs/editor.log` in the year's user data folder — `%APPDATA%\SST Material Forge 2027` on Windows, `~/.config/SST Material Forge 2027` on Linux | When the editor's page stopped or stopped responding, and why (see [Logs on disk](../reference/console.md#logs-on-disk)) |
| A picture | A screenshot of what looks wrong — and of the Console | What words cannot say |
| The project | Only if the problem cannot be seen without it, and only if you may share it. A small project that shows the same problem is better than the whole of your work | Everything in it |

When the editor stopped altogether, the Console's lines are gone with it — they are kept in memory only. **Copy error details** in the window that comes back after a restart has the problems recorded since; `editor.log` has the stop itself.

## 4. Check it before you share it {#check-it}

Issues on the issue tracker are public. Read what you send, and change what you would not show a stranger. The Console's lines and the error details hold no part of a project, but their words can name:

- **Paths** — where projects, exports and files are. A path can hold your user name or a client's name: shorten it (`…\maps`), or replace the name.
- **Names** — your projects, materials, nodes, custom nodes, scenes, cameras, models, textures.
- **What you typed** in the Console's input line, with its values.
- **Your system** — the error details carry the graphics card, the browser engine's version and your language.

Replacing a name with another, consistently, loses nothing: the problem is in what happened, not in what things were called. Keep the messages' own words as they are.

## 5. Send it {#send-it}

1. **Help → Issues & feature requests** opens the issue tracker in your browser. Search it first: someone may have reported the problem already, and a comment there with your details helps as much.
2. Open a new issue: what you did, step by step; what you expected; what happened instead.
3. Paste the build details and the error details, and attach `Console.txt` — or paste the lines that matter, between lines of three backticks so they keep their spacing.

Problems with the command line in a terminal are reported the same way, with the command typed, its output and its exit code: run it again with `--log run.log` for the whole of its output in a file (see [Troubleshooting the command line](../reference/commands/troubleshooting.md)).
