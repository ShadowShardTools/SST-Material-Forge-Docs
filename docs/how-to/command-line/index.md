---
title: Command line recipes
description: Ready-made command lines and scripts for common jobs — exporting in batches, renders and reviews, and running on build machines — on Windows and Linux.
sidebar_position: 0
---

Recipes for jobs people run again and again, each a command line or a short script to copy and change. Every command and option is in the [command reference](../../reference/commands/inspect.md); how a command line is read, what it prints and its exit codes are on [Command line](../../reference/command-line.md).

The recipes use a project named `Rocks.sstmfproj` and materials named **Granite** and **Basalt**: put your own names in their place. Where Windows and Linux shells differ, both are shown.

## Exporting {#exporting}

[Exporting in batches](./export-in-batches.md):

- [Every material, for an engine](./export-in-batches.md#every-material-for-an-engine)
- [Several engines or sizes at once](./export-in-batches.md#several-engines-or-sizes)
- [Every preset, and one-off values](./export-in-batches.md#presets-and-values)
- [Variations from a range or a table](./export-in-batches.md#variations)
- [A studio's file names](./export-in-batches.md#file-names)
- [Only what changed](./export-in-batches.md#only-what-changed)
- [Block-compressed textures for the GPU](./export-in-batches.md#block-compressed)
- [Maps that follow the editor as you work](./export-in-batches.md#follow-the-editor)

## Rendering and reviewing {#rendering}

[Renders and reviews](./render-and-review.md):

- [A still from a camera](./render-and-review.md#a-still)
- [Several cameras, or a larger size](./render-and-review.md#several-cameras)
- [A turntable](./render-and-review.md#a-turntable)
- [A contact sheet for a review](./render-and-review.md#a-contact-sheet)
- [Thumbnails for a library or a web page](./render-and-review.md#thumbnails)

## Scripts and build machines {#scripts}

[Scripts and build machines](./scripts-and-build-machines.md):

- [A nightly build in one job file](./scripts-and-build-machines.md#nightly-job-file)
- [A build step on Windows](./scripts-and-build-machines.md#windows-build-step)
- [A build step on Linux](./scripts-and-build-machines.md#linux-build-step)
- [Failing a build on a regression](./scripts-and-build-machines.md#regression-gate)
- [Running it on a schedule](./scripts-and-build-machines.md#on-a-schedule)
- [Many commands from a script, kept warm](./scripts-and-build-machines.md#kept-warm)
