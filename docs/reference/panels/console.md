---
title: Console
description: The Console panel, control by control — its toolbar, levels, sources, lines, list and input line, with the keys and the mouse.
sidebar_position: 9
---

The Console lists what the editor says as you work — problems it caught, notices it showed, work begun and finished, the compile messages of custom nodes, render effects, material shaders and shared code, and the commands run — and its input line runs commands on the open project. This page names every part of it. How to read, filter, copy and share what it says is on [Console](../console.md); what its input line runs, on [Console commands](../console-commands.md).

![The Console with an error, a warning, information and verbose lines, the toolbar's level buttons counting each](/img/guide/console/console-panel.png)

## Opening it {#opening-it}

- **Window → Console** opens it, or brings forward the one there is: there is only ever one Console.
- The count of errors and warnings in the status bar — **2 errors, 1 warning** — opens it too. The count shows only while the Console holds an error or a warning: amber for warnings alone, red while it holds an error.
- The first time it opens, it goes under the graph, as a tab beside the Asset Library and Nodes when either is open there. Like any panel it can be dragged elsewhere, or moved to a window of its own with **Window → Move panel to new window**.

What the Console lists is gathered from the moment the editor starts, open or not: opening it later shows everything said before. Closing it loses none of it, only the panel's own filters, search and **Follow**, which start as they began the next time it opens. A command running from the input line goes on while the Console is closed.

## Toolbar {#toolbar}

| Control | What it does | To begin with |
| --- | --- | --- |
| **Errors**, **Warnings**, **Info**, **Verbose** | Show or hide the lines of each [level](#levels). Each button counts that level's lines in the whole Console, whatever else is filtered, a line said again counted once; pressed, its lines are shown. Pointing at one says **Show errors** or **Hide errors**, and so on | All but **Verbose** pressed |
| Source list | **All sources**, or one [source](#sources) alone. It lists only the sources there are lines from | **All sources** |
| **Search…** | Shows only the lines holding every word typed, in any case: in the message, its details, its source or a link's name (see [Searching](../console.md#searching)) | Empty |
| **Follow** | Keeps the newest line in sight as lines come. Scrolling up turns it off; scrolling back to the foot turns it on again | On |
| **Copy** | Copies the lines the filters show, as text (see [Copy and Save](../console.md#copy-and-save)). It says **Copied**, or **Copy failed** where the clipboard was refused, until you click elsewhere | Off while no line is shown |
| **Save…** | Saves the same text as a file, `Console.txt`: in the desktop app you choose where, in a browser it downloads | Off while no line is shown |
| **Clear** | Empties the Console — every line, hidden ones too — and with it the counts and the status bar's count. Nothing asks first, and it cannot be undone | Off while the Console is empty |

The filters change only what is shown: a hidden line is still there, still counted, and shows again when its level, source or words do.

## Levels {#levels}

Every line has one of four levels. The level buttons show and hide them; a line's level is in its **Level** column, and errors and warnings are marked by a red or amber edge down their left.

| Level | What it means for you | Said by |
| --- | --- | --- |
| **Error** | Something failed: it did not happen, or did not finish. Read it, and its details | Problems the editor caught, error notices, code that does not compile, commands that failed or could not be read |
| **Warning** | It happened, but not wholly as asked: something was left out, skipped, retried or cancelled. Worth a look | Problems the editor got past, warning notices, warnings about code, options a command left out, commands cancelled |
| **Info** | News, nothing wrong: a notice, work finished with how long it took, a command typed and its result | Notices, work finished, a custom node compiling again, commands |
| **Verbose** | Work as it began, and the fine detail of a failure — the trail that leads to a problem. Dimmed, and hidden to begin with | Work started, a failed command's stack |

## Sources {#sources}

| Source | Its lines |
| --- | --- |
| **Problem** | A problem the editor caught — the same ones **Help → Report a problem…** lists, those caught as the editor started too. Its details say where it was caught (see [Problems](../console.md#problems)) |
| **Notice** | A notice the editor showed you, kept here after it has gone from view, with what it listed as details. A notice of success is **Info** |
| **Activity** | Work begun — `Saving project: started`, **Verbose** — and finished, with how long it took: `Saving project: finished in 1.3 s`, **Info** |
| **Custom node** | A custom node's compile messages, as `‹node›, line ‹line›:‹column›: ‹message›`, once its code has not changed for a second; `‹node›: compiles without problems` when a node that had messages has none |
| **Render effect** | A render effect's compile messages, said as a custom node's are |
| **Shader subgraph** | What is wrong with a shader subgraph, a piece of render effects built from nodes, said as a render effect's is |
| **Material shader** | A material shader's compile messages, said as a custom node's are |
| **Shared code** | The messages of code that others include, said as a custom node's are |
| **Command** | A line run from the input line — `> export --out maps` — then everything it says, its result last (see [Console commands](../console-commands.md)) |
| **Plugin** | What a plugin writes, or what went wrong in it, after the plugin's name (see [Plugins](../settings/plugins.md)) |

## Lines {#lines}

The newest line is at the foot. From left to right, a line holds:

| Column | What it shows |
| --- | --- |
| **Arrow** | On a line with more to say: folds its details out and in |
| **Time** | When it was said, in hours, minutes and seconds; point at it for the date. A line said again shows the last time |
| **Level** | **Error**, **Warning**, **Info** or **Verbose** |
| **Source** | Where it came from (see [Sources](#sources)) |
| **Message** | What was said. Its text can be selected, to copy part of it |
| **Count** | **×3** after the message: said three times in a row — same level, source, message, details and links — and kept as one line. Point at it for **Said 3 times in a row** |
| **Links** | Underlined names after the message: what the line is about. Click one to go there. In a browser a file's is its name in plain text, with nothing to click |

**Details** fold out under the line, in a box of their own that scrolls when long: a problem's stack and where it was caught, what a notice listed, a command's result or help. A command's result and help are shown unfolded; the rest start folded. Their text can be selected too.

A link goes to what the line is about:

| A link to | Clicking it | Pointing at it says |
| --- | --- | --- |
| A material, or a node in one | Opens the material in the graph and in Properties; a node is selected and framed | **Show ‹name›** |
| A custom node, a render effect, a material shader or shared code | Opens its code in a Code panel | **Show ‹name›'s source** |
| A file a command wrote or found missing | Shows it in its folder, desktop app only | **Show ‹path› in its folder** |

A link to something no longer in the project — a node deleted, another project opened — is struck through and cannot be clicked: pointing at it says **‹name› is no longer in the project**. In a browser, a file's link is shown as its name only, in plain text: a browser cannot show a file in its folder, so there is nothing to click.

## The list {#the-list}

The Console keeps the newest 5,000 lines; as more come, the oldest go. It draws the newest 1,000 of those the filters show: above them, **The ‹n› older entries are not shown: filter or search to find them.** **Copy** and **Save…** still give them all.

When it shows nothing, it says why: **Nothing has been said yet.** when it is empty, **No entry matches the filter.** when every line is hidden by the level buttons, the source list or the search.

## Input line {#input-line}

The line at the foot, after its `>` prompt, runs commands — those of the [command line](../command-line.md) on the open project, and the editor's own by their id. **Type a command — help lists them, Tab completes** says so while it is empty.

| Keys | What they do |
| --- | --- |
| <kbd>Enter</kbd> | Run the line. While the completion list is open, take its chosen item instead |
| <kbd>Tab</kbd> | Complete the word before the cursor: a command, an option, a choice or a name in the project. One fit is put in with a space after it; several fill in what they share and open the list |
| <kbd>Up</kbd> / <kbd>Down</kbd> | In the completion list, choose the item above or below, round from the last to the first. Otherwise, step back and forth through the lines typed before; past the newest is the line you were typing |
| <kbd>Esc</kbd> | Close the completion list; with none open, empty the line |
| <kbd>Shift</kbd>+<kbd>Tab</kbd> | Not taken by the line: it moves the focus back, as elsewhere |

While a command runs, a line over the input says **Running ‹command›…**, or what it is doing, with a bar of how far it has come where it can tell, and **Cancel**. The input says **A command is running…**; you can type the next line, but <kbd>Enter</kbd> runs nothing until the command ends: it adds a warning saying the command is still running, and leaves your line to run afterwards. The status bar shows the same work, with a button to cancel it. More on running commands, completion and history — `history --clear` forgets the lines typed before — in [Console commands](../console-commands.md).

![The input line after export -- and Tab: the options of export listed, each with its summary](/img/guide/command-line/console-completion.png)

## Mouse {#mouse}

| Do | On | What it does |
| --- | --- | --- |
| Click | A level button | Shows or hides that level |
| Click | **Follow** | Turns following on or off; on jumps to the newest line |
| Scroll up / to the foot | The list | Turns **Follow** off / on |
| Click | A line's arrow | Folds its details out or in |
| Click | A link | Goes to what it names |
| Point | A time / a count / a link | The date / how many times in a row / where the link goes |
| Drag | Across a message or details | Selects its text, to copy with <kbd>Ctrl</kbd>+<kbd>C</kbd> |
| Click | An item of the completion list | Puts it in the line |
| Click | **Cancel** | Asks the running command to stop |
| Click | The status bar's count of errors and warnings | Opens the Console |
