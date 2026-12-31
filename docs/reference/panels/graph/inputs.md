---
title: The Inputs list
description: The list down the left of the Graph panel that declares a material's settings or a subgraph's ports — adding, grouping, ordering, duplicating and removing inputs, and dragging them onto the graph.
sidebar_position: 5
---

Down the left of the canvas, the **Inputs** list holds the graph's own inputs. A material's inputs are its settings — a wear amount, a tint, a switch — changed in its Properties and remembered by its presets; a subgraph's are the ports of the node it makes, each with the value it takes when nothing is wired. An input is declared once here and read anywhere in the graph, as often as needed.

![The Inputs list of a subgraph: its name and kind at the top, Add group and Add input beside Inputs, a colored group heading with two inputs under it and an ungrouped input below](/img/guide/graph/inputs-list.png)

## Showing and hiding it {#showing}

The double arrow by the graph's name, **Hide inputs**, slides the list away; the handle it leaves at the canvas's edge, **Show inputs**, brings it back. It is shown or hidden in every Graph panel at once, and **Settings → Editor → Show the Inputs panel** sets the same. With the list shown, a mini map in a left corner sits beside it.

At the top, the graph's name and whether it is a **Material** or a **Subgraph**. A material's list ends with a reminder: *A material’s inputs are its settings: change them in its Properties — pick it in the Explorer — and presets remember them.* A [render effect built from nodes](../../shader-language/visual-graphs.md#inputs) and a [shader subgraph](../../../how-to/subgraphs-and-structures.md#shader-subgraphs) have the list too, with fewer kinds of input and a reminder of their own; under it are their passes and buffers, and the handle reads **Show inputs and passes**.

## Adding an input {#adding}

**Add input** (the **+** beside **Inputs**) opens the kinds an input can be, as this graph allows them:

| Part of the menu | A material offers | A subgraph offers |
| --- | --- | --- |
| Plain values, at the top | **Boolean**, **Float**, **Enum** | **Boolean**, **Float** |
| **Vectors** | **Vector 2**, **Vector 3**, **Vector 4** | the same |
| **Matrix** | **Matrix 2x2**, **Matrix 3x3**, **Matrix 4x4** | the same |
| **Color & Texture** | **Color**, **Gradient**, **Texture** | **Gradient** alone, as an item of its own |
| **Shape** | **Spline**, **SVG** | the same |
| **Text** | **Text**, **Font** | the same |
| Whole things, at the foot | **Material**, **Subgraph**, **Model**, **Button** | **Material**, **Subgraph**, **Structure**, **Model**, **Button** |

A [render effect built from nodes](../../shader-language/visual-graphs.md#inputs) offers **Boolean**, **Float**, **Enum**, the vectors and **Color**.

The new input is named *In* (*In 2*, *In 3* … where the name is taken) and picked, so Properties shows its settings: its name, its default, its range and the rest (see [Graph input](../../properties/graph-input.md)). With no inputs and no groups, the list says *None yet*.

## Using an input in the graph {#using}

Drag an input's row onto the canvas: an **Input** node that reads it appears where it is dropped, titled with the input's name. Drag it as often as you like — every Input node of an input reads the same value — so an input used across a large graph needs no long wire. Selecting an Input node highlights its input in the list.

Click a row to pick the input: Properties shows its settings beside the node settings. Clicking the canvas lets go of it.

## Groups {#groups}

**Add group** (the folder beside **+**) adds a heading to file inputs under: in a material's Properties, its settings are sectioned the same way.

| Part of a heading | What it does |
| --- | --- |
| The arrow (*Hide the inputs in …*, *Show the inputs in …*) | Folds the group, showing how many inputs it holds, or opens it |
| The swatch (*Color of …*) | Opens a color picker for the group's color |
| The name (*Name of …*) | Type to rename the group |
| The bin, **Remove group** | Removes the heading and keeps its inputs, under no group |

Drag a heading by its body to move it among the other headings. Drop an input on a heading to file it there — a folded group opens to show where it went — or on **Ungrouped** to take it out of any group.

## Ordering, duplicating and removing {#ordering}

The order of the list is the order of the subgraph node's ports and of the material's settings.

| To | Do this |
| --- | --- |
| Move an input | Drag its row onto another row: it lands above or below it, as the line shows, and joins that row's group |
| Move it from the keyboard | <kbd>Alt</kbd>+<kbd>Up</kbd> / <kbd>Alt</kbd>+<kbd>Down</kbd> with its row focused; on a heading, the same moves the group |
| Duplicate it | Right-click its row and choose **Duplicate**, or press <kbd>Ctrl</kbd>+<kbd>D</kbd> with its row focused: a copy under it, named next in its series (*Wear* gives *Wear 2*), picked, read by no node yet |
| Remove it | The bin beside its row, or **Remove** in its right-click menu |

<kbd>Shift</kbd>+<kbd>F10</kbd> or the menu key opens a row's right-click menu from the keyboard. <kbd>Ctrl</kbd>+<kbd>D</kbd> here duplicates the input, not the nodes selected in the graph, and follows whatever key **Duplicate selection** is bound to.

Removing an input removes every Input node that reads it, as one step of undo. An input a subgraph's profile brings stays while the profile has it: removing it says **That input cannot be removed**, and why — change the profile to remove it (see [Material profiles](../../../concepts/material-profiles.md)).
