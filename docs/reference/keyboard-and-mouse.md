---
title: Keyboard and mouse reference
description: The default keyboard and mouse bindings.
sidebar_position: 5
---

Press <kbd>?</kbd> in the editor (outside a text field, where it types a question mark), or open **Help → Keyboard shortcuts**, for the complete list, which shows what each command is bound to now. The defaults below can be changed under **Settings → Shortcuts**; the mouse and the graph's own keys cannot. Every key and gesture of the Graph panel — the node menu's, the Inputs list's, groups' and comments' too — is in [Graph keys and mouse](./panels/graph/keys-and-mouse.md).

| Keys | Action |
| --- | --- |
| Right-click / <kbd>Space</kbd> | Open the node menu |
| <kbd>Delete</kbd> | Delete the selection |
| <kbd>Ctrl</kbd>+<kbd>D</kbd> | Duplicate |
| <kbd>Ctrl</kbd>+<kbd>Z</kbd> / <kbd>Ctrl</kbd>+<kbd>Y</kbd> | Undo / redo |
| <kbd>Ctrl</kbd>+<kbd>N</kbd> / <kbd>Ctrl</kbd>+<kbd>O</kbd> | New project / open a project |
| <kbd>Ctrl</kbd>+<kbd>S</kbd> / <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>S</kbd> | Save the project / save it as a new file |
| Arrow keys | Move the selected nodes |
| <kbd>F</kbd> | Frame the whole graph |
| <kbd>Shift</kbd>+<kbd>F</kbd> | Frame the selected nodes |
| <kbd>F10</kbd> | Go to the menu bar |
| <kbd>Shift</kbd>+<kbd>F10</kbd> or the menu key | Open the right-click menu of the row or item with focus |
| <kbd>Shift</kbd>+<kbd>Space</kbd> | Maximize the panel you are working in; again to restore the layout |
| <kbd>F11</kbd> | Full screen on or off |
| <kbd>F1</kbd> | Show help about whatever the pointer is over: a node, a setting, a section, a panel |
| <kbd>Shift</kbd>+<kbd>F1</kbd> | Open this guide |
| <kbd>Delete</kbd> on a focused tab / middle-click a tab | Close the panel |
| Arrow keys on a focused panel divider | Move it; <kbd>Shift</kbd> moves it further |

While the code in a Code panel has focus, every key but <kbd>F1</kbd>, <kbd>Shift</kbd>+<kbd>F1</kbd>, <kbd>F10</kbd> and <kbd>F11</kbd> is the code's: its keys — find and replace, comments, moving lines, undo of its own — are listed in [Code panel keys](./panels/code.md#keys).

