---
title: Console
description: Reading the Console — what it records and at which level, filtering and searching it, following, copying and saving it, what it keeps and where, and what to do when it seems wrong.
sidebar_position: 3
---

**Window → Console** lists what the editor says as you work: problems it caught, notices it showed, work begun and finished with how long it took, custom nodes' compile messages, and the commands you run in its input line. Each line has its time, its level and where it came from. This page is about reading it; every control is named on the [Console panel](./panels/console.md) page, and what its input line runs on [Console commands](./console-commands.md).

![The Console with an error, a warning, information and verbose lines, the toolbar's level buttons counting each](/img/guide/console/console-panel.png)

## Quick start {#quick-start}

**Find out what went wrong.**

1. Click the count of errors and warnings in the status bar — **1 error** — or choose **Window → Console**.
2. Click **Info** to hide it, so only errors and warnings are left. Each error has a red edge down its left, each warning an amber one.
3. Click the arrow before a line to fold out its details: for a problem, where it was caught and the trail of code it came from.
4. Click a link on the line — a material, a node, a custom node — to go to what it is about.

**Copy it for a bug report.**

1. Click **Clear**, do again what went wrong, and come back: the Console now holds only what matters.
2. Turn **Verbose** on as well, so the lines show what was begun before it went wrong, and set the source list to **All sources**.
3. Click **Copy**, and paste it into your report — or **Save…** it as a file. Read it first (see [What a log holds](#what-a-log-holds)).

[Reporting a problem](../how-to/report-a-problem.md) goes through the whole of a report.

## What it records {#what-it-records}

Five parts of the editor say things to the Console — its [sources](./panels/console.md#sources):

- **Problem** — something that went wrong, caught by the editor (see [Problems](#problems)).
- **Notice** — a notice the editor showed you, kept after it has gone from view, with what it listed. Notices of success are **Info**.
- **Activity** — work as it began (**Verbose**: `Saving project: started`) and as it finished, with how long it took (**Info**: `Saving project: finished in 1.3 s`). Times under a second are given to a hundredth, under a minute to a tenth, then in minutes and seconds: `2 min 5 s`.
- **Custom node** — a custom node's compile messages, once its code has rested for a second, so typing does not fill the Console a key at a time; a project opened with a node that does not compile says so at once. A node that had messages and has none says `‹node›: compiles without problems` (see [Errors and warnings](./shader-language/errors.md)).
- **Command** — every line run from the input line and what it said (see [Console commands](./console-commands.md)).
- **Plugin** — what the plugins running write, and what goes wrong in them, each line with the plugin's name (see [Plugins](./settings/plugins.md)).

Each line has a level, which says how much it matters to you:

| Level | Read it as | Shown to begin with |
| --- | --- | --- |
| **Error** | Something failed, and what you asked for did not happen or did not finish. Fix or report it | Yes |
| **Warning** | It happened, but not wholly as asked — something was skipped, retried, left out or cancelled | Yes |
| **Info** | News: a notice, work finished, a command and its result. Nothing is wrong | Yes |
| **Verbose** | The trail: work as it began, a failed command's stack. Turn it on to see what led up to a problem | No |

A message said again straight after itself — the same level, source, message, details and links — is one line with its count, **×12**, and the time it was said last, so a message repeated every frame cannot push out what came before it.

### Problems {#problems}

A **Problem** is something that went wrong which the editor caught: the same problems **Help → Report a problem…** lists, and the ones caught while the editor was starting, before the Console was there to show them. Most are **Error**; one the editor got past — a file opened with parts missing, an out-of-memory it retried at a smaller size — is a **Warning**. A problem's details start `Caught by:`, which says where:

| Caught by | Where it went wrong |
| --- | --- |
| `window` | The editor's own code, with nothing there to catch it |
| `promise` | Work done in the background, with nothing waiting on it to catch it |
| `react` | A panel, or the editor's window, that could not draw itself |
| `gpu` | The graphics card refused something it was asked to do |
| `gpu-memory` | The graphics card ran out of memory — evaluating a material, or exporting one |
| `device-lost` | The graphics card stopped responding, and the editor lost it |
| `project` | Opening, saving or exporting a project or a package |
| `import` | A file you imported, refused |
| `export` | An export that failed |
| `boot` | Starting the editor — its GPU self-test — and restoring kept work |

After `Caught by:` comes the stack, where there is one: the trail of the editor's code the problem came from. It means little to you, but it is what tells the problem apart in a report.

## Filtering {#filtering}

The four level buttons and the source list together decide which lines are shown; the search narrows them further.

- **Errors**, **Warnings**, **Info** and **Verbose** each show or hide their level. The count on each is of the whole Console — whatever the source list and the search hide — with a line said again counted once.
- The source list shows **All sources**, or one alone. It lists only the sources there are lines from, in the order Problem, Notice, Activity, Custom node, Render effect, Shader subgraph, Material shader, Shared code, Command, Plugin; one you chose stays listed after **Clear**.

Filters only hide: a hidden line is still kept, counted and copied once shown again. When every line is hidden, the list says **No entry matches the filter.**

## Searching {#searching}

The search box shows only the lines that hold every word typed in it.

- Words are separated by spaces, and a line must hold **every** one, anywhere: `granite export` finds a line with both.
- Case does not count: `GRANITE` finds `Granite`.
- Part of a word is enough: `brick` finds `Bricks` and `bricks.png`.
- It looks in the message, the details — folded or not — the source's name and the names of the line's links. It does not look at the time or the level: use the level buttons for those.
- Quotes are matched as characters, not as a phrase; there are no wildcards, patterns or words to leave out.

| Typed | Finds |
| --- | --- |
| `granite` | Every line naming Granite, in its message, details or links |
| `caught by: gpu` | Problems whose details or message mention the GPU — those caught by `gpu` and `gpu-memory` among them |
| `written into` | The results of commands that wrote files |
| `line 12` | Custom node messages about line 12 (and anything else saying "line 12…") |

![The Console searched for json: only the lines holding it are left](/img/guide/console/console-search.png)

## Following {#following}

With **Follow** on — as it starts — the list keeps its newest line in sight as lines come. Scroll up to read what came before and **Follow** turns off, so the list stays where you are; scroll back to the foot, or click **Follow**, and it turns on again.

## Copy and Save {#copy-and-save}

**Copy** puts the lines the filters show on the clipboard as text; **Save…** writes the same text to a file, `Console.txt` — in the desktop app you choose where, in a browser it downloads. Both give every line shown, the older ones not drawn included, with their details even where folded. Lines hidden by a level button, the source list or the search are left out — so for a whole log, turn every level on, choose **All sources** and empty the search first.

The text has one line an entry, its details under it, each detail line indented by four spaces:

```text
2026-12-16 14:04:02.112 INFO    [Command] > export --material Granite --resolution 2048 --out maps
2026-12-16 14:04:08.305 INFO    [Command] 2 files written into D:\Projects\Rocks\maps
      Granite_basecolor_2048.png
      Granite_normal_2048.png
2026-12-16 14:04:08.307 INFO    [Activity] Running export: finished in 6.2 s
2026-12-16 14:05:31.540 INFO    [Command] > exprot
2026-12-16 14:05:31.541 ERROR   [Command] Unknown command "exprot". Did you mean "export"? Type `help` for the list.
2026-12-16 14:05:31.542 INFO    [Activity] Running exprot: finished in 0.00 s
2026-12-16 14:07:15.020 ERROR   [Custom node] Glow, line 2:1: Expected ';' here, not 'return' → Glow
```

- The date and time, to the millisecond, in your computer's time zone; a line said again has the time it was said last.
- The level, in capitals and padded to one width: `ERROR`, `WARNING`, `INFO`, `VERBOSE`.
- The source in brackets, then the message, then `(×2)` when it was said more than once in a row.
- Then, after `→`, the names of what the entry links to — the material, node, custom node or file — separated by commas, so the text still says what a message was about.

**Copy** says **Copied** once the text is on the clipboard, or **Copy failed** where the clipboard refused it; **Save…** works either way. A part of one message can be copied too: select it with the mouse and press <kbd>Ctrl</kbd>+<kbd>C</kbd>.

## Clear {#clear}

**Clear** empties the Console: every line, the hidden ones too, and with them the counts and the status bar's count of errors and warnings. It does not ask, and it cannot be undone — **Copy** or **Save…** first if you may need them. It leaves alone what **Help → Report a problem…** lists, and the lines typed in the input line.

## What is kept, and where {#what-is-kept}

| What | Kept | Where |
| --- | --- | --- |
| The Console's lines | The newest 5,000 while the editor runs; the oldest go as new ones come. The list draws the newest 1,000 it shows, and **Copy** and **Save…** still give them all | In memory only. Gone when the editor closes; never saved with the project |
| Lines typed in the input line | The last 200, until `history --clear` forgets them (see [History](./console-commands.md#history)) | The editor's own storage, kept from one start to the next: in the desktop app, in the year's user data folder; in a browser, in the browser's storage for the site |
| Problems for **Help → Report a problem…** | The last 100 this session; the dialog shows the last 20 | In memory only |
| Times the editor's page stopped or hung | Every one | Desktop app only: a text file, `logs/editor.log`, in the year's user data folder (see [Logs on disk](#logs-on-disk)) |

Nothing the Console holds leaves your computer unless you copy or save it and send it yourself.

### Logs on disk {#logs-on-disk}

The Console writes nothing to disk. The desktop app keeps one log file of its own, for the times the Console could not be there to tell you — when the editor's page stops (its graphics process taken down, memory run out) or stops responding:

- Windows: `%APPDATA%\SST Material Forge 2027\logs\editor.log`
- Linux: `~/.config/SST Material Forge 2027/logs/editor.log`

The year is the version year you run. Each line is a time in UTC and what happened — `The editor's page stopped (crashed, exit code …).`, `The editor's page stopped responding.`, `The editor's page responds again.`, `The editor was closed while its page was not responding.` The file only grows; delete it whenever you like, and the next line starts a new one. A new version year starts without it.

Commands run in a terminal write their own log where you ask, with `--log` (see [What it writes](./command-line.md#output)).

## What a log holds {#what-a-log-holds}

A Console log holds no part of a project — no graph, image or setting — but its words can still say more than you mean to share. Before you send one, read it for:

- **File paths.** Commands typed, what they wrote (`written into D:\Projects\…`), files missing or refused. A path can hold your user name, a client's name or a folder layout.
- **Names.** Your projects, materials, nodes, custom nodes, scenes, cameras, models and textures, in notices, activities and messages.
- **What you typed.** Every command, as typed, with its values.
- **Messages from the system.** A problem's message can quote a file path or a setting.

It does not hold your version, graphics card or system: **Help → About SST Material Forge → Copy build details** gives those, and **Help → Report a problem… → Copy error details** gives them with the problems recorded (see [Reporting a problem](../how-to/report-a-problem.md)). Edit the text as you like before sending it: a path shortened, a name replaced. Issues on the issue tracker are public.

## The input line {#the-input-line}

The line at the Console's foot runs commands on the open project: those of the [command line](./command-line.md), without the project — `export --resolution 2048 --out maps`, `render --size 1920x1080 --out shot.exr`, `check`, `nodes blur` — and the editor's own by their id: `file.save`, `graph.frame`. <kbd>Tab</kbd> completes, <kbd>Up</kbd> and <kbd>Down</kbd> step through the lines typed before, `help` lists everything. [Console commands](./console-commands.md) describes it all — what runs there and what only in a terminal, completion, quoting, history, paths and files.

## Troubleshooting {#troubleshooting}

**The Console is empty — "Nothing has been said yet."** Nothing has been said since the editor started or since **Clear** was pressed. The Console holds this session only: restarting empties it. Work as it begins is **Verbose**, hidden until you turn it on.

**"No entry matches the filter."** The Console holds lines, but every one is hidden. Press the level buttons that are off, choose **All sources**, and empty the search.

**The status bar counts errors, but the Console shows none.** **Errors** is off, a source is chosen, or the search leaves them out. The count is of every line, whatever is hidden.

**"The ‹n› older entries are not shown: filter or search to find them."** The list draws the newest 1,000 lines it shows. Narrow it with the level buttons, the source list or a search to reach older ones; **Copy** and **Save…** give them all already.

**A line I saw earlier is gone.** The Console keeps the newest 5,000 lines; past that the oldest go. **Clear** and restarting the editor empty it too.

**The list does not move to new lines.** **Follow** is off — scrolling up turned it off. Scroll to the foot, or click **Follow**.

**"Copy failed".** The clipboard refused the text, as a browser can for a page without its permission. Use **Save…**, or select the text and press <kbd>Ctrl</kbd>+<kbd>C</kbd>.

**Copy and Save… cannot be clicked.** No line is shown: there is nothing to copy. **Clear** cannot be clicked when the Console is empty.

**A link is struck through.** What it names is no longer in the project: deleted, or in a project no longer open. (In a browser a file's link is its name in plain text, never struck through: only the desktop app can show a file in its folder.)

**A problem keeps coming back as ×100 and more.** It happens every frame — often a graphics card that cannot keep up. Its count grows on one line, so the lines before it stay. Read its first line and details, and report it if it does not stop.

**A command did nothing, or said something unexpected.** See [Console commands → Troubleshooting](./console-commands.md#troubleshooting).
