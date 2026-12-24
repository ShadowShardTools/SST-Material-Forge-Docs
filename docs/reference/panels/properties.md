---
title: Properties
description: The Properties panel — what it follows, its head, sections and rows, typing and dragging numbers, resets, indented rows, undo, help, pinning and several panels.
sidebar_position: 3
---

Properties shows the settings of what you picked last, and is where you change them: a node, a material, a scene's camera, light, model or probe, a render profile, an imported file. It shows one thing at a time and every kind of thing is laid out the same way, so what this page says about the panel holds for all of them. What each kind of thing shows, section by section and row by row, is in the [Properties reference](../properties/index.md).

![Properties showing a node: its name and category at the head, then the Node, Sampling and settings sections, each row a name and its control](/img/guide/properties/node.png)

## What it follows {#what-it-follows}

Properties shows the thing picked last, wherever it was picked:

- **In the graph** — a node clicked, or a row of the graph's Inputs list. A click in the graph shows that node again, even after a light or a model was picked elsewhere in the meantime.
- **In the Explorer** — a material, a subgraph, a profile, an imported file, a render profile, or anything of a scene: its camera, a camera's focus or orbit point, an environment, a model or one of its meshes, a light or a light group, the light probes or a probe volume, the reflection probes or one probe.
- **In the 3D View** — a model, a light or a camera clicked there (a mesh by a double-click), as a click in the Explorer picks it.

