---
title: Troubleshooting the Explorer
description: Problems met in the Explorer, by what you see — a row that will not move, rename or delete, a greyed-out entry, a missing linked file, a dropped file in an unexpected place, a material that did not go on a model — and what to do about each.
sidebar_position: 7
---

Each heading below is what you see; under it, why, and what to do. Anything done by mistake in the Explorer is taken back by **Edit → Undo** (<kbd>Ctrl</kbd>+<kbd>Z</kbd>).

## The Explorer is gone {#explorer-gone}

It was closed. **Window → Explorer** opens it again; **Window → Reset layout** puts every panel back where it started.

## A section shows only its heading {#section-folded}

It is folded, and stays so the next time the editor opens. Click the heading (**Scenes** or **Packages**) to open it.

## A row will not rename {#will-not-rename}

- It is one of a package's own folders (Materials, Textures…), a scene heading, Render Profiles, a mesh, or a focus or orbit point: these keep their names (see [Renaming](./organising.md#renaming)).
- A scene double-clicked opens instead of renaming: press <kbd>F2</kbd>, or choose **Rename** from its menu.
- An empty name is ignored, and the old one kept.

## Delete is greyed out, or Delete does nothing {#will-not-delete}

What is picked cannot be deleted: a package's own folder, the project's last scene, a scene's last camera or environment, a heading, a mesh, or a focus or orbit point. Make another scene, camera or environment first, then delete the one you wanted gone. With several rows picked, **Delete *N* items** counts only those that can go; the others stay.

## A row will not go where I drag it {#will-not-move}

No line or frame shows where it would land, so it cannot go there:

- In Packages, each thing stays in its own kind's folder: a texture cannot go into Materials, nor a material loose in a package. A package's own folders do not move at all.
- In Scenes, things only go into folders of their own heading, in their own scene; their order under a heading is the order they were made, and dragging does not change it. Lights move between light groups instead. Scenes, light groups and render profiles do not move.
- With several rows dragged together, every one of them must be able to go there.

See [Moving](./organising.md#moving).

## I deleted a folder and its contents went with it — or did not {#folder-contents}

A folder of your own in a package is deleted with everything in it. A folder under a scene's heading is deleted alone, and what it held moves up a level. Undo brings back a deleted package folder with all it held.

## A linked file is marked in the warning color {#missing-file}

The file it is linked to is not where it was — moved, renamed, deleted, or on a drive that is not there now. The resource is kept as it was last read, so the project still works with it; point at the mark for the path it is looked for at. Then:

1. Put the file back where it was: it is found and read again on its own, a moment later.
2. Or use **Find in Folder…** in the notice that lists missing files, to look for each by its name in a folder you choose.
3. Or pick the file and use **Relink…** in its Properties to point it at another file, or **Keep file in project** in its menu to stop it being linked.

See [Linked files](../../../how-to/images-and-resources.md#linked-files).

## There are no Link entries, or no Open Asset Library folder {#desktop-only}

Linking files on disk, and showing the Asset Library's folder, need the desktop app: a browser is never told where a file is.

## A file dropped on the Explorer was not imported {#not-imported}

It is not a kind of file the editor imports — a notice names it. A package file is opened with **Import package…** (in the Packages heading's menu, or **File → Import package…**), not by dropping. A file that is of a kind the editor reads but is damaged is refused with the reason. So is a file of one material, subgraph, profile, effect or shader subgraph that holds another kind of thing than its extension says, or that this editor did not save.

## Export material wrote a package {#exported-as-package}

The material uses something else of the project: a texture, a subgraph, a custom node or a profile of your own. A file of its own cannot hold those, so **Export material…** writes a package (`.sstmfpkg`) with all of them, and a notice says so. The same goes for a subgraph, a profile, a render effect built from nodes and a shader subgraph (see [One thing in a file of its own](../../files.md#one-thing)).

## A dropped file is not in the folder I dropped it on {#dropped-elsewhere}

A package's folders each hold one kind of thing. A file dropped on a folder that is not of its kind, or on the package's own row, goes into its kind's folder of that package: an image dropped on **Fonts** goes into that package's **Textures**. To file it in a folder of your own, drop it on that folder, or drag it there afterwards.

## A material did not go on the model {#material-not-worn}

- Picking or opening a material never changes what a model wears: drag it onto the model in the 3D View, onto the model's row under **Models**, or onto a material field.
- Dropped on the 3D View, it goes on the slot under the pointer: hold <kbd>Shift</kbd> for every slot of that mesh, or drop it on the model's row for the whole model.
- Only materials go on models: a subgraph is refused.

## Dragging several rows onto the graph or the 3D View drops only one {#drag-several-out}

Several rows move together only within the Explorer. Onto the graph, the 3D View or a field, only the row you pressed is used: drop the others one by one.

## A model's row shows Reading meshes… {#reading-meshes}

Its file is being read for its meshes, the first time its row is opened. A large model takes a moment; the meshes appear when it is read.

## The 3D View did not change when I clicked a scene or a camera {#view-did-not-change}

A click picks, for its settings in Properties; it does not change what a view shows. Double-click a scene, or choose **Open**, to show it in the 3D View last worked in, or drag it onto a view. To see through a camera, right-click it and choose **Look through**, or choose it at the foot of the view.

## Something picked in the 3D View is not highlighted in the Explorer {#not-highlighted}

Its row is inside a folded heading, folder or model. The Explorer does not open them for a pick: open the heading to see it highlighted.

## Backspace or Ctrl+D does nothing in the Explorer {#graph-keys-do-nothing}

They are the graph's keys, and do nothing while the Explorer is the panel you are working in, so they never change nodes you cannot see. Delete rows with <kbd>Delete</kbd>; duplicate them with **Duplicate** in their menu. Click in the graph to use its keys there (see [Keys the Explorer leaves to the editor](./keyboard-and-mouse.md#editor-keys)).

## I cannot find something in a large project {#finding-things}

The Explorer has no search. Fold the sections and headings you are not using, file things in folders, and keep one package per set of work. The Asset Library's search finds what you keep there, and a material's path in the Explorer (`Package/Folder/Name`) is what the [command line](../../command-line.md) finds it by.
