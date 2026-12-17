---
title: Node made by a newer version
description: The Properties of a node this version does not know, kept as it was saved and written back unchanged.
sidebar_position: 3.5
---

A newer version of SST Material Forge can add node types that this version does not know. A project holding such nodes still opens here: each one is kept as it was saved, with its settings and its wires, and saving writes it back unchanged, so opening and saving the project in this version loses nothing of it. Opening says how many were kept, by type (see [Troubleshooting](../troubleshooting.md#nodes-made-by-a-newer-version)).

In the graph such a node has a dashed, red outline and the name of its type, made readable. Its ports are the wires it was saved with. It cannot be evaluated here, so it fails, and so does every node it feeds, down to the material's Output — rather than drawing as if it were not there. Its red badge and the Node View say *Made by a newer version of SST Material Forge: open the project there to use it*; each node it feeds says *Fed by a node made by a newer version of SST Material Forge*. Open the project in the version that made it to use it.

What can be done with it here:

| You can | You cannot |
| --- | --- |
| Move it, alone or with other nodes, and undo the move. A moved node is saved at its new place; nothing else of it changes. | Wire it. A wire dropped on one of its ports, or dragged out of one, is refused with *That wire cannot be made*. |
| Delete it, with **Delete** or **Edit → Delete**, and undo that. | Copy, cut or duplicate it. It is left out, and a notice says so; a cut leaves it in the graph. |
| Delete its wires, or take one off its input by dragging it away. Wiring something else into an input it feeds changes the other node, not this one. | Change its settings, its resolution or its bit depth, or bend its wires through a reroute. |

Pick it and Properties shows what it is, with **Made by a newer version** as its kind.

## Node {#node}

| Row | What it shows |
| --- | --- |
| Type | The node's type, as the project saves it: the name the newer version gave it. |

Under it, in red, why it fails.

## Kept as saved {#kept-as-saved}

| Row | What it shows |
| --- | --- |
| Settings | How many settings it was saved with. They are kept as they are and written back unchanged; this version does not know what they do, so none is shown to edit. |
| Wires | How many wires run into it and out of it. |
| Editing | What can be done with it here: moved or deleted, not wired. |
