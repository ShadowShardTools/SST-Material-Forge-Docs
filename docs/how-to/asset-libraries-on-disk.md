---
title: Asset libraries on disk and shared
description: Where the asset library is kept, what its folder holds, moving it, using one library on several computers or across a team, showing a studio's library beside your own, passing assets on, and large libraries.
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

- **Your files, as they are.** What you keep from the editor is an ordinary file — a `.png`, a `.glb`, a `.sstmfpkg` package, a `.sstmfm` material, a `.sstmfmsg` subgraph, a `.sstmfp` profile, a `.sstmfvre` render effect built from nodes, a `.sstmfssg` shader subgraph, a `.sstmfmcn` custom node, a `.sstmfre` render effect, a `.sstmfsl` material shader, `.sstmfsc` shared code, a `.sstmftheme` theme, a `.zip` plugin — in the folder you kept it in. Files you put there with a file manager, a script or a sync service are assets as well, whatever folders they are in: what a file is follows from its extension, and a `.zip` is an asset only when it holds a plugin (see [Kinds of asset](../reference/panels/asset-library.md#kinds)).
- **Import settings travel with their file.** An image, model, vector image, font or IES profile saved to the library from a project has its import settings beside it, in a small file of the same name and `.sstmfimport` (`Bricks.png.sstmfimport`), which the library does not list. Renamed, moved, copied or deleted in the editor, the settings file goes with its file. Doing the same with a file manager, take both. Delete the settings file and the asset comes in as **Settings → Import** says.
- **Notes travel with their file too.** The tags, author, license, source and notes you write about an asset are in a small file beside it, of the same name and `.sstmfnotes` (`Bricks.png.sstmfnotes`), made once there is something to say. It goes where its file goes, as the settings file does. Which assets you starred, used last and search for is not in the library but with your own settings, so a shared library is not starred for everyone.
- **Pictures made of materials** are in a small file beside their package or their own file, of the same name and `.sstmfpictures` (`Stone.sstmfpkg.sstmfpictures`, `Stone.sstmfm.sstmfpictures`), made by **Make picture** in the panel. A material's own file is text and holds no picture, so the picture it was saved with is kept there too. It goes where its file goes; deleted, the materials show their icons, or the pictures their package was saved with.
- **Folder colors travel with the folder.** A folder's color is kept in a small hidden file inside it, `.folder.json`, so a folder copied or synced elsewhere keeps its color.
- **Nothing else is written there.** Thumbnails of other files are kept in the application's own data, not the library's folder, so the folder holds only what you put in it. A file being written is written beside its place and renamed over it when whole, so a library file is never left half written; a leftover from a write cut short is cleared away the next time the folder is read.
- **What is not listed.** Names starting with a dot, names with characters Windows refuses (`< > : " \ | ? *`) and names longer than 120 characters are left out, so a library synced between Windows, macOS and Linux shows the same files on each. Folders deeper than eight levels are not read into, and the library is read up to 20,000 files and folders, those nearest its top first. When something is left out for either reason, the panel says so.
- **Size.** On the desktop a package may be of any size: it is written into the library, and read from it, a file at a time, never held whole in memory. Any other file may be up to 1 GB.
- **Nothing is written over.** A file saved from the editor never replaces another one unless you chose to replace it: one of the same name is numbered, and where something the panel does not list has the name already, the editor says so.
- **A folder that is not there.** When the folder you chose cannot be reached — its drive unplugged, a network folder not connected — the panel says so, and nothing is saved until it is back. The folder is not made anew somewhere else.
- **When changes are seen.** While the Asset Library is shown, the editor follows the library's folders, and shows what is added, changed or taken away in them a moment after it happens. It also reads them whenever its window comes back to the front, for network drives that do not tell of changes. A folder that was not there is looked for every half a minute. With the panel closed no folder is held open, so a drive with a library on it can be taken out.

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

- **A shared folder.** Everyone points **Change…** at the same folder on a network drive or a shared sync folder. Each person's editor shows what the others add as they add it.
- **A shared library beside your own.** Or keep your own library where it is and show the studio's beside it: **Settings → Editor → Asset Library → Add another library…** (see [Other libraries](#other-libraries)).
- **Agree who changes what.** The editor does not lock the library: two people renaming or moving the same item at once can trip each other up. Folders per person or per project, and one person who tidies the shared folders, keep it simple. Where only a few change it, the others add it as another library, which is read-only unless they say otherwise.
- **Say where things come from.** Write an asset's **License**, **Source** and **Author** in its [details](../reference/panels/asset-library.md#notes): everyone who uses the library reads them, and finds assets by them.
- **Deleting on a network folder.** A deleted item goes to the system's trash where there is one; a network folder may have none. Keep a backup of a shared library as you would of any shared files.
- **Build machines and scripts.** The command line can use a library for one run without changing the editor's: `--library <folder>` or the `SSTMF_LIBRARY` environment variable, with `sstmf library list`, `add` and `remove` (see [Asset library from the command line](../reference/commands/library.md)).
- **Projects stay whole.** Because a project takes its own copy of every asset it uses, a project made from the shared library opens the same for someone who has never seen that library.

## Several libraries at once {#other-libraries}

On the desktop, other libraries can be shown beside your own: a studio's on a shared drive, a client's, a collection on an external disk. **Settings → Editor → Asset Library → Add another library…** asks for its folder; it is then a section of the folder list, under a name you can change (see [Other libraries](../reference/settings/editor.md#other-libraries)).

- **Read-only to begin with.** Its assets are used, starred and copied, and nothing in it can be changed by mistake. Untick **Read-only** to rename, tag, import and delete in it as in your own.
- **Between libraries, things are copied.** Dragging an asset from one library to a folder of another, or **Copy to My Library**, leaves the first as it was. Tags, notes and import settings are copied with it.
- **Everything in the editor sees them.** The custom nodes of another library are in the node menu under its name, and its textures, models and packages are under **Asset Library** where a file, material or profile is chosen.
- **Each is read on its own.** A library whose drive is not connected says so when you open it, and holds up none of the others.
- **They are yours to show.** Which libraries are shown is kept on this computer. Taking one off the list leaves its files as they are. A library cannot be inside another, nor hold it.

## Pass single assets on {#pass-on}

Any library file can be sent on its own — **Show in folder** finds it — and kept by whoever receives it with the Asset Library's own **Import files**, or by dropping it on their Asset Library — or brought straight into a project with **Import files…** in the Explorer. Send its `.sstmfimport` and `.sstmfnotes` files with it to pass its import settings and notes on: brought into the Asset Library together, they are kept together. From a project:

| To pass on | Use |
| --- | --- |
| A material, subgraph or profile | **Export material…**, **Export subgraph…** or **Export profile…** in the Explorer: a `.sstmfm`, `.sstmfmsg` or `.sstmfp` file where it uses nothing else, and a `.sstmfpkg` package with what it uses where it does (see [One thing in a file of its own](../reference/files.md#one-thing)) |
| A folder of yours, or a whole package | **Save to Asset Library** on the folder, then send the `.sstmfpkg` file — or **Export package…** on the package |
| A custom node, a render effect, a material shader or shared code | **Export node…**, **Export effect…**, **Export shader…** or **Export code…** in the Explorer, or the export button of its Code panel: a `.sstmfmcn`, `.sstmfre`, `.sstmfsl` or `.sstmfsc` file |
| A render effect built from nodes, or a shader subgraph | **Export effect…** or **Export shader subgraph…** in the Explorer: a `.sstmfvre` or `.sstmfssg` file, or a package with the shader subgraphs and shared code it uses |
| A theme | **Export theme…** on **Settings → Appearance**: a `.sstmftheme` file. Check its fonts' licenses first (see [Theme the app](./theme-the-app.md)) |
| A plugin | **Save to asset library** on **Settings → Plugins**, where you share a library: the others install it from there. Or, for one you write, **Save as file…**: a `.zip` file |

A package file received can also be added to a project directly, with **Import package…**, and a file of one thing with **Import files…** (see [Saving, opening and exporting](./saving-and-exporting.md)).

## Projects keep their own copies {#copies}

Using an asset copies its file into the project, in full. Nothing in the project points back to the library, so:

- deleting, renaming or moving an asset in the library, or changing its file, leaves every project that used it as it was;
- a project opened where the library is different, empty or gone is complete;
- an asset changed in the library reaches a project only when it is added again.

Linking a project's file to a file on disk, so that it follows changes there, is a separate thing, for files imported from disk in the desktop app — not for assets added from the library (see [Linked files](./images-and-resources.md#linked-files)).

## Large libraries {#large-libraries}

- **Thumbnails** are drawn one at a time, for the items in sight, and kept between runs: the first visit to a folder of large EXRs or models takes a moment, the next none. Images are decoded and models drawn away from the editor, which goes on working meanwhile.
- **Models** too large to read for a picture are never read for one (see [Thumbnails](../reference/panels/asset-library.md#thumbnails)): a library of large source scenes costs nothing to browse.
- **Packages**, and the files of one material, subgraph or profile, are looked into — to offer their materials, subgraphs and profiles in the fields that choose one — two at a time, away from the editor, and only once each until the file changes. On the desktop only the list of what a package holds is read, not the textures and models in it.
- **The listing** is read again when something in the library changes, and each time the editor's window comes to the front. A library of thousands of files on a slow network drive takes a moment each time; keep source files you do not use in the editor — layered image files, scans before cleanup — outside the library.
- **Limits.** Eight levels of folders, 20,000 files and folders, 1 GB a file other than a package (see [What the folder holds](#folder)).

## In a browser {#browser}

In a browser the library is kept in the browser's storage for that site: it belongs to that browser on that computer, and is cleared with the site's data. There is no folder to show or choose, and a delete cannot be undone. To take assets from a browser's library elsewhere, add them to a project and save the project, or **Export package…** the package they are in.