While the Explorer is the panel you are working in, the graph's keys do not reach the graph: <kbd>Delete</kbd> deletes the rows picked, and <kbd>Backspace</kbd>, <kbd>Ctrl</kbd>+<kbd>D</kbd>, <kbd>F</kbd> and the graph's other keys do nothing there (see [Explorer keys](./panels/explorer/keyboard-and-mouse.md#editor-keys)).

In the 3D View, while it is the panel you are working in (every key and gesture is on [3D View keys and mouse](./panels/3d-view/keys-and-mouse.md)):

| Keys | Action |
| --- | --- |
| <kbd>W</kbd> / <kbd>E</kbd> / <kbd>R</kbd> | Move, Rotate or Scale tool |
| <kbd>F</kbd> | Frame what is picked, or everything when nothing is |
| <kbd>Home</kbd> | Frame everything |
| <kbd>1</kbd> / <kbd>3</kbd> / <kbd>7</kbd> | Look from the front, the right, above; with <kbd>Ctrl</kbd>, from the back, the left, below |
| <kbd>X</kbd> / <kbd>Y</kbd> / <kbd>Z</kbd> | Choose the handle along or about that axis, on what is picked |
| <kbd>Shift</kbd>+<kbd>X</kbd> / <kbd>Shift</kbd>+<kbd>Y</kbd> / <kbd>Shift</kbd>+<kbd>Z</kbd> | Choose the Move square across the other two axes (Rotate: the ring about that axis) |
| <kbd>A</kbd> | Choose Scale's middle square: all three axes at once |
| Arrow keys | Nudge the chosen handle; <kbd>Shift</kbd> further, <kbd>Ctrl</kbd> or <kbd>Alt</kbd> finer |
| <kbd>Enter</kbd> | Finish nudging |
| <kbd>Escape</kbd> | Put back what a handle nudged; with none chosen, let go of what is picked |
| <kbd>Delete</kbd> / <kbd>Ctrl</kbd>+<kbd>D</kbd> | Delete or duplicate what is picked |
| <kbd>0</kbd> | Look through the picked camera, or the one in use, and back |
| <kbd>L</kbd> | Lock the camera looked through to the view, or let go of it |
| <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>0</kbd> | Move the picked camera, or the one in use, to where the view stands |
| <kbd>T</kbd> | Switch between Raster and Ray Traced |
| <kbd>Shift</kbd>+<kbd>W</kbd> | Show or hide the selection wireframe |
| Right-drag, <kbd>W</kbd> <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd> <kbd>Q</kbd> <kbd>E</kbd> | Look about and fly (while the right button is held) |

In the Explorer, while a row has focus (every key is in [Explorer keys](./panels/explorer/keyboard-and-mouse.md#keys)):

| Keys | Action |
| --- | --- |
| Arrow keys | Move between rows; <kbd>Right</kbd> and <kbd>Left</kbd> open and fold them |
| <kbd>Enter</kbd> / <kbd>Space</kbd> | Pick the row |
| <kbd>F2</kbd> | Rename the row |
| <kbd>Delete</kbd> | Delete the row, or every row picked |
| <kbd>Shift</kbd>+<kbd>Up</kbd> / <kbd>Shift</kbd>+<kbd>Down</kbd>, <kbd>Ctrl</kbd>+<kbd>A</kbd> | Pick several rows |
| <kbd>Alt</kbd>+<kbd>Up</kbd> / <kbd>Alt</kbd>+<kbd>Down</kbd> | Move the row past its neighbour |

On a handle of the Node View or a curve point (in the Node View or Properties) that has focus (see [Handles and curves](panels/node-view/handles.md#keyboard)):

| Keys | Action |
| --- | --- |
| <kbd>Tab</kbd> / <kbd>Shift</kbd>+<kbd>Tab</kbd> | Go to the next or previous handle or point |
| Arrow keys | Move it a hundredth of the image, or turn the knob 1°; <kbd>Shift</kbd> a tenth or 15°, <kbd>Ctrl</kbd> or <kbd>Alt</kbd> a thousandth or 0.1° |
| <kbd>Escape</kbd> | Put it back where the nudges began |
| <kbd>Enter</kbd> | Finish nudging; on a curve's line, add a point after the picked one |
| <kbd>Delete</kbd> / <kbd>Backspace</kbd> | Take the curve point away |

In the Console's input line (see [Console commands](./console-commands.md#keys)):

| Keys | Action |
| --- | --- |
| <kbd>Enter</kbd> | Run the line; with the completion list open, take the chosen item |
| <kbd>Tab</kbd> | Complete the word before the cursor |
| <kbd>Up</kbd> / <kbd>Down</kbd> | Choose in the completion list; otherwise, step through the lines typed before |
| <kbd>Esc</kbd> | Close the completion list; with none open, empty the line |

In the Node View's Structure view, and on a field opened from it (see [The Structure view](panels/node-view/structures-and-bakes.md#the-structure-view)):

| Keys | Action |
| --- | --- |
| <kbd>Tab</kbd> / <kbd>Shift</kbd>+<kbd>Tab</kbd> | Go to the next or previous field |
| <kbd>Enter</kbd> | Open the field that has focus alone (as a double-click does) |
| <kbd>Escape</kbd> | Go back from the field open to every field |

With the Cage Brush on in the Node View, while it has focus (see [Cage brush keys](panels/node-view/structures-and-bakes.md#cage-brush-keys)):

| Keys | Action |
| --- | --- |
| Drag | Paint a stroke; with <kbd>Alt</kbd> held, the other way |
| `[` / `]` | Make the brush smaller or larger; <kbd>Ctrl</kbd> or <kbd>Alt</kbd> a texel at a time (in 3D, a pixel) |
| <kbd>Shift</kbd> with `[` / `]` | Make it weaker or stronger; with <kbd>Ctrl</kbd> or <kbd>Alt</kbd> too, a hundredth at a time |
| <kbd>Escape</kbd> | Abandon the stroke being painted |
| Middle-drag / wheel | Pan / zoom the view |
| Right-drag | In 3D, turn the view about the model |
| <kbd>F</kbd> | In 3D, frame the model |
