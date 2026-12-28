---
title: Moving around
description: Turning, sliding, zooming and flying the 3D View's camera with a mouse, a trackpad or the keyboard — Free and Orbit cameras, framing and the views along the axes.
sidebar_position: 1
---

Moving the 3D View moves its own camera, the **View camera**: nothing of the project changes. While the view looks through one of the scene's cameras, moving it leaves that camera and goes on with the view's own from there — or, with **Lock camera to view** on, moves the camera itself (see [Looking through a camera](#looking-through)). How the mouse moves it depends on the camera's **Mode**: the view's own is set under **View camera** on the bar, a scene's camera's in its Properties (see [Camera](../../properties/camera.md)):

- **Free**, where every camera starts, the view's own too, flies the camera: it looks about from where it stands, as your head turns, and moves through the scene. Best for rooms, streets and anything you walk through.
- **Orbit** turns the camera about a point it looks at, its **Orbit Point**, as a turntable does: best for one model or a product shot. It always stays level.

Switched from one to the other, a camera stays where it stood: an orbit then turns about the point the free camera looked at.

The left button is never the camera's: it picks and drags handles (see [Picking, gizmos and handles](./gizmos-and-handles.md)). A press let go where it began is a click; anything else of the right or middle button moves the view.

## Free camera {#free-camera}

| Gesture | What it does |
| --- | --- |
| Right-drag | Looks about from where the camera stands: left and right about the scene's up, up and down as far as straight up or down. Its roll, if it has one, is kept |
| Middle-drag, or <kbd>Shift</kbd> with right-drag | Slides it across the picture: the scene follows the pointer, as if held |
| Wheel | Moves it ahead or back; <kbd>Shift</kbd> makes each notch four times as far |
| <kbd>W</kbd> / <kbd>S</kbd> while the right or middle button is held | Flies ahead / back, the way the camera faces |
| <kbd>A</kbd> / <kbd>D</kbd> while a button is held | Flies left / right |
| <kbd>E</kbd> / <kbd>Q</kbd> while a button is held | Rises / sinks, straight up and down the scene |
| <kbd>Shift</kbd> while flying | Four times as fast |
| Wheel while a button is held | Sets how fast it flies and the wheel moves it: each notch up a quarter faster, down a quarter slower, from a sixteenth of the usual speed to sixteen times it. The new speed shows in the view's corner for a moment (**Fly speed 2.0×**) and is kept while the view is open |

The fly keys are read only while a button is held, so with no button down <kbd>W</kbd>, <kbd>E</kbd> and the rest are the 3D View's own keys again (the tools). While the right button is held the pointer is hidden and held to the view, and an eye stands where you pressed: the turn never stops at the edge of the screen, and the pointer comes back where it was when you let go.

At the usual speed the camera flies one and a half units (15 cm) a second. In a large scene, turn the wheel up while holding the right button before you fly; in a small one, down. Sliding goes at the same rate however far off the camera is, so to cross a large scene fly instead.

A scene's Free camera also has a **Transform** in its Properties — **Position** and **Rotation**, which follow the view once a move comes to rest, and can be typed (see [Camera](../../properties/camera.md#transform)).

## Orbit camera {#orbit-camera}

| Gesture | What it does |
| --- | --- |
| Right-drag | Turns the camera about its orbit point: around it, and over or under it |
| Middle-drag | Comes nearer or goes farther |
| Wheel | Comes nearer or goes farther |

An orbit camera has no slide. The view's own turns about what it looks at: frame something with <kbd>F</kbd> to turn about it. For a scene's camera, move its orbit point: pick the camera's **Orbit Point** under it in the Explorer and drag its handles in the view, type where it stands in Properties, or drop a model on its **From Model** field to turn about that model (see [Orbit point](../../properties/orbit-point.md)). Framing with <kbd>F</kbd> or <kbd>Home</kbd> moves the orbit point too. The camera stays between a hundredth of a unit and 10,000 units from its point.

## Trackpad and no middle button {#trackpad}

The view is made for a mouse with a wheel, and works from a trackpad with what it offers:

- Scrolling with two fingers is the wheel: ahead and back with a Free camera, nearer and farther with an Orbit one.
- Turning the view needs the right button held while the pointer moves: press the trackpad's right-click — its lower right corner, or two fingers, as your system sets it — and drag.
- Without a middle button, a Free camera slides with <kbd>Shift</kbd> and a right-drag. An Orbit camera comes nearer with the wheel.
- <kbd>F</kbd>, <kbd>Home</kbd> and the views along the axes below move the camera with no pointer at all.

## Framing {#framing}

| Key | What it does |
| --- | --- |
| <kbd>F</kbd> | Frames what is picked — a model (a mesh of it frames the whole model), a light, a camera, a probe volume or a reflection probe — or everything when nothing is. The camera you look through cannot frame itself: it frames everything instead |
| <kbd>Home</kbd> | Frames everything the view shows |

Framing keeps the way the camera looks and its roll, and moves it so what is framed fills the picture with a little room around it — at least as near as something a quarter of a unit across would need, so a light or a camera is framed close rather than from inside it. A model dropped on the view is framed by itself once its shape has been read, however large or small it is.

## Views along the axes {#views-along-the-axes}

| Key | Looks from |
| --- | --- |
| <kbd>1</kbd> / <kbd>Ctrl</kbd>+<kbd>1</kbd> | The front (+Z) / the back (−Z) |
| <kbd>3</kbd> / <kbd>Ctrl</kbd>+<kbd>3</kbd> | The right (+X) / the left (−X) |
| <kbd>7</kbd> / <kbd>Ctrl</kbd>+<kbd>7</kbd> | Above (+Y) / below (−Y) |

Each looks at what the camera looks at from that way, as far off as it stood, level. The **Axes** in the view's corner do the same with the pointer: X, Y and Z as the view sees them, turning with it — each positive end a colored knob with its letter, each negative end a smaller one. Click an end, or <kbd>Tab</kbd> to it and press <kbd>Enter</kbd> or <kbd>Space</kbd>; its tooltip says which way it looks (**View from X**, **View from above**, **View from Z**, **View from −X**, **View from below**, **View from −Z**). Y is up and the front faces +Z.
## Looking through a camera {#looking-through}

| Key | What it does |
| --- | --- |
| <kbd>0</kbd> | Looks through the camera picked, or, with none picked, the one the view is lit as; pressed again, back to the view's own camera, where it stood |
| <kbd>L</kbd> | **Lock camera to view**, on or off: while on, moving the view moves the camera it looks through, each move a step of undo |
| <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>0</kbd> | Moves the camera picked, or the one the view is lit as, to where the view stands |

The **Camera** list at the view's foot chooses one too, with the lock beside it. Framed to the camera's picture, the view shows what **Render image…** would. While the camera is not locked, turning, sliding, zooming, framing or a view along an axis leaves it: the view goes on with its own camera from the same place.

## Where the camera is kept {#where-the-camera-is-kept}

- The view's own camera is kept with the layout, on this machine: where it stands in each scene it has shown, its renderer, mode and field of view. Looking about is not a step of undo and does not change the project.
- A scene's camera is kept with its scene, saved with the project; moving it is a step of undo.
- Every 3D View has a camera of its own, so two views look two ways at once. Two views looking through one scene's camera show the same picture.
- A scene's camera's field of view, clip planes and picture size are in its Properties; the view's own has a **Field of view** in its menu, and the clip planes of the camera it is **Lit as**. A camera's **Near Clip** hides what is nearer than it: a model the camera stands just in front of can vanish when you fly close; lower Near Clip to see it (see [Camera](../../properties/camera.md)).
