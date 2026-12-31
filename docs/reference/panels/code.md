---
title: Code
description: The Code panel, where a custom node's code is edited and compiled as you type — the editor and its marks, the status line and problem list, find and replace, undo, where the code is kept, every key, and what to do when a change seems to do nothing.
sidebar_position: 6
---

The Code panel edits the code of a custom node — a node written in the editor's own language (see [Writing your own nodes](../shader-language.md), or start with [A tour of the language](../shader-language/tour.md)). [Render effects](../shader-language/render-effects.md) and [material shaders](../shader-language/material-shaders.md) are edited in it too, and all this page says of a node goes for them: only where each is kept and used differs. A moment after you stop typing it compiles the code, and every graph using the node shows the result. Code that does not compile never breaks a graph: the node goes on running the last version that compiled, and the panel says what is wrong and where.

![A Code panel holding a custom node's code, its status line saying it compiled](/img/guide/custom-nodes/code-panel.png)

From top to bottom:

- **Header**: the tab, titled with the node's name, and the panel's two buttons.
- **Gutter**, down the left of the code: line numbers, and a marker beside each line with a problem.
- **Code**, colored by what each word is.
- **Status line**: how the last compile went.
- **Problem list**: each error and warning of the last compile, with its line and column.

## Quick start {#quick-start}

1. In the Explorer, right-click **Custom Nodes** and choose **New** › **Custom node**. A working node, **New Node**, is added.
2. Right-click **New Node** and choose **Edit source**. A Code panel opens beside the graph, holding the node's code, and its status line says **Compiled — 1 pass, 1 output**.
3. Change something: in `float Amount = 0.5;`, make it `0.9`. A moment after you stop typing, the status line says **Compiled** again, and **Amount** starts at 0.9 on the nodes you add from now on.
4. Make a mistake: delete that line's `;`. The next line is underlined, the status line turns to the error color and counts the errors, and the problem list says what the compiler expected. The node keeps drawing as it did.
5. Click the problem in the list: the editor goes to the place and selects it. Put the `;` back.
6. Save the project (<kbd>Ctrl</kbd>+<kbd>S</kbd>, from the code too, or **File → Save**): the code is saved with it.

[Your first custom node](../../tutorials/your-first-custom-node.md) goes on from here to a node of your own used in a material; [Working on a custom node's code](../../how-to/work-in-the-code-panel.md) covers the jobs that come up while you write one.

## Opening it {#opening-it}

- Right-click a custom node, a render effect, a material shader or shared code in the Explorer and choose **Edit source**: a Code panel opens for that node and stays on it, whatever is picked afterwards. The first opens to the right of the graph panel, where what the code draws can be watched as you type; each one after it opens as a tab beside the other Code panels. **Edit source** on a node that already has its panel brings that panel forward rather than opening a second.
- A custom node's link in the [Console](./console.md) opens its code the same way.
- **Edit Code**, in the Properties of a [Code node](../shader-language/visual-graphs.md#code) of a render effect built from nodes, opens that node's source. Its panel has no buttons in its header: the code is part of the graph, and is saved, copied and undone with it.
- **Window → Code** opens a Code panel that shows whichever custom node, render effect, material shader or shared code is picked in the Explorer, or the Code node selected in the graph, following the pick. Each use of it opens another panel.

The tab is titled with the node's name, and follows it when the node is renamed. A panel that follows the pick, with no custom node picked, says *Select a custom node, render effect, material shader or shared code in the Explorer, or a Code node in a graph, to edit its source here.* A panel kept for a node that has since been deleted, or that belongs to a project no longer open, says *What this editor showed is no longer in the project.*; it shows the node again if the deletion is undone.

Double-clicking a custom node in the Explorer renames it, as it does any row; its code opens only with **Edit source**.

## Header {#header}

| Button | What it does |
| --- | --- |
| **Show generated code** | Shows what the source becomes for the GPU, in place of it (see [Generated code](#generated-code)). There once the source has compiled |
| **Save to Asset Library** | Keeps the node's code in your asset library, under the node's name, where every project offers it under **Custom › My Library** in the node menu. Once your library has a node of that name the button is **Update in Asset Library**, as in the Explorer's menu, and replaces it without asking. The message that follows says **Updated** when a node of yours was replaced, and **Saved** otherwise — a built-in node of the same name is never replaced, and stays beside yours |
| **Export as .sstmfmcn** | Writes the code as a file of its own, named after the node — `.sstmfre` for a render effect, `.sstmfsl` for a material shader, `.sstmfsc` for shared code: the desktop app asks where, a browser downloads it |

The last two use the code as it is in the editor, including what was typed a moment ago. The Explorer's menu on the node has both too, and **Remove from Asset Library** (see [Explorer](./explorer/menus.md#package-menus)); [Using the asset library](../../how-to/asset-library.md) says how the library is laid out.

The tab's own menu (right-click the tab) has what every panel's has: **Move to new window**, **Float**, **Maximize**, **Close** and **Close others** (see [Tabs](../menus.md#tabs)).

## The editor {#the-editor}

The code is shown in a fixed-width font, with the line the cursor is on lit and its number brightened in the gutter. Lines are not wrapped: a line longer than the panel is wide scrolls sideways. Tab characters show four columns wide.

Words are colored by what they are — comments (in italics), keywords such as `if` and `return`, types such as `float3` and `Texture2D`, numbers and strings, the attributes that declare the node (`Node`, `Input`, `Param`…), the values and functions the language provides (`Resolution`, `smoothstep`…), and operators. The colors are taken from the theme's node category colors, so a light theme recolors the code too (see [Node categories](../settings/appearance.md#node-categories)); its size follows **Text size** (see [Text](../settings/appearance.md#text)). The coloring reads one line at a time and knows nothing of what the code means: only the compiler, through the marks below, says whether it is right.

A theme's own stylesheet, under **Settings → Appearance**, is edited in the same editor with the same keys, without the colors, the completion list or the compiler (see [Parts and stylesheet](../settings/appearance.md#stylesheet)).

### Gutter and marks {#gutter}

Where the compiler found a problem, the code is underlined — in the error color for an error, in the warning color for a warning — and the gutter shows a marker beside the line. Point at the underline, or at the marker, to read the message in a tooltip.

![A Code panel with a mistake in it: the place underlined, a marker in the gutter, and the message in a tooltip by the pointer](/img/guide/code-panel/problem-tooltip.png)

The marks move with the text as you type, and are put right at the next compile. What each message means, and how to fix it, is in [Errors and warnings](../shader-language/errors.md).

## Status line and problem list {#status-and-problems}

The line under the code says how the last compile went, in the theme's colors for success, warnings and errors:

| Status | Meaning |
| --- | --- |
| **Compiling…** | It has not been compiled yet |
| **Compiled — *N* passes, *N* outputs** | It compiled with nothing to say; the node runs this code. A structure output counts once, however many passes write its fields |
| **Compiled with *N* warnings — *N* passes, *N* outputs** | It compiled, and the node runs it, but the compiler has warnings, listed below. A warning is usually a mistake worth fixing |
| ***N* errors — the node keeps running the last version that compiled** | It does not compile. Every node using it keeps the last version that did, so nothing goes black in the middle of a word |
| ***N* errors — the node cannot run until they are fixed** | It does not compile, and no version of it has since the project was opened: its nodes show the first error in place of an image |
| **Not checked in full yet: nothing the effect draws reads this node** | A [Code node](../shader-language/visual-graphs.md#code) only: wire it to the effect's output to have it compiled. Mistakes in how it is written are shown already |
| **Nothing is wrong here; another node keeps the effect from compiling** | A Code node only: look for the node with a red outline |

Under it, the problem list gives each error and warning of the last compile, in the order the compiler found them: its line and column (in the error or warning color), then the message. Click one — or reach it with <kbd>Tab</kbd> and press <kbd>Enter</kbd> — to go there: the editor scrolls to the place, selects what the message is about and takes the focus, so you can type the fix straight away. Fix the first message first: a mistake often causes others after it.

### Work {#work}

Beside the status, **Work, in image reads** says the most each pass and function can do each time it is run — once a pixel, for most — counted as so many reads of an image. Loops count for every turn they can take, and what is only in one branch of an `if` counts as if it were taken. It is for comparing: a change that takes a pass from 400 to 40 makes it that much lighter. What the compiler allows at most is in [Limits](../shader-language/limits.md).

![The Code panel with a semicolon missing: the next line underlined, the status line counting two errors, and both listed under the code](/img/guide/custom-nodes/code-panel-error.png)

The list is as tall as it needs, up to about a third of the panel, and scrolls past that.

## When it compiles {#when-it-compiles}

- **A moment after you stop typing** — 0.3 seconds after the last change — and at once when the editor loses the focus (a click in another panel, say) or the panel closes. Typing faster than that compiles nothing until you pause.
- Compiling takes a moment, the graphs using the node are evaluated again, and the 3D View and Node View show the result as soon as it is drawn. Materials nobody is looking at are not drawn until they are looked at.
- Code that compiles is then built for the GPU. If the GPU refuses a pass — a fault in the editor's compiler, not in your code — the problem list says so at line 1, and the node stops running until the code changes (see [When the GPU refuses it](../../how-to/debug-a-custom-node.md#gpu-refuses)).
- The [Console](./console.md) gets each node's messages too, once they have stayed the same for a second, each with a link that opens the node's code; and when a node that had messages compiles cleanly, a line saying so.

## Editing {#editing}

### Completion {#completion}

As you type a word, a list of the language's words that match it opens under the cursor: keywords, types, the attributes (marked *attribute*), the values every pass can read (`Resolution`, `TexelSize`, `ImageSize`, `TexelStep`, `Iteration`), the image reads (`Sample`, `SamplePoint`, `Load`, `Gather` and the rest) and every built-in function. Words that begin with what you typed come first, then words that hold its letters in the same order. <kbd>Ctrl</kbd>+<kbd>Space</kbd> opens the list where you are without typing.

![The completion list open under a half-typed word, offering smoothstep](/img/guide/code-panel/completion.png)

<kbd>Up</kbd> and <kbd>Down</kbd> (or <kbd>Page Up</kbd> and <kbd>Page Down</kbd>) move through it, <kbd>Enter</kbd> or a click puts the word in, and <kbd>Esc</kbd> closes it. <kbd>Tab</kbd> does not take a word from the list: it indents, as always. What each function does is in [Functions](../shader-language/functions.md).

The names of your own are in the list too: your settings, functions, structs and constants, the variables declared above the cursor in the function you are in, and what shared code brings in with `#include`. After a point — `Point.`, a texture, a struct of yours — the list holds only what that has. Nothing is offered inside a comment or between quotes.

### What a word means {#what-a-word-means}

Point at a word and wait a moment:

- **One of your own names** shows how it is declared, and the comment written above it or at the end of its line. **Go to line…** takes the cursor there; a name from shared code says which, and **Go to it in…** opens that shared code in a Code panel.
- **One of the language's** — a function, a value such as `Point.Normal`, an attribute, a setting in an attribute's brackets — shows what this guide says of it. **Read more** opens the page.

<kbd>F12</kbd> goes from the name at the cursor to where it is declared, without the pointer. <kbd>Ctrl</kbd>+<kbd>U</kbd> takes the cursor back to where it was, when that is in the same source.

### Brackets and comments {#brackets-and-comments}

- Typing `(`, `[`, `{` or `"` where nothing follows on the line, or before a space, a closing bracket, `;` or `:`, types its closing one after the cursor too. Typing that closing one when it is already next steps over it, and <kbd>Backspace</kbd> between an empty pair deletes both.
- With the cursor beside a bracket, it and its matching bracket are both marked; a bracket with no match is marked as such. <kbd>Ctrl</kbd>+<kbd>Shift</kbd> with `\` jumps to the matching bracket.
- <kbd>Ctrl</kbd>+<kbd>/</kbd> turns the lines the cursor or selection is on into `//` comments, or back. <kbd>Shift</kbd>+<kbd>Alt</kbd>+<kbd>A</kbd> puts `/* */` around the selection, or takes it away.

### Indenting {#indenting}

- <kbd>Enter</kbd> starts a new line indented by four spaces for each `{` still open above it, as a new node's code is written. Between a `{` and its `}`, it puts the `}` on a line of its own below, the cursor on an empty, indented line between.
- Typing a `}` at the start of a line moves it back to line up with the line that opened its `{`.
- <kbd>Ctrl</kbd>+<kbd>Alt</kbd> with `\` indents the line the cursor is on — or every line of the selection — by the braces, as <kbd>Enter</kbd> would: a way to tidy pasted code.
- <kbd>Tab</kbd> indents the line the cursor is on — or every line of the selection — by four spaces, wherever on the line the cursor is, and <kbd>Shift</kbd>+<kbd>Tab</kbd> takes four columns of indentation away. <kbd>Ctrl</kbd> with `]` and `[` do the same.

### Lines {#lines}

| Keys | What they do |
| --- | --- |
| <kbd>Alt</kbd>+<kbd>Up</kbd> / <kbd>Alt</kbd>+<kbd>Down</kbd> | Move the line, or the selected lines, up or down a line |
| <kbd>Shift</kbd>+<kbd>Alt</kbd>+<kbd>Up</kbd> / <kbd>Shift</kbd>+<kbd>Alt</kbd>+<kbd>Down</kbd> | Copy the line, or the selected lines, above or below |
| <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>K</kbd> | Delete the line, or the selected lines |
| <kbd>Ctrl</kbd>+<kbd>Enter</kbd> | Start a new line below this one without splitting it |
| <kbd>Alt</kbd>+<kbd>L</kbd> | Select the whole line; again to take in the next |

### Selecting {#selecting}

- <kbd>Shift</kbd> with any key that moves the cursor selects as it moves: <kbd>Shift</kbd>+<kbd>Right</kbd> a character, <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>Right</kbd> a word, <kbd>Shift</kbd>+<kbd>End</kbd> to the end of the line, <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>End</kbd> to the end of the code.
- <kbd>Ctrl</kbd>+<kbd>A</kbd> selects all the code; <kbd>Ctrl</kbd>+<kbd>D</kbd> selects the word at the cursor, and <kbd>Ctrl</kbd>+<kbd>I</kbd> the word, number or operator there. Double-click selects a word, triple-click a line.
- With text selected, every other place the same text appears is marked too.
- <kbd>Esc</kbd> goes back to one cursor; pressed again, it lets go of the selection, leaving the cursor where it ended.
- <kbd>Ctrl</kbd>+<kbd>U</kbd> takes back the last move of the cursor or the selection, and <kbd>Alt</kbd>+<kbd>U</kbd> does it again: a way back to where you were after a jump.

### Several cursors {#several-cursors}

The editor can hold several cursors and selections at once: what you type, delete or paste happens at each.

- <kbd>Ctrl</kbd>-click adds a cursor where you click; <kbd>Alt</kbd>-drag selects a rectangle, a cursor on each line it crosses.
- <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>Up</kbd> and <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>Down</kbd> add a cursor on the line above or below.
- <kbd>Ctrl</kbd>+<kbd>D</kbd>, with text selected, adds the next place the same text appears to the selection; press it again for each one after. <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>L</kbd> selects every place at once.
- **All** in the find bar selects every match (see [Find and replace](#find-and-replace)).
- <kbd>Esc</kbd> goes back to the one main cursor.

## Find and replace {#find-and-replace}

<kbd>Ctrl</kbd>+<kbd>F</kbd> opens the find bar at the foot of the editor, the focus in its **Find** field. It starts with the selected text, if any (up to 100 characters), or else the last search. Every match is marked as you type.

![The find bar under the code, searching for Width by word, with its replacement typed, every match marked in the code](/img/guide/code-panel/find-and-replace.png)

| Part | What it does |
| --- | --- |
| **Find** | What to look for. <kbd>Enter</kbd> goes to the next match, <kbd>Shift</kbd>+<kbd>Enter</kbd> the one before |
| **Next** / **Previous** | Go to the next match, or the one before; past the last, the search starts again from the top |
| **All** | Selects every match, each with a cursor of its own: what you type then changes them all (see [Several cursors](#several-cursors)) |
| **Match case** | Only matches with the same capitals: `width` does not find `Width` |
| **Regexp** | Reads **Find** as a regular expression. **Replace** can then put in what it matched: `$&` the whole match, `$1`, `$2`… a group, `$$` a dollar sign |
| **By word** | Only whole words: `Width` does not find `WidthScale` |
| **Replace** (the field) | What to put in its place. <kbd>Enter</kbd> replaces the current match and goes to the next |
| **Replace** (the button) | Replaces the current match and goes to the next |
| **Replace all** | Replaces every match, as one step of undo |
| **×** | Closes the bar; so does <kbd>Esc</kbd> while the focus is in it |

Without **Regexp**, `\n`, `\t` and `\\` in either field stand for a new line, a tab and a backslash.

<kbd>F3</kbd> and <kbd>Shift</kbd>+<kbd>F3</kbd>, or <kbd>Ctrl</kbd>+<kbd>G</kbd> and <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>G</kbd>, go to the next and previous match from the code too, with the bar open or closed; before anything has been searched for, they open the bar.

### Go to a line {#go-to-line}

<kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>G</kbd> opens a **Go to line** field at the foot of the editor, holding the number of the line you are on. Type where to go and press <kbd>Enter</kbd> (or **Go**); <kbd>Esc</kbd> closes it.

![The Go to line field at the foot of the editor, with a line number typed in it](/img/guide/code-panel/go-to-line.png)

| Type | Goes to |
| --- | --- |
| `40` | Line 40 |
| `40:12` | Line 40, column 12 |
| `+5` / `-5` | Five lines below or above this one |
| `50%` | Halfway down the code |

Columns count from 1, as messages count them: a message at `40:12` is reached by typing `40:12`. A line or a column past the end goes to the last.

## Undo {#undo}

The Code panel keeps its own undo history while you type: <kbd>Ctrl</kbd>+<kbd>Z</kbd> takes back a step, and <kbd>Ctrl</kbd>+<kbd>Y</kbd> (on Linux, <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>Z</kbd> too) does it again. Typing with less than half a second's pause between keys is one step; the last hundred steps or more are kept.

- It is the panel's alone. The editor's **Undo** — the menu bar's button, **Edit → Undo**, and <kbd>Ctrl</kbd>+<kbd>Z</kbd> anywhere outside the code — never takes back typing; and <kbd>Ctrl</kbd>+<kbd>Z</kbd> in the code never takes back anything done elsewhere.
- It lasts while the panel shows the node. Closing the panel ends it, and so does a panel that follows the pick moving to another node: opened again, the code starts with no history.
- Code changed from outside the panel — by another Code panel on the same node — replaces what the panel shows, as one step its own undo can take back.

To keep a version to come back to, export it (**Export as .sstmfmcn**), or save it to your asset library under another name.

## Where the code is kept {#where-the-code-is-kept}

- The code belongs to the project: it is saved with it, a change to it is an unsaved change of the project like any other, and autosave keeps it (see [Recovering work](../../how-to/recover-work.md#autosave)).
- What you type reaches the project when it compiles — at the pause, or when the editor loses the focus — so a save never misses more than the last moment's typing, and a click on **File** takes in even that.
- What is saved is the code as it is, not the last version that compiled: a project saved while a node's code has errors opens with that node unable to run until they are fixed.
- <kbd>Ctrl</kbd>+<kbd>S</kbd> saves the project from inside the code too, with what was typed a moment ago (see [Keys](#app-keys)). **File → Save** works from anywhere.
- A node of your asset library is never edited where it is kept. Picked from **Custom › My Library** in the node menu, it is copied into the project's **Custom Nodes**, and the copy is what the Code panel edits; **Update in Asset Library** puts the change back in the library.
- Deleting a custom node in the Explorer leaves the nodes using it in place, saying their code is gone, until you undo.

## Several panels and windows {#several-panels}

- Each Code panel shows one node. Open as many as you like, one per node with **Edit source**, and read them side by side by dragging a tab to the side of another panel (see [Arranging the workspace](../../get-started/the-interface.md#arranging-the-workspace)).
- Two panels on the same node — one kept for it and one following the pick — show the same code: what is typed in one replaces the other's text at the pause, so type in one at a time.
- **Move to new window** in the tab's menu puts the panel in a window of its own — on a second screen, say, with the graph and the 3D View full size on the first. It edits, compiles and takes its keys there as it does docked (see [Separate windows](../../get-started/the-interface.md#separate-windows)).
- **Maximize** in the tab's menu gives the panel the whole window for a long node. <kbd>Shift</kbd>+<kbd>Space</kbd> does it too, but only with the focus outside the code: in the code it types a space.

## Generated code {#generated-code}

The compiler turns a source into WGSL, the language the GPU is given. **Show generated code** in the header shows it, to read and copy but not to change: a source of several passes, or a shader, has a list above the code to choose the part from. It follows the source: each compile that succeeds replaces it. **Show the source** goes back, with the cursor and the undo as they were.

Most code is written without ever looking here. It answers what a macro became, or what a loop was turned into, and helps when the GPU refuses what the compiler let through (see [When the GPU refuses it](../../how-to/debug-a-custom-node.md#gpu-refuses)).

## Keys {#keys}

These hold while the focus is in the code. They are the same on Windows and Linux, but where a row says otherwise; they are named as on a US keyboard, and a key named by its character is wherever your layout types it. On a layout whose right <kbd>Alt</kbd> types characters, <kbd>Ctrl</kbd>+<kbd>Alt</kbd> keys may type a character instead.

### Moving {#moving-keys}

| Keys | What they do |
| --- | --- |
| <kbd>Left</kbd> / <kbd>Right</kbd> | A character left or right |
| <kbd>Ctrl</kbd>+<kbd>Left</kbd> / <kbd>Ctrl</kbd>+<kbd>Right</kbd> | A word left or right |
| <kbd>Alt</kbd>+<kbd>Left</kbd> / <kbd>Alt</kbd>+<kbd>Right</kbd> | Over the word, number or operator before or after the cursor |
| <kbd>Up</kbd> / <kbd>Down</kbd> | A line up or down |
| <kbd>Page Up</kbd> / <kbd>Page Down</kbd> | A page up or down |
| <kbd>Home</kbd> / <kbd>End</kbd> | The start (first the text's start, then the line's) or the end of the line |
| <kbd>Ctrl</kbd>+<kbd>Home</kbd> / <kbd>Ctrl</kbd>+<kbd>End</kbd> | The start or the end of the code |
| <kbd>Ctrl</kbd>+<kbd>Shift</kbd> with `\` | The bracket matching the one beside the cursor |
| <kbd>F12</kbd> | Where the name at the cursor is declared (see [What a word means](#what-a-word-means)) |
| <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>G</kbd> | Go to a line (see [Go to a line](#go-to-line)) |

<kbd>Shift</kbd> with any key that moves the cursor selects as it moves.

### Editing {#editing-keys}

| Keys | What they do |
| --- | --- |
| <kbd>Enter</kbd> / <kbd>Shift</kbd>+<kbd>Enter</kbd> | A new line, indented for the braces open above it |
| <kbd>Ctrl</kbd>+<kbd>Enter</kbd> | A new line below, without splitting this one |
| <kbd>Backspace</kbd> / <kbd>Shift</kbd>+<kbd>Backspace</kbd> | Delete the character before the cursor, or the selection; between an empty pair of brackets, both |
| <kbd>Delete</kbd> | Delete the character after the cursor, or the selection |
| <kbd>Ctrl</kbd>+<kbd>Backspace</kbd> / <kbd>Ctrl</kbd>+<kbd>Delete</kbd> | Delete the word before or after the cursor |
| <kbd>Tab</kbd> / <kbd>Shift</kbd>+<kbd>Tab</kbd> | Indent the line or the selected lines by four spaces, or take four columns away |
| <kbd>Ctrl</kbd> with `]` / `[` | The same as <kbd>Tab</kbd> and <kbd>Shift</kbd>+<kbd>Tab</kbd> |
| <kbd>Ctrl</kbd>+<kbd>Alt</kbd> with `\` | Indent the line or the selected lines by the braces |
| <kbd>Ctrl</kbd>+<kbd>/</kbd> | Make the lines `//` comments, or code again |
| <kbd>Shift</kbd>+<kbd>Alt</kbd>+<kbd>A</kbd> | Put `/* */` around the selection, or take it away |
| <kbd>Alt</kbd>+<kbd>Up</kbd> / <kbd>Alt</kbd>+<kbd>Down</kbd> | Move the lines up or down |
| <kbd>Shift</kbd>+<kbd>Alt</kbd>+<kbd>Up</kbd> / <kbd>Shift</kbd>+<kbd>Alt</kbd>+<kbd>Down</kbd> | Copy the lines above or below |
| <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>K</kbd> | Delete the lines |

### Selecting {#selecting-keys}

| Keys | What they do |
| --- | --- |
| <kbd>Ctrl</kbd>+<kbd>A</kbd> | Select all the code |
| <kbd>Alt</kbd>+<kbd>L</kbd> | Select the line; again to take in the next |
| <kbd>Ctrl</kbd>+<kbd>D</kbd> | Select the word at the cursor; with text selected, add the next place it appears |
| <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>L</kbd> | Select every place the selected text appears |
| <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>Up</kbd> / <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>Down</kbd> | Add a cursor on the line above or below |
| <kbd>Ctrl</kbd>+<kbd>I</kbd> | Select the word, number or operator at the cursor |
| <kbd>Esc</kbd> | Go back to one cursor; again, let go of the selection |
| <kbd>Ctrl</kbd>+<kbd>U</kbd> / <kbd>Alt</kbd>+<kbd>U</kbd> | Take back the last move of the cursor or selection, or do it again |

### Find {#find-keys}

| Keys | What they do |
| --- | --- |
| <kbd>Ctrl</kbd>+<kbd>F</kbd> | Open the find bar, or go to its **Find** field |
| <kbd>F3</kbd> / <kbd>Shift</kbd>+<kbd>F3</kbd> | The next or previous match |
| <kbd>Ctrl</kbd>+<kbd>G</kbd> / <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>G</kbd> | The next or previous match |
| <kbd>Enter</kbd> / <kbd>Shift</kbd>+<kbd>Enter</kbd> in **Find** | The next or previous match |
| <kbd>Enter</kbd> in **Replace** | Replace the match and go to the next |
| <kbd>Esc</kbd> in the bar | Close it |

### Completion list {#completion-keys}

| Keys | What they do |
| --- | --- |
| <kbd>Ctrl</kbd>+<kbd>Space</kbd> | Open the list where the cursor is |
| <kbd>Up</kbd> / <kbd>Down</kbd> | The word above or below in the list, while it is open |
| <kbd>Page Up</kbd> / <kbd>Page Down</kbd> | A page of the list up or down |
| <kbd>Enter</kbd> | Put the chosen word in |
| <kbd>Esc</kbd> | Close the list |

### Undo {#undo-keys}

| Keys | What they do |
| --- | --- |
| <kbd>Ctrl</kbd>+<kbd>Z</kbd> | Undo typing, in the panel's own history |
| <kbd>Ctrl</kbd>+<kbd>Y</kbd> | Redo |
| <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>Z</kbd> | Redo, on Linux |

### Focus {#focus-keys}

| Keys | What they do |
| --- | --- |
| <kbd>Esc</kbd>, then <kbd>Tab</kbd> or <kbd>Shift</kbd>+<kbd>Tab</kbd> within two seconds | Move the focus out of the code, to the next or previous control |
| <kbd>Ctrl</kbd>+<kbd>M</kbd> | Let <kbd>Tab</kbd> and <kbd>Shift</kbd>+<kbd>Tab</kbd> move the focus rather than indent, until pressed again |

### The editor's keys in the code {#app-keys}

While the focus is in the code, only <kbd>Ctrl</kbd>+<kbd>S</kbd> and <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>S</kbd> (save the project, with what was typed a moment ago), <kbd>F1</kbd> (help for what the pointer is over), <kbd>Shift</kbd>+<kbd>F1</kbd> (the user guide), <kbd>F10</kbd> (the menu bar, the focus taken out of the code) and <kbd>F11</kbd> (full screen) do what they do elsewhere — the save keys as you have bound them under **Settings → Shortcuts**. Every other key goes to the code: <kbd>Ctrl</kbd>+<kbd>D</kbd>, <kbd>Delete</kbd>, <kbd>Shift</kbd>+<kbd>Space</kbd> and the like do what the tables above say, or type, rather than duplicating or deleting nodes. Click outside the code, press <kbd>F10</kbd>, or press <kbd>Esc</kbd> then <kbd>Tab</kbd>, to have them back. The editor's own keys are in the [Keyboard and mouse reference](../keyboard-and-mouse.md).

## Keyboard and screen readers {#accessibility}

- The code is a text box named *Source of* and the node's name. <kbd>Tab</kbd> reaches it like any control; inside it, <kbd>Tab</kbd> indents, so leave with <kbd>Esc</kbd> then <kbd>Tab</kbd>, or turn <kbd>Tab</kbd> over to moving the focus with <kbd>Ctrl</kbd>+<kbd>M</kbd>.
- The status line and the problem list are a status region: a screen reader reads out the new status after each compile. Each problem is a button, reached with <kbd>Tab</kbd>; <kbd>Enter</kbd> takes the cursor to it.
- The completion list is a list box tied to the code, which screen readers follow as you move through it. The find bar says which match is current and on which line, and how many were replaced.
- Every part of the panel can be used without a mouse; only reading a message in a tooltip needs pointing, and the problem list says the same.
- The code's size follows **Text size**, and its colors the theme (see [Appearance](../settings/appearance.md#text)).

## What it does not have {#not-in-the-editor}

The editor does not fold blocks away, wrap long lines, rename a name everywhere it is used, reformat the code beyond its indentation, or say what a word means when you point at it. The [Quick reference](../shader-language/quick-reference.md) and [Functions](../shader-language/functions.md) say what every word of the language does; **Find** with **by word** and **match case** renames a name (see [Rename a name everywhere](../../how-to/work-in-the-code-panel.md#rename-a-name)).

## Troubleshooting {#troubleshooting}

| What happens | Why, and what to do |
| --- | --- |
| A change does nothing; the node shows the old result | Read the status line. If it counts errors, the node is still running the last version that compiled: fix the first problem listed. If it says **Compiled**, check the tab's title — a panel opened with **Window → Code** follows the Explorer's pick, and may be showing another node — and that the graph uses this node and not one of the same name in another package |
| The node draws nothing while its material is not shown | Materials nobody looks at are not drawn. Open the graph, or look at the material in the 3D View |
| The problem list points at the wrong lines | It is the last compile's, which waits for a pause in typing. Stop typing for a moment |
| The node has an error after the project is opened again | The code was saved with that error, and only the code is saved. Fix it: the node runs again as soon as it compiles |
| <kbd>Tab</kbd> will not leave the code | Press <kbd>Esc</kbd>, then <kbd>Tab</kbd> within two seconds; or <kbd>Ctrl</kbd>+<kbd>M</kbd>, after which <kbd>Tab</kbd> moves the focus until <kbd>Ctrl</kbd>+<kbd>M</kbd> again |
| Pasted code is indented wrongly | Select it and press <kbd>Ctrl</kbd>+<kbd>Alt</kbd> with `\`: the lines are indented by the braces |
| <kbd>Ctrl</kbd>+<kbd>Z</kbd> does not take back the last thing I did | In the code it takes back typing only; elsewhere it takes back what was done elsewhere, never typing. Click where the work was done first |
| The undo history is gone | It lasts while the panel shows the node: closed, or moved to another node, the panel starts afresh |
| The completion list does not offer my own names | It offers the language's words only |
| What I type goes in at several places | There are several cursors — <kbd>Ctrl</kbd>-click, <kbd>Ctrl</kbd>+<kbd>D</kbd> or **All** added them. Press <kbd>Esc</kbd> to go back to one |
| <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>G</kbd> types a character | Your layout's right <kbd>Alt</kbd> types characters; use the other <kbd>Alt</kbd>, or click the line |
| The panel says *Select a custom node, render effect, material shader…* | It follows the Explorer's pick, and no custom node is picked. Pick one, or open the node with **Edit source** |
| The panel says *The node this editor showed is no longer in the project.* | The node was deleted, or another project is open. Undo the deletion, or close the panel |
| A message says a pass *could not be built for the GPU* | A fault in the editor's compiler, not in your code (see [When the GPU refuses it](../../how-to/debug-a-custom-node.md#gpu-refuses)) |

For code that compiles but draws the wrong thing, see [Debugging a custom node](../../how-to/debug-a-custom-node.md).
