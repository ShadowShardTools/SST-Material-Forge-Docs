---
title: Asset libraries on disk and shared
description: Where the asset library is kept, what its folder holds, moving it, using one library on several computers or across a team, passing assets on, and large libraries.
sidebar_position: 6.5
---

The asset library is a folder of ordinary files. This page is about that folder: where it is, what is in it, and how to move it, sync it between your computers, share it with a team or pass single assets on. For using and organising the library in the editor, see [The asset library](./asset-library.md).

## Where the library is {#where}

| Where you run the editor | The library is |
| --- | --- |
| The desktop app | A folder: **Documents › SST Material Forge › Library** to begin with, made the first time something is kept in it. **Settings → Editor → Asset Library** shows the folder in use, opens it (**Show folder**) and changes it (see [Move the library](#move)) |
| A browser | Kept in the browser's own storage, for that browser and site alone. It goes when the site's data is cleared, and there is no folder to open or choose (see [In a browser](#browser)) |

The empty space of a folder in the panel offers **Show in folder**, which opens that folder on disk.

## What the folder holds {#folder}

- **Your files, as they are.** What you keep from the editor is an ordinary file — a `.png`, a `.glb`, a `.sstmfpkg` package, a `.sstmfsl` custom node, a `.sstmftheme` theme, a `.zip` plugin — in the folder you kept it in. Files you put there with a file manager, a script or a sync service are assets as well, whatever folders they are in: what a file is follows from its extension (see [Kinds of asset](../reference/panels/asset-library.md#kinds)).
- **Import settings travel with their file.** An image, model, vector image, font or IES profile saved to the library from a project has its import settings beside it, in a small file of the same name and `.sstmfimport` (`Bricks.png.sstmfimport`), which the library does not list. Renamed, moved, copied or deleted in the editor, the settings file goes with its file. Doing the same with a file manager, take both. Delete the settings file and the asset comes in as **Settings → Import** says.
- **Folder colors travel with the folder.** A folder's color is kept in a small hidden file inside it, `.folder.json`, so a folder copied or synced elsewhere keeps its color.
- **Nothing else is written there.** Thumbnails are kept in the application's own data, not the library's folder, so the folder holds only what you put in it. A file being written is written beside its place and renamed over it when whole, so a library file is never left half written; a leftover from a write cut short is cleared away the next time the folder is read.
- **What is not listed.** Names starting with a dot, names with characters Windows refuses (`< > : " \ | ? *`) and names longer than 120 characters are left out, so a library synced between Windows, macOS and Linux shows the same files on each. Folders deeper than eight levels are not read into, and the library is read up to 5000 files and folders.
- **Size.** A library file up to 512 MB can be read — to add it to a project or picture it — and one up to 1 GB written. On the desktop a package is written into the library a file at a time, never held whole in memory.
- **When changes are seen.** The editor reads the folder when the panel is shown and whenever its window comes back to the front, so files added outside appear as you return to the editor. A theme or a plugin kept from the Settings window shows at once.

## Built-in {#built-in}

The **Built-in** section is the application's own, installed with it and replaced by each new version: never put files of yours there, and never expect to change one. Its pictures are drawn again once for each new version. **Copy to My Library** on any built-in asset puts a copy at the top of your Library to change as your own — a copy of one of Built-in's environment maps too. An EXR or HDR is a texture wherever it is kept, in Built-in or in your Library, and is added to a project as an environment map from its menu.

## Move the library to another folder {#move}

On the desktop, **Settings → Editor → Asset Library → Change…** chooses another folder in the system's dialog — another drive with more room, a folder a sync service keeps, a shared folder (see [Editor settings](../reference/settings/editor.md#library)):

- **An empty folder**, when the library has items: you choose **Move them there** — everything goes with it, and the old folder is removed once empty — or **Leave them** where they are and start an empty library there. A move that fails part way puts everything back where it was.
- **A folder that already holds files** — another library, say — is simply used.
- **Use the default** goes back to Documents › SST Material Forge › Library.

Every window of the editor reads the folder chosen. The choice is kept by the application on that computer, not in any project, and a project keeps its own copy of everything it uses, wherever the library is.

## Use one library on several computers {#several-computers}

- **A synced folder.** Keep the library in a folder a file sync service keeps up to date, and point each computer's **Change…** at it. Each computer draws its own thumbnails, once; a sync that changes files' times has them drawn again.
- **A copy.** Copy the library's folder to the other computer and choose it there with **Change…**, or copy it into that computer's default folder while the editor is closed.
- **Between systems.** The library's names follow the rules of Windows, macOS and Linux at once, so one folder serves all three.

## Share a library with a team {#team}

- **A shared folder.** Everyone points **Change…** at the same folder on a network drive or a shared sync folder. Each person's editor sees what the others add as its window comes back to the front.
- **Agree who changes what.** The editor does not lock the library: two people renaming or moving the same item at once can trip each other up. Folders per person or per project, and one person who tidies the shared folders, keep it simple.
- **Deleting on a network folder.** A deleted item goes to the system's trash where there is one; a network folder may have none. Keep a backup of a shared library as you would of any shared files.
- **Build machines and scripts.** The command line can use a library for one run without changing the editor's: `--library <folder>` or the `SSTMF_LIBRARY` environment variable, with `sstmf library list`, `add` and `remove` (see [Asset library from the command line](../reference/commands/library.md)).
- **Projects stay whole.** Because a project takes its own copy of every asset it uses, a project made from the shared library opens the same for someone who has never seen that library.

## Pass single assets on {#pass-on}

Any library file can be sent on its own — **Show in folder** finds it — and kept by whoever receives it with the Asset Library's own **Import files**, or by dropping it on their Asset Library — or brought straight into a project with **Import files…** in the Explorer. Send its `.sstmfimport` file with it to pass its import settings on: brought into the Asset Library together, they are kept together. From a project:

| To pass on | Use |
| --- | --- |
| A material, subgraph, profile or folder, with what it uses | **Save to Asset Library** in the Explorer, then send the `.sstmfpkg` file — or **Export package…** on its package for the whole package |
| A custom node | **Export node…** in the Explorer, or the export button of its Code panel: a `.sstmfsl` file |
| A theme | **Export theme…** on **Settings → Appearance**: a `.sstmftheme` file. Check its fonts' licenses first (see [Theme the app](./theme-the-app.md)) |
| A plugin | **Save to asset library** on **Settings → Plugins**, where you share a library: the others install it from there. Or, for one you write, **Save as file…**: a `.zip` file |

A package file received can also be added to a project directly, with **Import package…** (see [Saving, opening and exporting](./saving-and-exporting.md)).

## Projects keep their own copies {#copies}

Using an asset copies its file into the project, in full. Nothing in the project points back to the library, so:

- deleting, renaming or moving an asset in the library, or changing its file, leaves every project that used it as it was;
- a project opened where the library is different, empty or gone is complete;
- an asset changed in the library reaches a project only when it is added again.

Linking a project's file to a file on disk, so that it follows changes there, is a separate thing, for files imported from disk in the desktop app — not for assets added from the library (see [Linked files](./images-and-resources.md#linked-files)).

## Large libraries {#large-libraries}

- **Thumbnails** are drawn one at a time, the first time each item is shown, and kept between runs: the first visit to a folder of large EXRs or models takes a moment, the next none. Images are decoded and models drawn away from the editor, which goes on working meanwhile.
- **Models** too large to read for a picture are never read for one (see [Thumbnails](../reference/panels/asset-library.md#thumbnails)): a library of large source scenes costs nothing to browse.
- **Packages** are looked into — to offer their materials, subgraphs and profiles in the fields that choose one — two at a time, away from the editor, and only once each until the file changes.
- **The listing** is read again each time the editor's window comes to the front. A library of thousands of files on a slow network drive takes a moment each time; keep source files you do not use in the editor — layered image files, scans before cleanup — outside the library.
- **Limits.** Eight levels of folders, 5000 files and folders, 512 MB a file read (see [What the folder holds](#folder)).

## In a browser {#browser}

In a browser the library is kept in the browser's storage for that site: it belongs to that browser on that computer, and is cleared with the site's data. There is no folder to show or choose, and a delete cannot be undone. To take assets from a browser's library elsewhere, add them to a project and save the project, or **Export package…** the package they are in.
