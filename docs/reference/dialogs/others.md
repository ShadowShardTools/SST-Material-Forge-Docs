---
title: Other dialogs
description: The welcome tour, the save changes prompt, restoring and recovering kept work, the Help dialogs, the picker windows and deleting from the asset library.
sidebar_position: 4
---

The smaller dialogs, each in a few lines. Where a dialog has a main button, it has focus as the dialog opens, so <kbd>Enter</kbd> presses it; most close with <kbd>Esc</kbd> as their **Cancel** or **Close** does — the restore prompt, which must be answered, does not.

## Welcome tour {#welcome-tour}

Shown the first time the editor starts, and again from **Help → Getting started**: four steps — a welcome, adding and connecting nodes, adjusting and previewing, saving and exporting. **Next** and **Back** step through it and **Start** closes it at the end. **Don’t show on startup**, ticked to begin with, keeps it from opening by itself again.

## Save changes {#save-changes}

**Save changes to this project?** — asked when a project with unsaved changes would be closed: by **New project**, by opening another project, or by **File → Start screen…**. Closing the window asks too.

| Button | What it does |
| --- | --- |
| **Save** | Saves the project, then goes on |
| **Don’t save** | Goes on, losing the changes |
| **Cancel** | Stays where you were, nothing changed |

In a browser, leaving the page with unsaved changes brings up the browser's own warning instead.

## Restore unsaved work {#restore-unsaved-work}

**Restore unsaved work?** — shown at start when the editor last closed without saving, and a copy of the work was kept (see [Saving, opening and exporting](../../how-to/saving-and-exporting.md)). It says why the copy was kept, which project it is of and when.

| Button | What it does |
| --- | --- |
| **Restore** | Opens the work as it was kept, its changes unsaved; **Save** puts it back in its own file |
| **Restore without materials** | Opens it with no material evaluated or shown, for when a material too heavy for the GPU brought the editor down: lower its resolution or delete it, save, then press **Show materials** on the bar across the editor |
| **Save as file…** | Writes the work to a project file of its own without opening it |
| **Discard** | Asks first. On the desktop the copy is set aside for 7 days, then deleted (**Discard**, or **Keep it**); in a browser it is deleted for good (**Delete**, or **Keep it**) |

## Recover discarded work {#recover-discarded-work}

**File → Recover discarded work…** (desktop only) lists the work discarded at the prompt above, kept for 7 days: each with its project file, when it was kept and why, when it was discarded and when it will be deleted.

| Button | What it does |
| --- | --- |
| **Restore** | Opens it, asking first about the open project's unsaved changes |
| **Restore without materials** | Opens it with no material evaluated |
| **Save as file…** | Writes it to a project file without opening it |
| **Delete** | Asks **Delete it for good?** — **Delete**, or **Keep it** |

## Help dialogs {#help-dialogs}

| Dialog | Opened by | What it holds |
| --- | --- | --- |
| **Keyboard shortcuts** | **Help → Keyboard shortcuts**, <kbd>?</kbd> | Every command with what it is bound to now, then the fixed keys and mouse controls of each panel |
| **User guide** | **Help → User guide**, <kbd>Shift</kbd>+<kbd>F1</kbd> | This guide and the node reference in a window of their own, with their search — the documentation site, shipped with the editor, so it reads without a connection |
| **Privacy & diagnostics** | **Help → Privacy & diagnostics…** | What leaves your computer — nothing — and the problems recorded this session |
| **Report a problem** | **Help → Report a problem…** | The last 20 problems recorded this session, how to report one on the issue tracker, and **Copy error details** for the details to paste there: the version, the browser engine and language, the window's size, the graphics card, the resolution and GPU memory budget, how many graphs and nodes are open, whether the GPU was lost, and these messages — no part of a project, and none of your settings. Issues are public, so read them before sending |
| **Terms, privacy and refunds** | **Help → Terms, privacy and refunds…** | The terms this copy was installed under |
| **About SST Material Forge** | **Help → About SST Material Forge** | The version, the graphics card the editor runs on, the GPU memory for node outputs and the platform; **Copy build details** copies them for a report; links to the documentation and the issue tracker; the third-party software it includes, with their licences |

## Picker windows {#picker-windows}

A field that holds one thing of a kind — a material, a subgraph, a profile, a render profile, a texture, a model, a LUT, an IES profile, an environment map, a light's cookie, a camera's environment, a camera's or a light's light group — has a round button that opens a window to choose it in, titled for the kind: **Select material**, **Select environment**, **Select cookie**, and so on. An environment map's window lists only images whose **Texture Type** is **Environment**, beside the built-in maps, and a cookie's only those of type **Cookie**; one chosen from the **Asset Library** tab comes in as that type (see [Texture Type](../../how-to/images-and-resources.md#texture-type)).

- **Project** and **Asset Library** tabs, where the library holds that kind: the project's own, and the library's, which are copied into the project once chosen — a material, subgraph or profile with what it uses, and not the package it is in; one the project has already is used as it is.
- Each thing by its picture. A material has one once it was [made](../../how-to/asset-library.md#pictures).
- A search box, a view size slider from **List** to **Extra large tiles**, and how many are shown.
- **None** first, where the field may be empty, saying what none means there.
- Below, what the one selected is, line by line, and where it is.
- **Use** — or a double-click, or <kbd>Enter</kbd> — chooses it; **Cancel** leaves the field as it was.

Dragging the thing onto the field from the Explorer does the same as choosing it here.

## Asset library delete {#asset-library-delete}

**Delete *name*?** — or **Delete 3 items?** — asked before folders or assets are deleted from the asset library, with **Delete** and **Cancel**. A folder goes with everything in it. On the desktop it goes to the system's trash, the Recycle Bin on Windows, where it can be restored; in a browser it cannot be undone. Projects that use it keep their own copy.
