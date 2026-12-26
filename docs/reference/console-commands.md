---
title: Console commands
description: The Console's input line — which commands run there and which only in a terminal, typing and quoting, completion, history, progress and Cancel, paths and files, and what its messages mean.
sidebar_position: 3.5
---

The line at the foot of the [Console](./console.md), after its `>` prompt, runs commands on the open project: the [command line](./command-line.md)'s commands, without the project, and the editor's own commands by their id. What a command says goes into the Console as it runs, its result last. A command tried here runs the same in a terminal, with the project put back after its name: `export --material Granite --out maps` here is `sstmf export Rocks.sstmfproj --material Granite --out maps` there.

![The Console after info and an export: the project's contents, then the files the export wrote](/img/guide/command-line/console-commands.png)

## Running a command {#running-a-command}

Type the line and press <kbd>Enter</kbd>. In the Console:

1. The line itself, as `> export --out maps` — **Info**, source **Command**.
2. **Running export: started** — **Verbose**, source **Activity**.
3. What the command says as it works, at its own levels: a warning for what it skipped, an error for what failed.
4. Its result: one line, what it holds unfolded under it — the files written, the project's contents, a help text.
5. **Running export: finished in 6.2 s** — **Info**, source **Activity**.

When it does not end well, a last line says so: `"export" was cancelled.` (**Warning**) when it was cancelled, or `"export" ended with errors (exit code 1).` (**Error**), the [exit code](./command-line.md#exit-codes) a terminal would have given. A line that could not be read, or a command refused here, says why in an error of its own, with no such last line.

One command runs at a time. While it runs, a line over the input says **Running export…** — then what it is doing, with a bar of how far it has come where it can tell — and **Cancel**; the input says **A command is running…**. You can type the next line meanwhile, but <kbd>Enter</kbd> runs nothing until the command ends: it adds a warning to the Console, `"export" is still running: wait for it, or cancel it, first.`, and leaves your line where it is, to run once the command has ended. The status bar shows the same work, with a button to cancel it. **Cancel** asks the command to stop at its next step: files it had finished stay written. Closing the Console does not stop it.

## What runs here {#what-runs-here}

### Commands of the command line {#command-line-commands}

These run on the open project, as it is now — unsaved changes included — so the project is left out of the line:

| Command | Reference |
| --- | --- |
| `info`, `inputs`, `nodes` | [Looking inside projects](./commands/inspect.md) |
| `check` | [Checking and comparing](./commands/check-and-compare.md#check) |
| `export` | [Exporting maps](./commands/export.md#export) |
| `render`, `thumbnails`, `docs`, `contact-sheet` | [Rendering and reviews](./commands/render.md) |
| `bake`, `edit`, `relink` | [Baking and changing projects](./commands/change-projects.md) |
| `help` | [help](#help) below |
| `history` | [History](#history) below — the Console's own, not in a terminal |

`edit` and `relink` change the open project, each change a step you can undo, and save it only when given `--save` (or `--out`, to save it as another file). `bake --save` saves the project with its baked maps, as saving in the editor does. The Console reads no files of your machine, so `bake --low`, `--high` and `--cage` and `info <model file>` are the command line's alone.

### Commands for a terminal only {#terminal-only}

Commands that work on files or machines rather than the open project run only in a terminal: `upgrade`, `pack`, `new`, `watch`, `library`, `plugin`, `run`, `compare`, `diff`, `serve`, `gpus`, `licence` and `jobs`. Typed here, they say so — `"pack" runs on the command line only: sstmf pack <project> …` — and do nothing. <kbd>Tab</kbd> does not offer them.

So do the options for runs started from a terminal: `--json`, `--log`, `--gpu`, `--gpu-memory`, `--timeout`, `--licence`, `--remap` and `--server`. Given here, the command runs without them, with a warning: `--json is for the command line; left out here.`

### The editor's commands {#editor-commands}

The editor's own commands run here by their id, and do what their menu item or key does: `file.save`, `file.saveAs`, `edit.undo`, `edit.redo`, `graph.frame`, `graph.frameSelection`, `help.guide`… They take no arguments, and case does not count: `File.Save` runs too. `help` lists them all, under **Editor commands, as the menus and keys run them:**. The commands of one panel — the 3D View's tools and views — are not among them: they work on the view you work in, and only there.

### help {#help}

| Typed | Gives |
| --- | --- |
| `help` | Every command that runs here, with its one line, then the editor's commands |
| `help export` / `export --help` | That command's usage, what it does, its arguments and options with their defaults, and examples — written as typed here, without the project, and **Runs on the open project.** |
| `help file.save` | What an editor command does |

## Typing a line {#typing-a-line}

A line is words separated by spaces: the command, then its arguments and options. Case does not count in command and option names.

- **Spaces in a value.** Put the value in quotes, double or single: `export --material "Stylized Bricks"`. Without them, `Stylized` and `Bricks` would be two words.
- **A quote in a value.** Put a backslash before it — `\"` — or quote the value with the other kind: `'a "quoted" name'`. Inside single quotes a backslash is just a backslash.
- **No shell.** Nothing else is special here: `$`, `%`, `{…}`, `#`, `&` and `*` are plain characters, so the templates and colors a terminal needs quoted (see [Spaces and quoting](./command-line.md#quoting)) need no quotes here: `--name {material}_{map}`, `--set Tint=#ff8800`.
- **One line, one command.** There is no way to run several on one line, to break one over several, or to pipe one into another. For a run of commands, use a [job file](./command-line.md#job-files) in a terminal.

## Completion {#completion}

<kbd>Tab</kbd> completes the word before the cursor — whatever follows the cursor is left as it is. What it offers depends on where the word is:

| Where | Offers |
| --- | --- |
| The first word | The commands that run here and the editor's commands, each with what it does |
| After `help` | The same, to say more of one |
| A word starting `-` | The command's options not given yet (those given more than once, such as `--set`, every time), each with its summary. The terminal-only options are left out |
| After an option with choices — `--normals `, `--renderer ` | Its choices |
| After `--material `, `--scene `, `--camera `, `--profile ` | The names of the project's materials, scenes, cameras or render profiles, in order, in quotes where a name has a space |
| An argument with choices | Its choices |

Matching ignores case and an opening quote: `--material "sty` offers `"Stylized Bricks"`.

- **One fits**: it is put in, with a space after it, ready for the next word.
- **Several fit**: what they all start with is filled in, and a list opens above the line. <kbd>Up</kbd> and <kbd>Down</kbd> choose — round from the last to the first — and <kbd>Enter</kbd> or a click puts the chosen one in. <kbd>Esc</kbd>, typing on or leaving the line closes the list.
- **None fits**: nothing happens. Values that are not choices or names — sizes, paths, numbers — are not offered. To be offered an option's values, type the option in full and a space first.

![The input line after render --renderer and Tab: the choices raster and raytraced, each with what the option does](/img/guide/console/console-choices.png)

## History {#history}

<kbd>Up</kbd> steps back through the lines run before, <kbd>Down</kbd> forward; past the newest is the line you were typing, as you left it. The last 200 lines are kept, from one start of the editor to the next — a line run twice in a row once — including lines that failed. They are kept in the editor's own storage on this computer: in the desktop app, in the year's user data folder; in a browser, in its storage for the site.

The lines can hold paths and names of your projects. To see them all, or forget them:

| Typed | Does |
| --- | --- |
| `history` | Lists the lines typed before, the newest last — itself among them — under **‹n› lines typed before, the newest last:** |
| `history --clear` | Forgets every line typed before, on this computer too, and says **The lines typed before were forgotten.** <kbd>Up</kbd> then has nothing to step back to |

**Clear** in the toolbar empties the Console's entries and leaves the history alone. `history` is the Console's own: a terminal keeps its own history, and says `"history" runs in the editor's Console only.`

## Paths and files {#paths-and-files}

- **Paths are read from the project's folder.** `--out maps` beside `D:\Projects\Rocks\Rocks.sstmfproj` is `D:\Projects\Rocks\maps`. A full path is taken as it is.
- **A project not saved yet** has no folder: in the desktop app, a path that is not full is refused — `"maps" is read from the project's folder, and the project is not saved yet: save it, or give a full path.` — so save first or give a full path.
- **The first time a command writes into a folder**, the desktop app asks **Let the Console write files into ‹folder›?** — **Allow** or **Cancel**. Asked once for each folder while the editor runs; **Cancel** ends the command with `Not allowed to write into ‹folder›.`
- **In a browser**, each file a command writes downloads instead, under its own name: the folder in a path is left out.
- A file a command wrote, or found missing, is linked on its line: click it to show it in its folder (desktop app only).

## Materials held after a recovery {#materials-held}

After work is restored without its materials, commands that evaluate materials — `export`, `render`, `thumbnails`, `docs`, `contact-sheet`, `bake` and `check --evaluate` — are refused until you choose **Show materials** on the bar across the editor: `"export" evaluates materials, and they are held: choose Show materials first, then run it again.` The rest run as usual (see [Recovering work](../how-to/recover-work.md)).

## Keys {#keys}

| Keys | What they do |
| --- | --- |
| <kbd>Enter</kbd> | Run the line; with the completion list open, take the chosen item |
| <kbd>Tab</kbd> | Complete the word before the cursor |
| <kbd>Up</kbd> / <kbd>Down</kbd> | Choose in the completion list; otherwise, step through the lines typed before |
| <kbd>Esc</kbd> | Close the completion list; with none open, empty the line |
| <kbd>Shift</kbd>+<kbd>Tab</kbd> | Not taken: moves the focus back |

## Troubleshooting {#troubleshooting}

| The Console says, or does | Why, and what to do |
| --- | --- |
| <kbd>Enter</kbd> does nothing | The completion list is open, and <kbd>Enter</kbd> took its item: press it again. An empty line runs nothing |
| `"export" is still running: wait for it, or cancel it, first.` | A command is running (**A command is running…**): wait, or **Cancel** it. Your line is left as typed, to run with <kbd>Enter</kbd> once it has ended |
| `Unknown command "exprot". Did you mean "export"? …` | The first word is no command. `help` lists them; <kbd>Tab</kbd> completes them |
| `"pack" runs on the command line only: sstmf pack <project> …` | Run it in a terminal (see [Commands for a terminal only](#terminal-only)) |
| `--json is for the command line; left out here.` | The command ran without it (see [Commands for a terminal only](#terminal-only)) |
| `"file.save" takes no arguments.` | Editor commands take none: type the id alone |
| `"file.save" cannot be run now.` | The editor's command could not run at this moment — as its key would do nothing now. Try it from its menu to see why |
| `A quote is not closed: "` | A value's closing quote is missing |
| `… is read from the project's folder, and the project is not saved yet …` | Save the project, or give a full path |
| `Not allowed to write into ‹folder›.` | **Cancel** was chosen when the Console asked. Run it again and choose **Allow**, or write elsewhere |
| `"export" evaluates materials, and they are held …` | Choose **Show materials** first (see [Materials held after a recovery](#materials-held)) |
| `"export" ended with errors (exit code ‹n›).` | Read the errors above it; the [exit code](./command-line.md#exit-codes) says what kind of problem it was. With **Verbose** on, an unexpected failure also shows its stack |
| `"export" was cancelled.` | **Cancel** was pressed; files already written stay |
| <kbd>Tab</kbd> offers nothing | Nothing fits what is typed, or the word takes a value completion does not offer (see [Completion](#completion)) |
| In a browser, files land in the downloads folder | A browser cannot write into a folder: each file downloads under its own name |

The commands' own messages — a name not found, a value out of range — are explained with each command (see [Troubleshooting the command line](./commands/troubleshooting.md)).
