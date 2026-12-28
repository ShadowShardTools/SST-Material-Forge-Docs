---
title: Troubleshooting
description: What to do when something goes wrong, finding your version, and what is recorded.
sidebar_position: 7
---

## When something goes wrong {#when-something-goes-wrong}

- **"SST Material Forge needs WebGPU"** at startup — no graphics card the editor can use was found. The screen says what it found and what to try on your system; usually it is the graphics driver. On Linux, WebGPU needs a working Vulkan driver: `vulkaninfo --summary` should list your GPU. If the window itself comes up black on Linux, start the editor with `--no-vulkan` to rule out the driver's Vulkan support.
- **The AppImage does not start, saying AppImages require FUSE** (Linux) — install your distribution's `libfuse2` package (on some it is called `libfuse2t64`), or start it with `--appimage-extract-and-run`.
- **"Your graphics card is not being used"** — the only GPU on offer is a software renderer, the processor imitating a graphics card. **Continue anyway** works, very slowly; fixing the driver is the real cure.
- **"Your GPU is not drawing correctly"** — the editor draws a small test image when it starts, and it came back wrong. This is a driver fault; update the driver. If only compute shaders fail the test, the editor starts anyway, says so, and uses a slower way of drawing.
- **"The GPU stopped responding"** — the graphics driver reset. Your work is saved; reload the editor and choose **Restore**. If the message names a render effect written in WGSL, that effect may be the cause: it is left out until you [allow it again](./shader-language/render-effects.md#allow-wgsl).
- **"Something went wrong"** — the editor hit an unexpected error. Your work is saved; reload and restore it. **Copy error details** copies information for a bug report.
- **A node shows a red badge** — it could not be evaluated. Select it; the Properties panel shows the reason.
- **A node has a dashed outline and says it was made by a newer version** — see [Nodes made by a newer version](#nodes-made-by-a-newer-version).
- **Slow, blurry or out of memory, a key or a theme misbehaving** — a setting may help: see [Settings by symptom](./settings/symptoms.md), and [Recommended settings](../how-to/settings-for-your-machine.md) for your kind of machine.
- **The Node View is empty, blurry or shows no handles** — see [Node View troubleshooting](./panels/node-view/troubleshooting.md).
- **An asset does not appear in the Asset Library, its thumbnail is an icon, or dragging it does nothing** — see [Troubleshooting the asset library](../how-to/asset-library.md#troubleshooting).
- **A command line run fails** — `sstmf` ends with an exit code that says what kind of problem it was. See [Troubleshooting the command line](./commands/troubleshooting.md).

The [Console](./console.md) — the count of errors and warnings in the status bar opens it — lists what the editor said as it went wrong, with the details of each problem. To report a problem, use **Help → Report a problem…** and copy the details, then open an issue on the [issue tracker](https://github.com/ShadowShardTools/SST-Material-Forge-Docs/issues) — **Help → Issues & feature requests** — with the details and a description of what you were doing. Search it first: someone may have reported it already. Ideas for new nodes and features are welcome there too. Issues are public, so only attach what you are happy to share. [Reporting a problem](../how-to/report-a-problem.md) goes through it step by step.

## Nodes made by a newer version {#nodes-made-by-a-newer-version}

A newer version of SST Material Forge can add node types without changing the file format, so its projects still open here. A node of a type this version does not know is kept as it was saved — its settings, its wires, everything about it — and opening says so: *2 nodes made by a newer version kept as they are*, with their types. Saving writes each one back unchanged, so the project loses nothing of it, and the first save over the file keeps it as it was opened beside it, as for any project opened with problems.

Such a node cannot be evaluated here, so it fails, and so does everything it feeds, down to the material: the Node View says *Made by a newer version of SST Material Forge: open the project there to use it* for the node, and *Fed by a node made by a newer version…* for each node below it. It can be moved and deleted, but not wired, copied or changed (see [Node made by a newer version](./properties/newer-node.md)). To use it, open the project in the version that made it — or update this one.

A project saved in a newer file format is another matter: it does not open at all, and says which release saved it (see [Files](./files.md#versions)).

## Which version am I on? {#which-version-am-i-on}

**Help → About SST Material Forge** shows the version, the graphics card WebGPU is running on (where the browser names it), the GPU memory node outputs may hold and, on the desktop, the Electron and Chromium it is built with. **Copy build details** puts all of it on the clipboard — include it when you report a problem, since the first question is always which build you are running. The same dialog lists the open-source software included in the application, with each licence.

## Privacy {#privacy}

SST Material Forge collects nothing. It has no analytics, no usage statistics, no crash reporting and no account, and it makes no connection to any server of ours. There is no setting for any of this, because there is no code that could send anything.

When something goes wrong, the problem is written to a log kept in memory while the editor is open — **Help → Privacy & diagnostics…** and **Help → Report a problem…** show it — and the log is gone when the editor closes. The [Console](./console.md) is kept the same way. The desktop app writes one file of its own, `logs/editor.log` in its user data folder, with the times the editor's page stopped or stopped responding (see [Logs on disk](./console.md#logs-on-disk)). It leaves your computer only if you copy it and paste it somewhere yourself, such as an issue. What you copy holds the application and GPU versions, your editor settings and the logged messages: no part of a project, though a message may name a file that was involved.

Links to the documentation and the issue tracker open in your browser. Steam collects data of its own when you buy and run the application; that is Valve's, under Valve's privacy policy. The full privacy policy is under **Help → Terms, privacy and refunds…**.
