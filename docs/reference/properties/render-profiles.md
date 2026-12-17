---
title: Render profiles
description: The Render Profiles heading in Properties, with every look, the cameras shown through each, and making one of your own.
sidebar_position: 19
---

The **Render Profiles** heading after the scenes in the Explorer holds the project's render profiles, the looks its cameras are shown through. Click the heading to see every look at once: those of the project and the five built-in ones, each with the cameras of every scene shown through it. To set up one profile, click it under the heading, or **Edit** on its row here (see [Render profile](./render-profile.md)). Which look a camera is shown through is its **Render Profile** row (see [Camera](./camera.md#rendering)). See [Render profiles](../../concepts/scenes/render-profiles.md) for what a look does to the picture.

Properties shows them under **Project**: render profiles belong to the project, not to a scene. Making a profile here is a step of undo, as it is from the Explorer.

![Properties showing the Render Profiles heading: the project's profiles with the cameras shown through each and Edit, New render profile, then the built-in looks with Copy](/img/guide/properties/render-profiles.png)

## Profiles {#profiles}

The project's own render profiles, in the Explorer's order.

| Row | What it shows | Button |
| --- | --- | --- |
| A profile, by its name | The cameras shown through it, each with its scene in brackets: *Camera (Default Scene)*. *No camera* while none is. | **Edit** opens it here, picked in the Explorer, to set it up. |
| **New render profile** | — | Makes a profile with the **Default** look's settings, after the others, and opens it here. |

With none made yet, the section says so: the cameras are then shown through the built-in looks.

## Built-in looks {#built-in-looks}

The five looks SST Material Forge comes with: **Default**, **Neutral**, **Natural**, **Cinematic** and **Vivid**. They cannot be changed.

| Row | What it shows | Button |
| --- | --- | --- |
| A look, by its name | The cameras shown through it, as above. | **Copy** makes a profile of the project's with the look's settings, named after it (*Cinematic Copy*), and opens it here to change as your own. |

A camera shown through a profile that was deleted shows the **Default** look until the profile comes back with **Undo**. While any camera is, a line under the looks names them.
