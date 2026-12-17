---
title: Recovering work
description: Autosave, getting work back after a crash, discarded work, the copies kept beside a project, and backing up your settings.
sidebar_position: 11
---

Your project file is only ever written when you save. Beside it, the editor keeps a copy of unsaved work for itself, so a crash, a frozen driver or a power cut costs you at most a minute or two. This page is what to do when you need it; how recovery works in detail is in [Saving, opening and exporting](./saving-and-exporting.md).

## Autosave {#autosave}

While a project has unsaved changes, a copy of it is kept every minute, apart from the project file. **Settings → Editor → Autosave for recovery** sets how often — every 1, 2, 5 or 10 minutes — or turns it off. If the GPU stops responding or the editor hits an error, a copy is kept at once rather than at the next autosave.

Autosave never writes over your project: save as usual with <kbd>Ctrl</kbd>+<kbd>S</kbd>. Closing after **Save** or **Don't save** keeps no copy, so the same work is not offered twice. An autosave that cannot be written says so in a warning that stays until one is written again; until then, save to keep your changes.

## After a crash {#after-a-crash}

The next time the editor starts — or at once, on the desktop, where a window that crashed reopens by itself — it asks **Restore unsaved work?**, saying when the copy was kept and the project it belongs to:

| Button | What it does |
| --- | --- |
| **Restore** | Opens the work as it was at the last autosave, still unsaved; **Save** puts it back in its own file |
| **Restore without materials** | Opens it with no material evaluated or shown — the way back in when a material too heavy for the GPU brought the editor down (below) |
| **Save as file…** | Writes the kept work to a project file of its own without opening it, so it is safe even if opening it is what fails |
| **Discard** | Asks first, then sets the copy aside (below) and keeps the project you have |

The copy you restore from is kept until the restored work is safe again — saved, or kept by an autosave of its own — so if restoring brings the editor down again, it is offered once more. With several copies of the editor open, each keeps its own copy, and those left by copies no longer running are offered back one at each start.

The images and models the work uses are kept with these copies, so the work restores with them whatever has become of the project file since — moved, renamed, deleted or written over. They need the disk to keep a gigabyte free; if there is not room for all of them the editor says so once.

## When a material brought the editor down {#restore-without-materials}

If restoring brings the editor down again, choose **Restore without materials**. The 3D View shows the models plain, the Node View and the node thumbnails stay empty, and a bar across the editor says the materials are held. You can still edit: lower the heavy material's **Resolution** or **Precision**, delete a node or the material, and save. Exporting, baking, Render Image and Console commands that render are refused until you press **Show materials** on that bar; opening another project lets the hold go too.

## Discarded work {#discarded-work}

In the desktop app, discarded work is kept for 7 days, then deleted. **File → Recover discarded work…** lists what is kept — when, the project it belongs to and why — with **Restore**, **Restore without materials**, **Save as file…** and **Delete** for each. Restoring one asks about the open project's unsaved changes first. In a browser, Discard deletes the copy for good.

## When the editor stops {#when-the-editor-stops}

- **"The GPU stopped responding"** — the graphics driver reset. Once the screen says your work was saved, press **Reload editor** and choose **Restore**. If saving does not finish, press **Save a copy…** first.
- **"Something went wrong"** — the editor hit an unexpected error. Your work is saved for recovery; reload and restore it, or press **Save a copy…** to save it to a file you choose, never over the project's own.

See [Troubleshooting](../reference/troubleshooting.md#when-something-goes-wrong) for the other messages.

## Copies kept beside your project {#copies-beside-your-project}

Some saves keep the file they replace, next to it:

| Copy | When it is made |
| --- | --- |
| `Wall (format 22).sstmfproj` | The first save over a file from an earlier release, which was brought up to date as it opened — for an older version of the app to open |
| `Wall (as opened).sstmfproj` | The first save over a project that opened with parts that could not be read, which the save leaves out |

Saving in the desktop app writes to a temporary name and renames it into place, so an interrupted save cannot destroy the file it was replacing; if the computer stops part way, the file opens as it was saved before. **Save** over a file that something else has written since you opened it — another copy of the editor, a sync program — asks first, offering **Overwrite**, **Save as…** or **Cancel**.

## Keeping your own backups {#your-own-backups}

- **Save project as…** (<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>S</kbd>) saves a copy under another name, which then becomes the project's own file.
- **Export package…** (right-click a package in the Explorer) saves one package on its own, with everything it uses.
- **Save to Asset Library** keeps a material, subgraph or package outside any project (see [The asset library](./asset-library.md)).
- A project with **linked files** keeps only where they are. `sstmf pack` makes a copy with every linked file taken inside it, ready to archive or send (see [Command line](../reference/command-line.md#commands)).

## Back up your settings {#back-up-your-settings}

Settings are not in any project. On the **Backup** page of Settings, **Export all settings…** saves every setting, your shortcuts and your themes as one file, and **Import all settings…** applies one, leaving whatever it does not carry as it is (see [Backup](../reference/settings/backup.md)). The Shortcuts page has **Export keys…** and **Import keys…** for the shortcuts alone, and the Appearance page **Export theme…** for one theme. A new year of the editor takes your settings from the year before the first time it starts (see [Requirements](../get-started/requirements.md)).
