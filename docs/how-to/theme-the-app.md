---
title: Theme the app
description: Choosing and making a theme — style, colors, icons, fonts and a stylesheet — sharing it as a theme pack, and starting safely when a theme goes wrong.
sidebar_position: 12
---

A **theme** is how the editor looks: its colors, its style, its icons and fonts, and a stylesheet of its own. It changes looks only and never runs anything. Themes are set on the **Appearance** page of the Settings window — **Edit → Settings…** (<kbd>Ctrl</kbd>+<kbd>,</kbd>) — where every setting is listed in full (see [Appearance](../reference/settings/appearance.md)). This page goes through the tasks.

## Choose a theme {#choose-a-theme}

Pick one in **Theme** at the top of the Appearance page. Every open window follows at once, panels moved into windows of their own and the start screen too.

**Dark** and **Light** ship with the editor. They are theme files like any other, kept in the asset library's **Built-in** section under **Themes**: double-click one there, or right-click it and choose **Use theme**, to use it from the library. A theme of yours kept in the library is used the same way, and is added to your themes on the Appearance page the first time (see [The asset library](./asset-library.md)).

## Make a theme of your own {#make-a-theme}

You never need to start from nothing. Change anything in Dark or Light and the theme is copied first, so the original stays as it was; **Duplicate** copies any theme on purpose. Give the copy a **Name**, and choose what it is **Built on** — Dark or Light. A copy stores only what you change: everything you leave alone keeps following the theme it is built on. **Delete** removes a theme of yours; the two that ship cannot be deleted.

Each row has a reset arrow that takes your change out again. Then work down the page:

| Section | What it changes |
| --- | --- |
| **Style** | The editor's **Font** and **Code font**, **Text size**, **Density** (the height of rows, fields, buttons and tabs), **Corner roundness**, **Border width**, **Icon size**, **Wire width**, **Scrollbar width** and **Motion**. The graph's nodes keep their own sizes, since the graph zooms |
| **Surfaces**, **Text**, **Signals** | The colors of the panels, fields, graph canvas and 3D View backdrop; of the text; and the accent, success, warning and error colors |
| **3D View gizmos** | The colors drawn over the 3D View's picture: handles, axes, what is picked, lights, cameras and probes |
| **Ports and wires**, **Node categories** | The color of each kind of port and wire, and of each category of the node menu |
| **Icons** | Any icon of the editor, drawn your own way |
| **Fonts** | Font files kept with the theme |
| **Parts and stylesheet** | Any one part of the editor, and rules of your own |

## Replace icons {#replace-icons}

**Icons** shows every icon of the editor in a grid; **Find** narrows it, and **Only replaced** shows the ones your theme draws its own way. Drop an SVG file on an icon to replace it, or pick the icon and press **Replace…**. **Use the editor's** puts the original back.

To draw a whole set, press **Save the editor's icons…** to get every original as an SVG named as its icon, draw over them, and use **Replace several…** — or drop the files on the grid — to replace each icon by its file's name. Draw in white and greys: the editor tints an icon by the color of where it stands, as it does its own. Turn on **Keep its colors** for an icon drawn in colors of its own.

## Fonts and their licenses {#fonts}

**Style › Font** and **Code font** list the editor's own fonts, the theme's, and every font installed on this computer. A font chosen from the computer is copied into the theme, its regular and bold faces, so the theme looks the same on a computer without it. **Add a font file…**, or **Add fonts…** in the **Fonts** section, takes a WOFF2, WOFF, TTF or OTF file instead.

**Check the license before you share.** Fonts that come with a system or another application are often licensed for that computer alone. The editor warns you when one is copied into a theme, and again whenever the theme is exported or saved to the library, and the **Fonts** section marks each one *Installed fonts: check its license before you share the theme*.

## Style one part of the editor {#style-one-part}

For what the colors and style do not reach, open **Parts and stylesheet**. Choose a part in **Part** — the status bar, a panel tab, an Explorer row, a node's header, a field — or press **Pick in the editor** and click the part in any editor window (<kbd>Esc</kbd> stops). **Inside** then offers the parts around the one you clicked, in case you meant one of those. Set its **Background**, **Text and icons**, **Border**, **Text size**, **Corners** and **Opacity**, or tick **Hidden**.

Those changes are written as rules in the **Stylesheet** below, where you can write anything else too; it applies in every editor window as you type. The theme's colors and style can be used in it as variables, such as `var(--accent)`, and the parts it can name are listed under [Appearance](../reference/settings/appearance.md). A stylesheet cannot load anything from outside the theme.

The Settings window takes the theme's fonts but never its stylesheet, so a rule that hides part of the editor can always be undone there.

## Share a theme {#share-a-theme}

| To | Do this |
| --- | --- |
| Save it as a file | **Export theme…** writes a **theme pack**, a `.sstmftheme` file with the theme's colors, style, icons, fonts and stylesheet in it |
| Keep it in your asset library | **Save to library** files it under **Themes**, to use from the library on any project |
| Bring one in | **Import theme…**, drop the file on the Appearance page, or open it from the asset library |

A theme pack made by another year's version of the editor opens with a note that its stylesheet may name parts that have changed since. A theme file of colors alone, from an earlier version, imports too. Your themes also travel in a settings file of everything (see [Backup](../reference/settings/backup.md)), and a new year of the editor takes them from the year before the first time it starts.

## When a theme hides what you need {#safe-start}

A theme with a stylesheet can hide or cover what you need to click. Three ways bring the editor's own look back for one session, keeping your theme as it is:

- **Hold <kbd>Shift</kbd> while the editor starts.**
- **Start the desktop editor with `--safe-mode`** (in a browser, add `?safe-theme` to the address).
- **Do nothing.** If a start with a theme of your own did not reach the editor — as when a theme hid what was needed to go on — the next start is a safe one by itself.

The start screen then shows **Safe start**, says why, and offers **Use** with your theme's name to show your theme again. Meanwhile <kbd>Ctrl</kbd>+<kbd>,</kbd> opens Settings even when the menu cannot be seen, so you can change the theme or its stylesheet there.
