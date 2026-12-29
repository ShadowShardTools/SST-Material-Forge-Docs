---
title: Visual effects
description: The Properties of a render effect built from nodes, its graph, what is wrong with it, and its code.
sidebar_position: 4
---

Click a render effect built from nodes in the Explorer, or empty canvas in its graph, and Properties shows it. The head names it, with **Visual render effect** as its kind. How one is made is explained in [Building effects from nodes](../shader-language/visual-graphs.md).

Its settings are not here but where it is used: in each [render profile](./render-profile.md#effects) that has it.

## Graph {#graph}

| Row | What it does |
| --- | --- |
| Nodes | How many nodes the graph has. Select one to edit its settings. |

Under it is a line on how to put it to use, and then anything wrong with the graph. **Select node** selects the node a problem is at.

## Code {#code}

| Row | What it does |
| --- | --- |
| Copy | **Copy as code** adds a copy written in the shader language beside it and opens it in a [Code](../panels/code.md) panel. The copy and the graph do not follow one another. |
| File | **Export…** writes it as a file of its own, `.sstmfvre`. |
