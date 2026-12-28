---
title: Keys and mouse
description: Every key, gesture and default shortcut of the 3D View in one place, with the names Settings → Shortcuts gives them.
sidebar_position: 5
---

## Keys {#keys}

These work while the 3D View is the panel you are working in — the one you last clicked in, dragged onto, or whose tab you pressed — and not while a text field has focus. With several 3D Views open, they reach the one last worked in. In the graph the same keys do what they do there. Each can be changed under **Settings → Shortcuts**, where it is listed by the name in the second column (see [Shortcuts](../../settings/shortcuts.md#3d-view)); <kbd>?</kbd> lists what each is bound to now.

### Tools and view {#tools-and-view}

| Default key | Command | What it does |
| --- | --- | --- |
| <kbd>W</kbd> | Move tool | Arrows and squares on what is picked |
| <kbd>E</kbd> | Rotate tool | Rings on what is picked |
| <kbd>R</kbd> | Scale tool | Squares along a model's own axes, and one at its middle |
| <kbd>F</kbd> | Frame what is picked (everything when nothing is) | See [Framing](./navigation.md#framing) |
| <kbd>Home</kbd> | Frame everything | Everything the view shows, fitted in its picture |
| <kbd>1</kbd> | Look from the front (+Z) | At what the camera looks at, as far off as it stands |
| <kbd>Ctrl</kbd>+<kbd>1</kbd> | Look from the back (−Z) | |
| <kbd>3</kbd> | Look from the right (+X) | |
| <kbd>Ctrl</kbd>+<kbd>3</kbd> | Look from the left (−X) | |
| <kbd>7</kbd> | Look from above (+Y) | |
| <kbd>Ctrl</kbd>+<kbd>7</kbd> | Look from below (−Y) | |
| <kbd>0</kbd> | Look through the picked camera, or the one in use, and back | See [Looking through a camera](./navigation.md#looking-through) |
| <kbd>L</kbd> | Lock the camera looked through to the view, or let go of it | Locked, moving the view moves the camera |
| <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>0</kbd> | Move the picked camera, or the one in use, to where the view stands | |
| <kbd>T</kbd> | Switch between Raster and Ray Traced | The renderer of the view's own camera, or of the scene's camera it looks through: every view looking through that one follows |
| <kbd>Shift</kbd>+<kbd>W</kbd> | Show or hide the selection wireframe | The **Selection wireframe** gizmo: the picked model's edges. The Wireframe shading is a button of the bar |

### What is picked {#what-is-picked}

| Default key | Command | What it does |
| --- | --- | --- |
| <kbd>Esc</kbd> | Cancel nudging a handle, or let go of what is picked | A [plugin's tool](./gizmos-and-handles.md#plugin-tools) in use is put away, or a nudge under way put back, first; pressed again, nothing is picked |
| <kbd>Delete</kbd>, or <kbd>Backspace</kbd> | Delete what is picked | A model (the whole model, even with one of its meshes picked), a light, a camera (not a scene's last), a probe volume or a reflection probe; one step of undo |
| <kbd>Ctrl</kbd>+<kbd>D</kbd> | Duplicate what is picked | The copy stands where it does, picked, ready to drag away |

### Handles from the keyboard {#handle-keys}

| Default key | Command |
| --- | --- |
| <kbd>X</kbd> | Choose the X handle: move along, rotate about or scale along X |
| <kbd>Y</kbd> | Choose the Y handle: move along, rotate about or scale along Y |
| <kbd>Z</kbd> | Choose the Z handle: move along, rotate about or scale along Z |
| <kbd>Shift</kbd>+<kbd>X</kbd> | Choose the square across Y and Z (Rotate: about X) |
| <kbd>Shift</kbd>+<kbd>Y</kbd> | Choose the square across Z and X (Rotate: about Y) |
| <kbd>Shift</kbd>+<kbd>Z</kbd> | Choose the square across X and Y (Rotate: about Z) |
| <kbd>A</kbd> | Choose the middle square: scale on all three axes |
| <kbd>→</kbd> | Nudge the chosen handle forward, or right (Shift: further, Ctrl or Alt: finer) |
| <kbd>←</kbd> | Nudge the chosen handle back, or left (Shift: further, Ctrl or Alt: finer) |
| <kbd>↑</kbd> | Nudge the chosen handle forward, or up (Shift: further, Ctrl or Alt: finer) |
| <kbd>↓</kbd> | Nudge the chosen handle back, or down (Shift: further, Ctrl or Alt: finer) |
| <kbd>Enter</kbd> | Finish nudging the chosen handle |

A nudge is a tenth of a unit, 15° or a tenth of the scale; with <kbd>Shift</kbd> a unit, 90° or a whole one; with <kbd>Ctrl</kbd> or <kbd>Alt</kbd> a hundredth, 1° or a hundredth. With no handle chosen, the arrows and <kbd>Enter</kbd> are left to whatever else has focus. See [From the keyboard](./gizmos-and-handles.md#keyboard-handles).

### Fixed keys {#fixed-keys}

These cannot be changed:

| Keys | What they do |
| --- | --- |
| <kbd>W</kbd> <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd> while the right or middle button is held | Fly a Free camera ahead, left, back and right |
| <kbd>E</kbd> / <kbd>Q</kbd> while a button is held | Rise / sink |
| <kbd>Shift</kbd> while flying | Four times as fast |
| <kbd>Tab</kbd> to an end of the axes, then <kbd>Enter</kbd> or <kbd>Space</kbd> | Look from that way |
| <kbd>Shift</kbd>+<kbd>Space</kbd> | Maximize the panel you are working in, or put the layout back (**Window** menu; can be changed) |
| <kbd>F1</kbd> over the view | Open this part of the guide |

## Mouse {#mouse}

| Gesture | Free camera | Orbit camera |
| --- | --- | --- |
| Click | Picks the model, or the light or camera icon, under the pointer; click empty space to let go | The same |
| Click something in a group | Picks the group; click again for the thing itself | The same |
| Double-click a model | Picks the mesh of it under the pointer | The same |
| Drag a handle | Moves, rotates or scales what is picked (<kbd>Ctrl</kbd> snaps) | The same |
| Right-drag | Looks about from where it stands | Turns about the orbit point |
| Middle-drag | Slides it | Comes nearer or goes farther |
| <kbd>Shift</kbd> with right-drag | Slides it | — |
| Wheel | Moves ahead or back; <kbd>Shift</kbd> four times as far | Nearer or farther |
| Wheel while the right or middle button is held | Sets how fast it flies, a sixteenth to sixteen times | — |
| Drag a material onto a model | Puts it on the part under the pointer; <kbd>Shift</kbd> on every part of that mesh | The same |
| Drag a model, a model file or a scene onto the view | Adds the model, or shows the scene | The same |

There is no right-click menu in the 3D View: the right button is the camera's. On a trackpad, two-finger scrolling is the wheel, and a right-click held while moving turns the view (see [Trackpad and no middle button](./navigation.md#trackpad)).
