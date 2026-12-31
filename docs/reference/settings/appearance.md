---
title: Appearance
description: Every setting on the Appearance page — the theme, its style (fonts, text size, density, motion…), its colors, icons, fonts and stylesheet — and importing and exporting themes.
sidebar_position: 4
---

How the editor looks: its theme. A theme sets the colors, the style, the icons and the fonts, and can carry a stylesheet of its own. It changes looks only and never runs anything. Every open window follows the theme as you change it — except that the Settings window never takes a theme's stylesheet (see [Parts and stylesheet](#stylesheet)).

![The Settings window on its Appearance page: the Theme section with its buttons, and the Style section's rows](/img/guide/settings/appearance.png)

**Dark** and **Light** ship with the editor, as theme files like any other — they are in the asset library's Built-in section, under Themes, to look at or copy — and cannot be changed. Everything in them can still be edited: the first change copies the theme and carries on in the copy, so the original is always there to go back to. A copy stores only what you change, so everything you leave alone keeps following the palette it was built on — **Built on** chooses which. For a guided walk through making a theme, see [Theming the app](../../how-to/theme-the-app.md).

The page has no **Reset page…**: a theme has no default to go back to. Each row's reset arrow takes the theme's own value out again, so the row follows the palette or the editor's own style; choosing **Dark** or **Light** brings back the editor's own look whole. Drop a theme file anywhere on the page to add it.

## Theme {#theme}

Which theme is in use, and the theme as a file.

### Theme {#theme-in-use}

The theme every window of the editor is drawn in.

- **Choices:** **Dark**, **Light**, then each theme of your own by its name.
- **Default:** Dark.
- **Applies:** at once, in every window.

![The editor's Settings window drawn in the Light theme](/img/guide/settings/light-theme.png)

**When to change it:** **Light** in a bright room, or to see the editor as a light-themed document; a theme of your own for a look of your own, or for readability (see [Recommended settings](../../how-to/settings-for-your-machine.md#easier-to-read)).

### Name {#theme-name}

The theme's name, as the **Theme** list and its file show it, up to 60 characters. Shown for a theme of your own only.

### Built on {#built-on}

The palette the theme starts from: **Dark** or **Light**. Every color and style the theme does not set is that palette's. Shown for a theme of your own only. **Default:** the palette of the theme it was copied from.

### Theme buttons {#theme-buttons}

| Button | What it does |
| --- | --- |
| **Duplicate** | Copies the theme into a new theme of your own, named as it is with "copy" after, and chooses it. |
| **Delete** | Deletes the theme at once and goes back to Dark. Greyed out for Dark and Light, which are part of the application. Export a theme first if you may want it back. |
| **Export theme…** | Saves the theme as a `.sstmftheme` file, with its colors, style, icons, fonts and stylesheet in it, to move it to another computer or pass it on. |
| **Save to library** | Keeps the theme in your asset library instead, in a Themes folder of its own, where it can be opened again (see [The asset library](../../how-to/asset-library.md)). |
| **Import theme…** | Reads a theme pack, a `.sstmftheme` file, adds it to your themes and chooses it. Dropping one on the page does the same. |

A note under the buttons says how the last export or import went, and warns when the theme carries fonts copied from this computer, which may not be yours to share.

A `.sstmftheme` file is a zip you can also make by hand: `theme.json` (its name, base palette, colors, style and where its icons and fonts are), `theme.css`, an `icons` folder of SVGs and a `fonts` folder. Start from one exported by the editor. A theme made with another year's version opens with a note that its stylesheet may name parts that have changed since.

## Style {#style}

The editor's fonts, and how large, dense, round and lively it is. Each row's reset arrow puts back the editor's own value. On Dark or Light, a change copies the theme first, as a color does. The graph's nodes keep their own sizes, since the graph zooms.

| Setting | Default | Range |
| --- | --- | --- |
| [Font](#font) | The editor's font | Any font installed, or kept in the theme |
| [Code font](#code-font) | The editor's code font | As Font |
| [Text size](#text-size) | 1 | 0.8 to 1.5 |
| [Density](#density) | 1 | 0.8 to 1.5 |
| [Corner roundness](#corner-roundness) | 1 | 0 to 3 |
| [Border width](#border-width) | 1 px | 0 to 3 px |
| [Icon size](#icon-size) | 1 | 0.75 to 1.5 |
| [Wire width](#wire-width) | 1 | 0.5 to 3 |
| [Scrollbar width](#scrollbar-width) | 10 px | 4 to 16 px |
| [Motion](#motion) | On | On or Off |

### Font {#font}

The font of the editor's text.

- **Choices:** **The editor’s font**, then the theme's fonts (marked "in this theme"), then every font installed on this computer, each shown in its own letters; type to search the list. **Add a font file…** at the end takes a WOFF2, WOFF, TTF or OTF file instead, adds it to the theme and uses it at once.
- **Default:** the editor's own font.

A font chosen from the computer is copied into the theme — its regular and bold faces — so the theme looks the same on a computer without it, or after it is removed from this one, and goes with the theme when it is exported; the [Fonts](#fonts) section lists it. Fonts that come with a system or another application are often licensed for that computer alone, so a warning says so when one is copied, and again whenever the theme is exported or saved to the library. Check its license before you share the theme. Fonts kept as collections (TTC files) are not listed. In a browser, the list asks once for permission to see the installed fonts.

**When to change it:** a font you read more easily, or one your studio uses everywhere.

### Code font {#code-font}

The font of code — the Code panel, the Console, the stylesheet — and of numbers set in columns. Chosen as **Font** is. **Default:** the editor's own code font.

### Text size {#text-size}

Every text of the editor scaled by this; the graph keeps its own, as it zooms.

- **Range:** 0.8 to 1.5, in steps of 0.05. **Default:** 1.

**When to change it:** raise it on a high-resolution display or for easier reading; the Explorer's rows grow with it so text still fits. Lower it to fit more on a small screen.

### Density {#density}

The height of rows, fields, buttons and tabs.

- **Range:** 0.8 to 1.5, in steps of 0.05. **Default:** 1.

**When to change it:** under 1 packs more rows into Properties and the Explorer on a small screen; over 1 gives larger targets for the pointer, or for a pen or touch screen.

### Corner roundness {#corner-roundness}

How round the corners of panels, fields, buttons and nodes are.

- **Range:** 0 (square) to 3, in steps of 0.25. **Default:** 1, the editor's own.

### Border width {#border-width}

The lines between panels, rows and fields.

- **Range:** 0 to 3 pixels, in steps of 0.5. **Default:** 1 px.

**When to change it:** thicker lines separate panels more clearly for low vision or on a display with poor contrast; 0 gives a flatter look.

### Icon size {#icon-size}

Every icon scaled by this.

- **Range:** 0.75 to 1.5, in steps of 0.05. **Default:** 1.

### Wire width {#wire-width}

The graph's wires, thicker or thinner than the editor's own.

- **Range:** 0.5 to 3, in steps of 0.1. **Default:** 1.

**When to change it:** thicker wires are easier to follow across a large graph, and to see on a projector.

### Scrollbar width {#scrollbar-width}

How wide scrollbars are.

- **Range:** 4 to 16 pixels, in steps of 1. **Default:** 10 px.

**When to change it:** wider for easier grabbing with a pen or a touchpad.

### Motion {#motion}

Whether menus, panels and highlights fade and slide.

- **Choices:** **On** (they fade and slide) or **Off** (they change at once). **Default:** On.

**When to change it:** **Off** if movement on screen is uncomfortable for you, or on a slow remote connection.

## Surfaces {#surfaces}

The colors follow, grouped by where they are used, each in a section of its own. Each color's default is the color of the palette the theme is built on; its reset arrow shows while the theme sets a color of its own, and puts the palette's back. Click a color to change it. The variable is the color's name in the stylesheet (see [Parts and stylesheet](#stylesheet)).

| Color | Where it is used | Variable |
| --- | --- | --- |
| Application background | The window behind the panels. | `--bg-app` |
| Panel | The background of panels. | `--bg-panel` |
| Panel, alternate | A second panel shade, for areas set apart from the panel around them. | `--bg-panel-alt` |
| Header bar | The bars at the top of panels and dialogs. | `--bg-header` |
| Field | Text and number fields, and choice buttons. | `--bg-input` |
| Hovered | What the pointer is over in lists, menus and rows. | `--bg-hover` |
| Selected | What is selected in lists and trees, and the active tab. | `--bg-active` |
| Border | The lines between panels and around controls. | `--border` |
| Border, soft | Fainter lines, between rows and inside panels. | `--border-soft` |
| Graph canvas | The background of the graph. | `--graph-bg` |
| Graph grid | The graph's grid. | `--graph-grid` |
| Node outline | The outline of the graph's nodes. | `--node-outline` |
| 3D view backdrop | Behind the 3D View and Node View pictures, and behind previews. | `--preview-bg` |

## Text {#text}

| Color | Where it is used | Variable |
| --- | --- | --- |
| Text | Ordinary text and icons. | `--text` |
| Text, secondary | Notes, hints and other text set back. | `--text-dim` |
| Text, emphasised | Headings and text that stands out. | `--text-bright` |

## Signals {#signals}

| Color | Where it is used | Variable |
| --- | --- | --- |
| Accent | The editor's highlight: focus, what is chosen, the main button of a dialog, the icons the theme replaces in the Icons grid. | `--accent` |
| Success | What says something worked. | `--ok` |
| Warning | Warnings. | `--warning` |
| Error | Errors. | `--danger` |

## 3D View gizmos {#3d-view-gizmos}

The **3D View gizmos** colors are what the 3D View draws over its picture: the X, Y and Z of the move, turn and scale handles and of the axes in the corner, what is picked and its outline, the handle under the pointer, the lights, the cameras, the selection's wireframe, the light probe volumes — Detail and No Probes — and the reflection probes. The Light theme keeps the Dark one's, as they are drawn over the picture rather than the panels.

| Color | Where it is used | Variable |
| --- | --- | --- |
| X axis | The X handles and axis. | `--gizmo-x` |
| Y axis | The Y handles and axis. | `--gizmo-y` |
| Z axis | The Z handles and axis. | `--gizmo-z` |
| Picked | What is picked, and its outline. | `--gizmo-picked` |
| Handle under the pointer | The handle the pointer is over. | `--gizmo-hot` |
| Lights | The lights' shapes. | `--gizmo-light` |
| Cameras | The cameras' shapes. | `--gizmo-camera` |
| Selection wireframe | The wireframe over what is picked. | `--gizmo-wireframe` |
| Probe volumes, Detail | Light probe volumes set to Detail. | `--gizmo-probe-detail` |
| Probe volumes, No Probes | Light probe volumes set to No Probes. | `--gizmo-probe-exclude` |
| Reflection probes | The reflection probes' shapes. | `--gizmo-reflection` |
| Grid | The world grid. | `--gizmo-grid` |

## Ports and wires {#ports-and-wires}

Each data type's color, on its ports and on the wires that carry it (see [Ports and values](../../concepts/ports-and-values.md)). The Light theme has a darker one of each, so a wire reads on its pale canvas.

| Color | Where it is used | Variable |
| --- | --- | --- |
| Grayscale | Single-channel ports and wires. | `--port-grayscale` |
| RG | Two-channel ports and wires. | `--port-rg` |
| RGB | Color ports and wires. | `--port-rgb` |
| RGBA | Color-with-alpha ports and wires. | `--port-rgba` |
| 2D SDF | Signed distance field ports and wires. | `--port-sdf2d` |
| Integer | Whole-number ports and wires. | `--port-int` |
| Boolean | True-or-false ports and wires. | `--port-boolean` |
| Color | Ports and wires carrying one color, and the color settings that take it. | `--port-color` |
| Text | Ports and wires carrying a string to a setting. | `--port-text` |
| Font | Ports and wires carrying a typeface to a setting. | `--port-font` |
| SVG | Ports and wires carrying a drawing to a setting. | `--port-svg` |
| Gradient | Ports and wires carrying a ramp of colors to a setting. | `--port-gradient` |
| Model | Ports and wires carrying one of the project's models. | `--port-model` |
| Button | Ports and wires that press a button. | `--port-button` |
| Spline | Spline ports and wires. | `--port-spline` |
| Matrix | Ports and wires carrying a matrix. | `--port-matrix` |
| Structure | Ports and wires carrying several images as named fields. | `--port-structure` |
| Material | Ports and wires carrying a whole material. | `--port-material` |
| Subgraph | Ports and wires carrying a whole subgraph. | `--port-subgraph` |
| Buffer | Ports and wires carrying numbers a render effect keeps from frame to frame. | `--port-buffer` |
| Write | Ports and wires carrying something done to a buffer. | `--port-write` |

## Node categories {#node-categories}

Each node category's color, as the node menu lists them: on its nodes in the graph and in the mini map. The Code panel borrows some of them for its code (Gradients, Patterns, Math, Custom and Adjustments), and the Explorer those of Material, Subgraphs and Channels for its icons. Text on a category's color is drawn dark or light, whichever reads better.

| Color | Variable |
| --- | --- |
| Frame | `--cat-frame`: what a visual render effect reads of the frame, and its output |
| Passes | `--cat-passes`: the passes of a visual render effect |
| 2D Noise | `--cat-2d-noise` |
| Patterns | `--cat-patterns` |
| 2D Splines | `--cat-2d-splines` |
| Gradients | `--cat-gradients` |
| Values | `--cat-values` |
| Adjustments | `--cat-adjustments` |
| Effects | `--cat-effects` |
| Transform | `--cat-transform` |
| Composite | `--cat-composite` |
| Masks | `--cat-masks` |
| 2D SDF | `--cat-2d-sdf` |
| Surface | `--cat-surface` |
| Channels | `--cat-channels` |
| Math | `--cat-math` |
| Conditional | `--cat-conditional` |
| Routing | `--cat-routing` |
| Inputs | `--cat-inputs`: the Input node, which reads one of the graph's own inputs |
| Subgraphs | `--cat-subgraphs` |
| Custom | `--cat-custom` |
| Material | `--cat-material` |


## Icons {#icons}

Every icon of the editor in a grid, to replace any of them with a drawing of your own. The section's first line says how many icons there are and how many the theme replaces; rest the pointer on an icon in the grid to see its name.

![The Icons section: Find and Only replaced, the grid of icons with one picked, and the picked icon's buttons](/img/guide/settings/appearance-icons.png)

To replace one, drop an SVG file on it, or pick it and press **Replace…**. A replaced icon stands in everywhere the editor uses that drawing, turned and mirrored as the original is: redo is undo mirrored, so drawing one draws both. Like the editor's own icons, it is tinted by the color of where it stands — draw it in white and greys, and the greys become darker shades of that color — unless **Keep its colors** is on. To replace many at once, press **Save the editor's icons…**, draw over the files, then **Replace several…** or drop them on the grid: each file replaces the icon it is named as. An SVG keeps only what draws (shapes, fills, gradients, masks and filters); scripts, links to anything outside the drawing and embedded images are dropped.

| Setting | What it does | Default |
| --- | --- | --- |
| Find | Shows only the icons whose names hold what you type. | Empty |
| Only replaced | Shows only the icons the theme draws its own way, marked in the accent color. | Off |
| Icon | The icon picked in the grid, and its name. Shown once an icon is picked. | — |
| **Replace…** | Draws the picked icon from an SVG file. Shown once an icon is picked. | — |
| **Use the editor’s** | Puts the editor's drawing of the picked icon back. Greyed out unless the theme replaces it. | — |
| **Save original…** | Saves the editor's drawing of the picked icon as an SVG file, to draw over. | — |
| Keep its colors | **Off**: the icon is tinted by the color of where it stands, as the editor's are. **On**: it is drawn as its file colors it. Shown when the picked icon is replaced. | Off |
| **Replace several…** | Picks several SVG files at once; each replaces the icon it is named as. Files named as no icon, or that are not drawings, are listed as not used. | — |
| **Save the editor’s icons…** | Saves every icon's original drawing, as SVG files in one zip (`sst-material-forge-icons.zip`), named as the icons are. | — |
| **Use the editor’s for all** | Puts back every icon the theme replaces. Greyed out while it replaces none. | — |

## Fonts {#fonts}

Font files kept with the theme — WOFF2, WOFF, TTF or OTF, up to 8 MB each and 16 per theme — so it looks the same on a computer without them installed. Choose one in **Style › Font**, where the theme's fonts come first, or name its family in the stylesheet. A font chosen in **Font** from the computer is listed here too.

**Add fonts…** names each one from its file — Inter-SemiBoldItalic.ttf becomes Inter, weight 600, italic — and its rows can be changed. Each font the theme keeps has these rows:

| Setting | What it does | Default |
| --- | --- | --- |
| Family | The name the theme's **Font** and stylesheet use for it. Press <kbd>Enter</kbd> or leave the field to rename it; an empty name is not taken. | Named from its file |
| Weight | How bold the file is, from 100 to 900 in steps of 100, so it is used for text of that weight. | From its file |
| Style | **Upright** or **Italic**. | From its file |
| From | Shown for a font copied from the fonts installed on a computer: a reminder to check its license before you share the theme. | — |
| **Remove** *family* | Takes the font out of the theme. | — |
| **Add fonts…** | Adds font files to the theme. Greyed out once the theme keeps 16. | — |

## Parts and stylesheet {#stylesheet}

Changes any one part of the editor, for what the colors and style do not reach: choose the part, set its look, and every editor window follows at once.

![Parts and stylesheet with the Status bar chosen: its Background, Text and icons, Border, Text size, Corners, Opacity and Hidden rows, and the stylesheet below](/img/guide/settings/appearance-stylesheet.png)

| Setting | What it does | Default |
| --- | --- | --- |
| Part | The part of the editor whose look the rows below set, chosen from the list by name (see [The parts](#parts)). | None chosen |
| **Pick in the editor** | Then click a part in any editor window to choose it. While it waits the button says so, and **Stop** (or <kbd>Escape</kbd>) gives up. Clicking something with no name the theme can use says so: pick the part around it. | — |
| Inside | The parts around the one picked, from the inside out: click one to set its look instead. Shown after a pick inside other parts. | — |
| Background | The part's background color. Shown once a part is chosen. | Not set |
| Text and icons | The color of the part's text and icons. Shown once a part is chosen. | Not set |
| Border | The part's border color. Shown once a part is chosen. | Not set |
| Text size | The part's text size, from 8 to 24 pixels. Shown once a part is chosen. | Not set |
| Corners | How round the part's corners are, from 0 to 16 pixels. Shown once a part is chosen. | Not set |
| Opacity | How opaque the part is, from 0 to 1. Shown once a part is chosen. | Not set |
| Hidden | The part is not shown at all. Shown once a part is chosen. | Off |
| Stylesheet | The theme's own CSS, applied after the editor's in every editor window as you type. | Empty |

A row that is not set shows a value like the editor's own; setting it writes a rule into the **Stylesheet**, and its reset arrow takes the rule out again. Anything else can be written in the stylesheet too. The theme's colors and style can be used as variables: var(--accent), var(--bg-panel), var(--text), var(--radius), var(--font-ui), var(--density), and every color by its variable above (var(--port-rgb), var(--cat-patterns)). The theme's fonts are named by their family. A stylesheet cannot load anything from outside the theme.

### The parts {#parts}

**Part** lists these, by name; rest the pointer on one to see its name in CSS. A part picked in the editor that is none of them is listed by its name in CSS. The names are kept from one version to the next within a year, so rules written against them keep working.

| Part | Name in CSS |
| --- | --- |
| Menu bar | `.menubar` |
| Status bar | `.statusbar` |
| Panel area | `.dock` (where the panels are laid out) |
| Panel tab | `.dock-tab` |
| Panel tab title | `.dock-tab__title` |
| Panel header buttons | `.dock-actions__row` |
| Dialog heading | `.modal__header` |
| Explorer row | `.tree__row` |
| Explorer heading | `.explorer-section__toggle` |
| Properties section | `.properties__group` |
| Properties section heading | `.properties__group-toggle` |
| Properties row | `.properties__row` |
| Properties label | `.properties__label` |
| Graph | `.graph-canvas` |
| Node | `.gnode` |
| Node header | `.gnode__header` |
| Node title | `.gnode__title` |
| Wire | `.wire` |
| 3D View | `.view3d__viewport` |
| Icon button | `.icon-button` |
| Text button | `.text-button` |
| Field | `.field-control` |
| Choice button | `.search-select` |
| Icon | `svg[data-icon]` |
| Icon the theme replaces | `svg[data-theme-icon]` |

### If a theme hides what you need {#safe-start}

The Settings window takes the theme's fonts but never its stylesheet, so a rule that hides part of the editor can always be undone there; <kbd>Ctrl</kbd>+<kbd>,</kbd> opens it even when the menu cannot be seen.

To start with the editor's own look for one session whatever theme is chosen, hold <kbd>Shift</kbd> while the editor starts, or start the desktop editor with `--safe-mode` (in a browser, add `?safe-theme` to the address). After a start that never got past the start screen with a theme of your own in use — as when a theme hid what was needed to go on — the next start is a safe one by itself. The start screen then says why, and **Use** with your theme's name shows the theme again. The theme is kept either way.
