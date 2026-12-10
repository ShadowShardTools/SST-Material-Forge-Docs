---
title: Console
sidebar_position: 29
description: The Console panel, which lists what the editor says as you work, and its input line, which runs commands on the open project.
---

**Window → Console** lists what the editor says as you work — problems caught, notices, work begun and finished with how long it took, custom nodes' compile messages, and commands run — each with its time, its level and where it came from. A message said again straight after itself is one line with its count. It opens under the graph, a tab beside Nodes and the Asset Library; the count of errors and warnings in the status bar, shown while there are any, opens it too.

- **Errors**, **Warnings**, **Info** and **Verbose** show or hide each level, with its count beside it; Verbose — work as it begins — is hidden to begin with. **Source** narrows the list to one kind of message, and the search box to the lines holding every word typed.
- **Follow** keeps the newest line in sight. Scrolling up lets go of it, and scrolling back to the foot takes it up again.
- A line with more to say has an arrow that folds it out: a problem's details, what a notice listed.
- A link on a line goes to what it is about: its material opened with the node selected and framed, a custom node's source in a Code panel, or a file a command wrote shown in its folder. A link to something no longer in the project is struck through.
- **Copy** and **Save…** give the lines shown as text; **Clear** empties the list.

The Console keeps the newest 5,000 lines while the editor runs. Nothing in it is saved with the project, and nothing leaves your computer.

## The input line

The line at the Console's foot runs commands. The command line's commands run there on the open project, so the project is left out: `export --resolution 2048 --out maps`, `render --size 1920x1080 --out shot.exr`, `thumbnails --out previews`, `check`, `bake --save`, `nodes blur`. Paths are read from the project's folder — a project not saved yet needs full ones — and the first time a command writes into a folder, the editor asks whether it may; in a browser each file downloads. `pack`, `upgrade` and `jobs` are the command line's only.

The editor's own commands run there too, typed by their id — `file.save`, `edit.undo`, `graph.frame` — and do what their menu item or key does. `help` lists both kinds, and `help <command>` says more of one.

- <kbd>Enter</kbd> runs the line. <kbd>Tab</kbd> completes the word being typed: a command, an option, an option's choices, or the name of one of the project's materials, scenes, cameras or render profiles; where several fit, <kbd>Up</kbd> and <kbd>Down</kbd> choose among them.
- <kbd>Up</kbd> and <kbd>Down</kbd> otherwise step through the lines typed before, kept from one start to the next. <kbd>Escape</kbd> clears the line.
- What a command says goes in the list as it runs, its result last, unfolded. While it runs, the line says how far it has come, with **Cancel** — the status bar shows it too.