With nothing picked, Properties shows the material or subgraph open in the graph. With several rows picked in the Explorer, it shows the row clicked last: Properties edits one thing at a time, and a change applies to that one alone. A [pinned](#pinning) Properties shows only its node, whatever is picked elsewhere. Which page of the reference goes with what you picked is listed in [What is shown](../properties/index.md#what-is-shown).

## The panel {#the-panel}

Every editor has the same three parts: a head, sections under it, and rows in each section.

### The head {#the-head}

The first line names what is shown, then its kind behind a divider — a node's category and subcategory with the category's icon and color, or **Light**, **Camera**, **Model**, **Imported model** and so on — and ends in a **?**. The **?** shows help about what is shown, in a popup beside it: for a node, what it does, its ports and each of its settings; for anything else, its page of the [Properties reference](../properties/index.md). The popup's **Open in user guide** opens the same place in the user guide, in a window of its own. An imported model's head also has **Open**, which opens its file in the app your system opens it with.

### Sections {#sections}

Below the head, the settings are grouped in sections, each under a heading.

- **Folding.** Click a heading to fold the section shut, and again to open it. A folded section is remembered by its kind, not by the thing it belongs to: fold **Shadows** on one light and it is folded on every light, fold **Sampling** on one node and it is folded on every node, until you open it again. Folding belongs to the editor, not to the project: it is no step of undo, and stays as it is when you open another project. A few sections that few people need — most of a Model Bake node's — start folded and stay open once opened.
- **Help.** Each heading ends in its own **?**, which shows the part of the reference about that section — every row of it — and, for a node's group of settings, what each setting of the group does. <kbd>F1</kbd> with the pointer over a section does the same.
- **Hover.** Some headings say more on hover: a camera's whether a 3D View looks through it, an environment's which cameras it lights.

![The Shadows section of a light with its ? pressed: a popup beside it lists every row of the section, with what each does and its default](/img/guide/properties/section-help.png)

### Rows {#rows}

Each row is one setting: its name on the left, its control on the right, and the reset arrow beside the name while the setting is changed (see [Resetting a setting](#resets)). A click on a switch's name flips the switch. A few rows only show a value — a count, a size, where a file came from — and cannot be changed. A row whose setting a wire sets instead — a node setting with a map wired in — shows *Set by the wired map* in place of its control. Some controls are disabled where they cannot apply now, and say why on hover: a light's **Unit** where its type has one unit only.

## Controls {#controls}

| Control | How it is used |
| --- | --- |
| Number field | Type a number. Small up and down arrows show inside the field while it is pointed at or has the keyboard; <kbd>Up</kbd> and <kbd>Down</kbd> step it too. See [Typing and dragging numbers](#numbers). |
| Slider | A track with a number field beside it: press anywhere on the track to jump there and drag along it, or type an exact value in the field. See [Typing and dragging numbers](#numbers). |
| X, Y and Z | Three number fields in a row, for a position, a turn or a size; each axis is typed apart. |
| Switch | A checkbox: click it or its name. |
| Choice list | Click for the list and pick a choice, or give it the keyboard and use the arrow keys. A choice that cannot be taken now is greyed in the list. |
| Color | Click the swatch for the color picker; type a hex color (such as `#FF8800`) in the field beside it; or press the pipette, where there is one, to take a color from anywhere on screen — a node's thumbnail, the Node View, another window. |
| Field for a project's thing | A rounded field naming a material, a model, a texture, a profile, an environment or a model of the scene. Drag one from the Explorer onto it, or press its round button for a window of everything it can take, to pick from with a click — the window has a search. What does not fit is refused when dropped, with a notice saying why. |
| Layer list | A button naming the light layers ticked — *Everything*, *Nothing*, or the layers' names. Click it for a menu: **Nothing**, **Everything**, then each layer to tick or clear. |
| Name | A name typed in place: it is kept when you press <kbd>Enter</kbd> or leave the field, as one step of undo. <kbd>Esc</kbd>, or leaving it empty, gives back the name it had. |
| Dial | A light's anchor and an orbit camera's angle: see [Dials](#dials). |
| Button | Does what it says once: **Bake now**, **Render image…**, **Apply**. A button that cannot act now is greyed, and says why on hover. |
| Curve, gradient | Shown the panel's width, under their name: their points are edited in place, as the [node reference](https://shadowshardtools.github.io/SST-Material-Forge-Docs/nodes/) shows for the nodes that have them. |

## Typing and dragging numbers {#numbers}

**Typing.** A number field takes a number — digits, a minus sign, a decimal point, and an exponent where you want one (`1e3` is 1000) — or a sum it works out: `+`, `-`, `*`, `/`, `%` and `^` for a power, brackets, `pi`, `tau` and `e`, and `sqrt`, `abs`, `floor`, `ceil`, `round`, `sin`, `cos`, `tan`, `asin`, `acos`, `atan`, `log`, `log2`, `log10`, `exp`, `deg` and `rad` of one number, `min`, `max` and `pow` of two (`max(1, 5)`). So `pi/2`, `1024*3` and `sqrt(2)/2` all work; units do not (`25 cm`). What you type applies as soon as it is a number, so the 3D View follows as you type; while it is not one yet — empty, a lone minus sign, a bracket still open — nothing is changed. <kbd>Enter</kbd> or leaving the field shows the value it came to. The field keeps exactly what you typed: `0.01` stays `0.01`, never snapped to the step a drag takes. A setting with a range keeps a typed value inside it (type 5 into a 0 to 1 setting and it is 1); a setting with no range — a component of a vector, a material input, a count — takes any number; a whole-number setting rounds what you type. Values are shown to four decimal places, a position to three.

**Stepping.** In a number field, <kbd>Up</kbd> and <kbd>Down</kbd>, or the small arrows inside it, step the value by the setting's step — 1 where any value goes — kept inside its range.

**Sliders.** Press anywhere on a slider's track and the value jumps there; drag along it and it follows the pointer. A drag lands on the setting's step (a hundredth, a degree…). With the track given the keyboard — click it, or <kbd>Tab</kbd> to it:

| Key | What it does |
| --- | --- |
| <kbd>Right</kbd> or <kbd>Up</kbd> | One step up. |
| <kbd>Left</kbd> or <kbd>Down</kbd> | One step down. |
| <kbd>Page Up</kbd> / <kbd>Page Down</kbd> | Ten steps up or down. |
| <kbd>Home</kbd> / <kbd>End</kbd> | The least or the greatest value of the range. |

Some sliders spread their range by ratio rather than evenly — a light's **Intensity**, distances and ranges that run from a hundredth to hundreds — so the small values get as much of the track as the large: there a key moves a hundredth of the track. A slider whose setting goes past its track has a button or field for the rest: a light's Intensity is typed past the slider's ends with the button beside it.

### Dials {#dials}

A light's anchor and an orbit camera's angle are set on dials. Drag a dial round to turn it; hold <kbd>Shift</kbd> to snap to 15°. Give it the keyboard and <kbd>Left</kbd> / <kbd>Right</kbd> (or <kbd>Down</kbd> / <kbd>Up</kbd>) turn it a degree a press, 15° with <kbd>Shift</kbd> or with <kbd>Page Up</kbd> and <kbd>Page Down</kbd>, and <kbd>Home</kbd> and <kbd>End</kbd> take a dial with ends to them. The number under a dial is typed for an exact value. A dial dragged is one step of undo.

### Grading wheels {#grading-wheels}

A render profile's **Lift**, **Gamma** and **Gain** are wheels: drag the point from the middle toward a hue to tint (further out is stronger), and double-click the wheel for no tint. With the keyboard, <kbd>Up</kbd> and <kbd>Down</kbd> move the point toward the rim or back, <kbd>Left</kbd> and <kbd>Right</kbd> turn it round the wheel (five times as far with <kbd>Shift</kbd>), and <kbd>Delete</kbd>, <kbd>Backspace</kbd> or <kbd>Home</kbd> take the tint away. The slider under each wheel is its amount. See [Render profile](../properties/render-profile.md#color).

![A light's Diffuse slider being dragged: the track filled to the pointer, the value beside it, and the reset arrow showing by its name](/img/guide/properties/slider-drag.png)

## Resetting a setting {#resets}

A setting changed from its default shows a small arrow beside its name; at its default, there is none — so the arrows also show at a glance what was changed. Press the arrow, or rest the pointer on it for *Reset … to its default*, to put the setting back, as one step of undo.

- **What default means** is the editor's own for what is shown: a node setting the node's default, a render profile's the Default look's, a light's what a new light of its type starts with, a camera's the camera defaults listed on its page. Each page of the reference gives them, in its Default column.
- **Settings that go together reset together.** A light's Intensity and its Unit are one reset, as are a color and its opacity, and a node's **Resolution** and **Bit Depth** go back to *Inherit*.
- **Some rows have no reset**: a name, a value only shown, a button, a setting wired from elsewhere, and a few rows the reference names on their pages (the light's Anchor, an orbit point's Transform, a probe's Position).
- **An imported model's import settings** reset to their defaults too, but the change waits for **Apply**, as every change of them does (see [Model import](../properties/model-import.md)).

![A row of a render profile changed from its default, the pointer resting on the reset arrow beside its name, with its tooltip](/img/guide/properties/reset-arrow.png)

## Rows set in under another {#indented-rows}

A row shown only because of another setting — what a switch turns on, the settings of one choice — is set in a step under that setting, with a faint line down its left tying it to the setting above: a render profile's **Radius** under **Occlusion**, a light's **Shadow Layers** under **Cast Shadows**. A row that depends on a set-in row is set in a step further, up to three steps. Switch the setting off, or choose another choice, and the rows under it go: a hidden row keeps its value for when it is shown again.

For a node, the step comes from the node's own settings: a setting shown only for some values of another setting in the same section is set in under it, a step for each setting in the chain. A setting shown by a rule of the node's own — a count of inputs — or by several settings at once stands by itself.

![Depth of field in a render profile: Mode and Blades set in a step under Enabled, Aperture and Rotation a step further under them](/img/guide/properties/indented-rows.png)

## Undo {#undo}

Every change made in Properties is a step of undo — <kbd>Ctrl</kbd>+<kbd>Z</kbd> takes it back, <kbd>Ctrl</kbd>+<kbd>Y</kbd> or <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>Z</kbd> does it again:

- A slider dragged, or a number typed, is one step, not one per pixel or per key; so are quick changes to the same setting one after another, such as steps with the arrow keys.
- A name is one step, when you press <kbd>Enter</kbd> or leave the field.
- A preset or a view picked — a light's anchor presets, an orbit camera's views, a render profile's **Start From** — is a step of its own.
- An imported model's settings become a step only when you press **Apply**.

What is not undone: folding a section, the tab chosen, a 3D View turned, and baking — probes baked, maps baked. Working in a pinned Properties makes its node's graph the one being edited, so undo acts on that graph.

## Tooltips and F1 {#tooltips-and-f1}

Rest the pointer on a setting's name, a button or a field, and a tooltip says what it does; moving on along the rows shows the next at once. A node setting's tooltip says what the setting does, what each of its choices does, and its default and range — for example *Default 0.5 · 0 to 1*. Where a page of the guide explains what the pointer is over, the tooltip ends with *F1 for more*.

| Key | What it does |
| --- | --- |
| <kbd>F1</kbd> | Shows help about what the pointer is over — a section's part of its page, or the page of what Properties shows — or, with the pointer elsewhere, about what has the keyboard's focus. Where nothing says, it opens the user guide. |
| <kbd>Shift</kbd>+<kbd>F1</kbd> | Opens the user guide. |

Both keys can be changed in **Edit → Settings… → Shortcuts** (see [Shortcuts](../settings/shortcuts.md)).

## Pinning {#pinning}

The pin on the Properties tab, beside its close button, keeps the panel on the node it shows while you pick others: pin one on a node far upstream and go on working elsewhere. A pinned panel's tab reads **Properties — *node*** and its pin stays lit. Click the pin again, or choose **Unpin** from the tab's right-click menu, to follow the picks again; **Pin to this node** is in that menu too, for the keyboard.

A pinned Properties shows only its node, never what is picked in the Explorer or the 3D View, and keeps showing it while another material is open. If the node is deleted, the panel says *The node this view was pinned to is no longer in the project*, with **Unpin and follow the selection**; undo brings the node back. Only a node can be pinned. See [Pinning](../../get-started/the-interface.md#pinning).

## Several Properties panels {#several-properties-panels}

**Window → New Properties** opens another Properties panel, as often as there is room. Each follows the picks, or is pinned to a node of its own: pin one to the material's Output node and keep another following what you pick. Working in a pinned Properties makes its graph the one being edited, so undo and the menus act on it. Folded sections are shared by every Properties panel, but each keeps its own tab of an imported model's settings.

## In a window of its own {#separate-windows}

Right-click the Properties tab and choose **Move to new window** to give it a window of its own, on another screen if you like; **Return to the main window** in the same menu brings it back. It works there as it does docked — its pin, its popups, <kbd>F1</kbd> and the color picker open in its own window. See [Separate windows](../../get-started/the-interface.md#separate-windows).

## Troubleshooting {#troubleshooting}

| What you see | Why, and what to do |
| --- | --- |
| Properties keeps showing a node while you click lights or models | The panel is pinned: its tab reads **Properties — *node*** and the pin is lit. Click the pin to unpin it, or open a second Properties with **Window → New Properties**. |
| A setting you expected is not there | It is shown only under another setting: switch that on or choose the choice that uses it (the reference says *Shown when…* for each). Or its section is folded: click the section's heading. |
| A section shows only its heading | It is folded, on every thing of that kind: click the heading. |
| A node setting shows *Set by the wired map* | A map is wired into it: take the wire off, or click the plug at the end of the row (see [Map ports](../properties/node.md#map-ports)). |
| A typed number does not stay | It is outside the setting's range and was kept inside it, or a whole-number setting rounded it. Expressions such as `2*3` are not worked out: type the result. |
| The reset arrow does not show on a setting you changed | The setting is back at its default, or it is one of the rows without a reset (a name, a wired setting, a light's Anchor). |
| An imported model's change does nothing | Import settings wait for **Apply**, beside the tabs. |
| Pressing **Bake now** or **Render image…** does nothing | The materials are held after **Restore without materials**: press **Show materials** on the bar across the editor (see [Recovering work](../../how-to/recover-work.md)). |
