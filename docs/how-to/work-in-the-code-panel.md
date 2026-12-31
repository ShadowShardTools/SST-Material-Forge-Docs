---
title: Working on a custom node's code
description: The jobs that come up while you write a custom node in the Code panel — watching what it draws as you type, going to a problem, renaming a name everywhere, keeping versions, sharing a node, and working from the keyboard.
sidebar_position: 14
---

The [Code panel](../reference/panels/code.md) compiles a custom node's code a moment after you stop typing, and every graph using the node shows the result. This page is the jobs that come up while you write one. For the language itself, see [Writing your own nodes](../reference/shader-language.md); for code that goes wrong, [Debugging a custom node](debug-a-custom-node.md).

## Watch what it draws as you type {#watch-as-you-type}

1. Put the node in a graph: from the node menu's **Custom** category, or by dragging it from **Custom Nodes** in the Explorer onto the graph.
2. Select it in the graph. The Node View shows what it draws, and Properties its settings.
3. Right-click the Node View's tab and choose **Pin to this node**, so it stays on the node while you click elsewhere (see [Pinning](../get-started/the-interface.md#pinning)).
4. Open the code with **Edit source** on the node in the Explorer. The Code panel opens beside the graph.

Now each pause in your typing redraws the Node View, and the 3D View too if the material is on a model there. While the code does not compile, both keep showing the last version that did, and the Code panel's status line says why.

With two screens, right-click the Code panel's tab and choose **Move to new window**, and put that window on the second: the graph and the views keep the first whole (see [Separate windows](../get-started/the-interface.md#separate-windows)).

## Go to a problem {#go-to-a-problem}

- **From the Code panel**: click the problem in the list under the code. The editor selects what the message is about and takes the focus, so you can type the fix at once. Fix the first problem first: the others often come of it.
- **From the Console**: a custom node's message there says its line and column — `Soft Stripes, line 12:5: …` — and its link opens the node's code. Press <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>G</kbd> in the code, type the line, `12`, and press <kbd>Enter</kbd>; or type `12:5` to land on column 5, as the field counts columns from 1 as the message does.
- **From a node in a graph** whose code has never compiled: the node shows the first error, with its line. Open the code with **Edit source** and go to the line the same way.

## Find out what a name is {#what-a-name-is}

Point at it. A name of yours shows how it is declared, with the comment beside it; a function or a value of the language shows what this guide says of it, with **Read more** to the page. With the cursor in a name of yours, <kbd>F12</kbd> goes to where it is declared — into shared code too, which opens in a panel of its own — and <kbd>Ctrl</kbd>+<kbd>U</kbd> goes back, within the same source. See [What a word means](../reference/panels/code.md#what-a-word-means).

## Rename a name everywhere {#rename-a-name}

The editor has no rename of its own: find and replace does it.

1. Double-click the name in the code to select it, and press <kbd>Ctrl</kbd>+<kbd>F</kbd>. The find bar opens with the name in **Find**, and every place it appears is marked.
2. Tick **Match case** and **By word**, so `Width` finds neither `width` nor `WidthScale`.
3. Type the new name in **Replace** and click **Replace all**. It is one step of undo: <kbd>Ctrl</kbd>+<kbd>Z</kbd> in the code puts every one back.

For a name used a few times close together, several cursors are quicker: double-click it, press <kbd>Ctrl</kbd>+<kbd>D</kbd> for each next place it appears (or <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>L</kbd> for all of them), and type the new name — it goes in at every cursor. <kbd>Esc</kbd> goes back to one cursor.

A setting's name, shown in Properties, is the text in its attribute (`[Param("Width", 0, 1)]`): renaming the variable after it leaves that as it was. What becomes of a setting's value when its code changes is in [How a node runs](../reference/shader-language/how-a-node-runs.md).

## Keep a version to come back to {#keep-a-version}

The Code panel's undo is its own, and lasts only while the panel shows the node. To keep a version for longer:

- **Export as .sstmfmcn**, the panel's second button, writes the code as a file. **Import files…** on **Custom Nodes** in the Explorer brings it back, as a node beside the one you are changing.
- **Save to Asset Library** keeps it in your library under the node's name; once one of that name is there, the button is **Update in Asset Library** and replaces it. To keep the old one too, rename the node in the Explorer before you save.
- Saving the project keeps the code as it is. A project saved while the code has errors opens with the node unable to run until they are fixed: the last version that compiled is not saved with it.

## Share a node, or use it in another project {#share-a-node}

- **Save to Asset Library** puts the node in your library: every project then offers it under **Custom** in the node menu (a search there says **Custom › My Library**). Picking it there copies it into the project, so the project carries its own copy and opens the same elsewhere. Change that copy in the Code panel and click **Update in Asset Library** to update the library's.
- **Export as .sstmfmcn** writes a file to send to someone; they bring it in with **Import files…** on **Custom Nodes**, or by dropping the file on the Explorer.

How the library is laid out is in [Using the asset library](asset-library.md).

## Work from the keyboard {#from-the-keyboard}

- <kbd>Tab</kbd> reaches the code like any control. Inside it, <kbd>Tab</kbd> indents, so leave with <kbd>Esc</kbd> then <kbd>Tab</kbd> within two seconds — or press <kbd>Ctrl</kbd>+<kbd>M</kbd> once, after which <kbd>Tab</kbd> and <kbd>Shift</kbd>+<kbd>Tab</kbd> move the focus until you press it again.
- After a compile, <kbd>Tab</kbd> out of the code reaches the problem list: <kbd>Enter</kbd> on a problem takes the cursor to it.
- <kbd>Ctrl</kbd>+<kbd>S</kbd> saves the project from inside the code, with what you typed a moment ago. The editor's other keys — <kbd>Shift</kbd>+<kbd>Space</kbd> to maximize the panel, say — do nothing while the focus is in the code, which takes them as its own. Press <kbd>F10</kbd> to go to the menu bar, which takes the focus out of the code, then use the key or the menu.

Every key the code takes is listed in [the Code panel's keys](../reference/panels/code.md#keys).
