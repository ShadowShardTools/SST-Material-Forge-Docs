---
title: Right-click menus
description: Every entry of the Explorer's right-click menus — on each kind of row in Packages and in Scenes, on the section headings, and on several rows picked together — and what each does.
sidebar_position: 3
---

Right-click a row, or focus it and press the menu key, for what can be done there. Right-clicking a row picks it first, unless it is one of several rows picked: then the menu is theirs (see [Several rows picked](#several-rows)). An entry with an arrow opens a submenu: point at it, or press <kbd>Right</kbd> or <kbd>Enter</kbd> on it. <kbd>Esc</kbd> closes a menu.

Anything made or copied from these menus is picked at once — but a scene, which is shown in the 3D View instead — and most are named at once too: the new row opens its name to type — type it and press <kbd>Enter</kbd>, or <kbd>Esc</kbd> to keep the name it was given. The exceptions are noted below. Every entry that changes the project is one step of undo.

## Section headings {#heading-menus}

| Heading | Entries |
| --- | --- |
| **Scenes** | **New scene** — a scene holding what the 3D View shows now (its models and their materials, its cameras, environments and lights), shown at once in the 3D View last worked in, and named at once. The **+** button does the same |
| **Packages** | **New package** — an empty package, **New Package**, with its own folders. **Import package…** — adds a package file (`.sstmfpkg`) to the project, as a package of its own |

## In Packages {#package-menus}

What a menu offers follows from where the row is. A row that is not a folder offers what its folder offers, so right-clicking a material offers **New** › **Material** beside it, and right-clicking a texture offers **Import files…** into the same folder. Everything that can be made there is in one **New** submenu. The entries come in this order on every row: **New** and importing first, then the row's own — keeping it in the Asset Library, linking, exporting — then **Rename**, **Duplicate** and **Delete**.

| Row | Entries |
| --- | --- |
| A package | **New** with everything its own folders hold, each filed in its folder — **Material**, **Subgraph**, **Shader subgraph**, **Material profile**, **Subgraph profile**, **Custom node**, **Render effect**, **Visual render effect**, **Material shader**, **Shared code**; then **Import files…**, and **Link files…** in the desktop app, each file filed in its kind's folder; then **Export package…**, **Import package…**, **Save to Asset Library**, or **Save to Asset Library as new** and **Update in Asset Library**; then **Rename**, **Delete**. A package lists its own folders only once they hold something, so this is where the first of each kind is made |
| **Materials**, a material, or a folder of your own in Materials | **New** › **Material** or **Folder**; **Import files…** and, in the desktop app, **Link files…**; on a material, **Create variant**; on a material or folder, then **Save to Asset Library** — and on a material **Make picture** and **Export material…** — **Rename** and **Delete** |
| **Subgraphs**, a subgraph, or a folder in Subgraphs | As Materials, with **New** › **Subgraph** and, on a subgraph, **Export subgraph…**. No **Create variant** and no **Make picture** |
| **Shader Subgraphs**, a shader subgraph, or a folder in Shader Subgraphs | As Subgraphs, with **New** › **Shader subgraph** and, on a shader subgraph, **Export shader subgraph…** |
| **Profiles** | **New** › **Material profile** or **Subgraph profile**; **Import files…** and, in the desktop app, **Link files…** |
| **Material Profiles**, or a folder in it | **New** › **Material profile** or **Folder**; **Import files…** and, in the desktop app, **Link files…**; on a folder, then **Save to Asset Library**, **Rename**, **Delete** |
| **Subgraph Profiles**, or a folder in it | **New** › **Subgraph profile** or **Folder**; the rest as above |
| A profile | **New** › **Material profile** or **Subgraph profile** (as its folder) or **Folder**, **Import files…**, **Link files…** (desktop app), **Save to Asset Library**, **Export profile…**, **Rename**, **Duplicate**, **Delete** |
| **Custom Nodes**, or a folder in it | **New** › **Custom node** or **Folder**, **Open Asset Library folder** (desktop app), **Import files…**, **Link files…** (desktop app); on a folder, then **Save to Asset Library**, **Rename**, **Delete** |
| **Render Effects**, or a folder in it | As Custom Nodes, with **New** › **Render effect** or **Visual render effect** |
| **Material Shaders**, or a folder in it | As Custom Nodes, with **New** › **Material shader**, then what to start from |
| **Shared Code**, or a folder in it | As Custom Nodes, with **New** › **Shared code** |
| A custom node, a render effect, a material shader or shared code | What its folder offers, then **Edit source**, **Export node…** (**Export effect…**, **Export shader…**, **Export code…**), **Save to Asset Library** — or, once it is kept there, **Update in Asset Library** and **Remove from Asset Library** — then **Rename**, **Delete** |
| A render effect built from nodes | What its folder offers, then **Save to Asset Library**, **Export effect…**, **Copy as code**, **Rename**, **Delete** |
| **Prefabs**, or a folder in it | **New** › **Folder**; on a folder, then **Save to Asset Library**, **Rename**, **Delete** |
| A prefab | **Place in scene** while a 3D View shows one; **New** › **Folder**; **Save to Asset Library**; **Rename**, **Delete** |
| **Resources** | **Import files…** and, in the desktop app, **Link files…** — files of every kind, each filed in its own folder |
| **Textures**, **Models**, **Fonts**, **Vector Images**, **Color LUTs** or **IES Profiles**, or a folder in one | **New** › **Folder**; **Import files…** and, in the desktop app, **Link files…**; on a folder, then **Save to Asset Library**, **Rename**, **Delete** |
| An imported file | **New** › **Folder**, **Import files…** and **Link files…** as its folder offers them; then **Save to Asset Library**; in the desktop app **Link to file**, or **Keep file in project** for a linked one; then **Rename**, **Delete** |

![The right-click menu of a material, its New submenu open: New, Import files, Create variant, Save to Asset Library, Make picture, Export material, Rename and Delete](/img/guide/explorer/explorer-package-menu.png)

### What each entry does {#package-entries}

| Entry | What it does |
| --- | --- |
| **Export package…** | Writes the package as a file of its own (`.sstmfpkg`), with everything it uses, to hand to someone or use in another project (see [Saving, opening and exporting](../../../how-to/saving-and-exporting.md)) |
| **Import package…** | Asks for a package file and adds it to the project as another package |
| **Save to Asset Library** | Keeps a copy in your [Asset Library](../asset-library.md) for other projects. An imported file is kept as its file. A material, a subgraph, a profile, a render effect built from nodes or a shader subgraph is kept as a file of its own kind while it uses nothing else of the project, and as a package with everything it uses once it does (see [One thing in a file of its own](../../files.md#one-thing)). A package, a prefab or a folder of your own is kept as a package. Not offered on a package's own folders. On something that is in the library already it says **Save to Asset Library as new**, beside **Update in Asset Library** |
| **Create variant** | Makes a [variant](../../../how-to/material-settings-and-presets.md#variants) of the material, listed under it and ready to name: the same graph, set differently in what you set in it |
| **Place in scene** | Places the prefab in the scene the 3D View shows, picks it and frames it (see [Prefabs](../../../concepts/scenes/index.md#prefabs)) |
| **Make picture** | Pictures the material on a sphere, for the windows that choose a material and for the Asset Library once it is saved there (see [Pictures of materials](../../../how-to/asset-library.md#pictures)). Choose it again after changing the material |
| **New** | A submenu of everything that can be made where you right-clicked, each described below |
| **Material** / **Subgraph** | A new graph, **New Material** or **New Subgraph** (numbered if the name is taken), opened in the graph panel at once: a material holds only its Output node, a subgraph an input wired to its Output. Not named at once: double-click it or press <kbd>F2</kbd> to name it |
| **Material profile** / **Subgraph profile** | A profile of your own, filed in **Material Profiles** or **Subgraph Profiles** — or the folder of yours you asked in — and named at once (see [Profile](../../properties/profile.md)) |
| **Custom node** | A new custom node, **New Node**: a small working node to start from. Not named at once. Right-click it for **Edit source** to write it |
| **Shared code** | Code for others to include, **New Code**: two functions to start from (see [Sharing code](../../shader-language/sharing-code.md)) |
| **Visual render effect** | A render effect built from nodes, **New Visual Effect**, opened in the graph panel. Not named at once (see [Building effects from nodes](../../shader-language/visual-graphs.md)) |
| **Shader subgraph** | A piece of render effects built from nodes, **New Shader Subgraph**: an input wired to an output, opened in the graph panel. Not named at once. Such effects, and other shader subgraphs, use it as a node (see [Shader subgraphs](../../../how-to/subgraphs-and-structures.md#shader-subgraphs)) |
| **Open Asset Library folder** | Shows the Asset Library's folder in your system's file browser (desktop app) |
| **Edit source** | Opens the node's code in a [Code](../code.md) panel of its own |
| **Export material…** / **Export subgraph…** / **Export profile…** | Writes it as a file of its own — `.sstmfm`, `.sstmfmsg` or `.sstmfp` — where it uses nothing else of the project, a material with its variants. One that uses anything else — a texture, a subgraph, a profile of yours, a custom node — is written as a package (`.sstmfpkg`) with everything it uses, and a notice says so (see [One thing in a file of its own](../../files.md#one-thing)) |
| **Export node…** | Writes the node's code as a `.sstmfmcn` file |
| **Export effect…** | Writes the render effect's code as a `.sstmfre` file. One built from nodes is written as a `.sstmfvre` file, or as a package with the shader subgraphs and shared code it uses |
| **Export shader subgraph…** | Writes the shader subgraph as a `.sstmfssg` file, or as a package with the shader subgraphs and shared code it uses |
| **Export shader…** | Writes the material shader's code as a `.sstmfsl` file |
| **Export code…** | Writes shared code as a `.sstmfsc` file |
| **Copy as code** | Of a render effect built from nodes: adds a copy written in the shader language beside it, named after it with *code*, and opens it in a Code panel. The shader subgraphs the effect uses are written out in the copy. Not offered on a shader subgraph |
| **Update in Asset Library** | Saves the row in place of the asset it came from, or was saved as, which keeps its folder, tags and notes. A thing that has come to use something else since is written as a package in place of its own file, and the other way round. Asks first where that was changed in the library since. Offered where the asset is there, not as one of a set, in a library that can be changed |
| **Update from Asset Library** | Makes the row, and all it uses, as the library now has it. Offered where the library has a newer version, which the row's note, *newer in library*, says too. One step of undo (see [Update what came from the library](../../../how-to/asset-library.md#newer)) |
| **Update in Asset Library** / **Remove from Asset Library**, on a custom node | A custom node kept in the Asset Library is kept by its name: **Update** writes this node's code over it, **Remove** takes it out of the library. The node in the project stays |
| **Import files…** | Asks for files of any kind the editor reads — images, models, fonts, SVG drawings, `.cube` LUTs, `.ies` profiles, custom nodes (`.sstmfmcn`), render effects (`.sstmfre`, `.sstmfvre`), material shaders (`.sstmfsl`), shared code (`.sstmfsc`), and the files of one material (`.sstmfm`), subgraph (`.sstmfmsg`), profile (`.sstmfp`) or shader subgraph (`.sstmfssg`) — and imports each as what its name says it is, kept inside the project: into the folder right-clicked when that is a folder for its kind (or a folder of yours in one), else into its kind's folder of the same package. A material comes with its variants, and a profile goes into **Material Profiles** or **Subgraph Profiles** by what it is for. Every image comes in as a texture (see [Texture Type](../../../how-to/images-and-resources.md#texture-type)). A file of no kind the editor imports, or a package, is left out and a notice says so. However many you choose, of however many kinds, the import is one step of undo (see [Images and resources](../../../how-to/images-and-resources.md#environment-maps-and-fonts)) |
| **Link files…** | As **Import files…**, but each file is linked to where it is on disk instead of kept in the project (desktop app; see [Linked files](../../../how-to/images-and-resources.md#linked-files)). A custom node, a render effect, a material shader and shared code are text kept in the project, and so is a file of one material, subgraph, profile or shader subgraph: one chosen here is imported as usual |
| **Link to file** / **Keep file in project** | Links an imported file to its file on disk, or puts its file back inside the project. Offered only where the editor knows where the file is |
| **Folder** | A folder of your own, **New Folder**, inside the folder right-clicked (or the one holding the row), named at once. Not offered on a package, Profiles or Resources: folders go inside their folders |
| **Rename** | Opens the row's name to type |
| **Duplicate** | A copy of the profile beside it, named at once. Only profiles are duplicated here |
| **Delete** | Deletes the row — a folder or a package with everything in it. Undo brings it back |

## In Scenes {#scene-menus}

| Row | Entries |
| --- | --- |
| A scene | **Open** — or **Stop using in 3D View** while it is shown; **New camera**, **New environment**, **New model** ▸, **New light** ▸; **Rename**, **Duplicate**, **Reset**; **Delete** (greyed out on the project's last scene) |
| **Cameras** | **New camera**, **New group**, **New folder** |
| A camera | **Look through**, **Move to view**, **Render image…**; **Rename**, **Duplicate**; **Delete** (greyed out on the scene's last camera); **Move to folder** ▸ while Cameras has folders |
| **Focus Point** | **Move to the model’s middle** |
| **Orbit Point** | **Move to model** ▸, listing the scene's models (greyed out while it has none) |
| **Environments** | **New environment**, **New group**, **New folder** |
| An environment | **New environment**; **Rename**, **Duplicate**; **Delete** (greyed out on the scene's last); **Move to folder** ▸ while Environments has folders |
| A group | **New group** (inside it), **Place prefab** ▸, **Ungroup**; for one placed from a prefab, **Select prefab**, **Apply to prefab**, **Reset to prefab**, **Unpack prefab**; **Rename**, **Duplicate**; **Delete**; then as for a thing in a group (below) |
| **Objects** | **New model** ▸, **Place prefab** ▸, **New group**, **New folder** |
| A model | **New model** ▸; **Rename**, **Duplicate**; **Delete**; **Move to folder** ▸ while Objects has folders |
| A mesh | **Select model** |
| **Lights** | **New light group**, **New light** ▸, **New group** |
| A light group | **New light** ▸ (into this group), **New light group**; **Rename**, **Duplicate**; **Delete** |
| A light | **New light** ▸ (into its group), **Move to** ▸ another light group (greyed out while there is no other); **Rename**, **Duplicate**; **Delete** |
| **Light Probes** | **New probe volume**; **Bake light probes**, **New group**; **New folder** |
| A probe volume | **New probe volume**; **Rename**, **Duplicate**; **Delete**; **Move to folder** ▸ while Light Probes has folders |
| **Reflection Probes** | **New reflection probe**; **Bake reflection probes**, **New group**; **New folder** |
| A reflection probe | **New reflection probe**; **Rename**, **Duplicate**; **Delete**; **Move to folder** ▸ while Reflection Probes has folders |
| A scene folder | **Place prefab** ▸ in Objects; **New group** and **New folder**, inside it; **Rename**, **Delete** |
| **Render Profiles** | **New render profile** |
| A render profile | **New render profile**; **Rename**, **Duplicate**; **Delete** |

The menus of a model, a camera, an environment, a light, a probe volume, a reflection probe and a group also have **Group**, **Create prefab** where a prefab can hold it, **Move to group** ▸ while the scene has another group it can go into, and **Take out of group** while it is in one. **Place prefab** is there while the project has a prefab.

![The right-click menu of a scene shown in the 3D View: Stop using in 3D View, New camera, New environment, New model, New light, Rename, Duplicate, Reset and Delete](/img/guide/explorer/explorer-scene-menu.png)

### What each entry does {#scene-entries}

| Entry | What it does |
| --- | --- |
| **Open** | Shows the scene in the 3D View last worked in, and picks it. Double-clicking the scene does the same |
| **Stop using in 3D View** | The 3D View goes back to its own settings, showing no scene of the project |
| **New camera** | A camera standing where the 3D View last worked in does, where that shows the scene — else where the camera in use does — picked and named at once. The view goes on as it was |
| **New environment** | An environment at the defaults, picked and named at once |
| **New model** ▸ | **Custom** — a model whose imported model you choose in its Properties ([Model](../../properties/model.md)) — or **Primitives** ▸ **Sphere**, **Cube**, **Plane**, **Cylinder** or **Torus Knot**. Picked and named at once |
| **New light** ▸ | A **Directional**, **Point**, **Spot** or **Area** light, picked and named at once. From a scene or the Lights heading it goes into the light group the camera in use is lit by alone, or else the first group; from a group or a light, into that group. A scene with no group is given one |
| **New light group** | An empty light group, picked and named at once |
| **New group** | An empty [group](../../../concepts/scenes/index.md#groups) at the scene's middle — in another group, where that one stands — picked and named at once |
| **Group** | A new group around the thing, or around all those picked, at the middle of them, picked and named at once. In the group or the folder they were all in, if they were in one |
| **Ungroup** | Takes the group apart: what it held stays where it stands, in the group that one was in, if any |
| **Create prefab** | Makes a [prefab](../../../concepts/scenes/index.md#prefabs) of the thing, the group or all those picked, in the package of what is picked in Packages. They are the first one placed from it. Not offered for cameras and environments alone, nor for a group that is of a prefab already |
| **Place prefab** ▸ | Places the chosen prefab there, picks it and frames it |
| **Select prefab** | Picks the prefab it was placed from, in Packages |
| **Apply to prefab** | Gives the prefab everything that is different in this one, so every one placed has it. Greyed out while nothing is, or where the prefab would come to hold itself |
| **Reset to prefab** | Puts this one back as the prefab has it. Greyed out while nothing is different |
| **Unpack prefab** | Makes it a plain group, which follows the prefab no more |
| **Move to group** ▸ | Puts the thing in the chosen group, out of its own. It stays where it stands |
| **Take out of group** | Takes the thing out of its group. It stays where it stands |
| **New probe volume** / **New reflection probe** | One more, picked and named at once (see [Probes](../../../concepts/scenes/probes.md)) |
| **Bake light probes** / **Bake reflection probes** | Bakes the scene's probes now |
| **New render profile** | A render profile at the defaults, picked and named at once |
| **Look through** | The 3D View last worked in shows the scene through the camera (see [Looking through a camera](../../../concepts/scenes/cameras.md#looking-through)) |
| **Move to view** | Moves the camera to where the 3D View last worked in stands. Greyed out where that view shows another scene, or the camera stands there already |
| **Render image…** | Renders the camera's picture to a file (see [Render image](../../dialogs/render-image.md)) |
| **Move to the model’s middle** | Puts the camera's focus point back at its default place |
| **Move to model** ▸ | Moves the orbit point to the chosen model, the camera carried with it and turned as it was |
| **Select model** | Picks the model the mesh belongs to |
| **Move to** ▸ | Moves the light into the chosen light group |
| **Move to folder** ▸ | Files the thing in the chosen folder of its heading, or under **None** — the heading itself. The folder it is in now is greyed out |
| **New folder** | A folder, **New Folder**, under the heading or inside the folder right-clicked, named at once (see [Folders](../../../concepts/scenes/index.md#folders)) |
| **Rename** | Opens the row's name to type |
| **Duplicate** | A copy beside the original, picked and named at once. A light group is copied with its lights, a group with all it holds. A duplicated scene keeps its folders and is shown at once in the 3D View last worked in, but is not named at once |
| **Reset** | Puts the scene back as a new one starts: one model (keeping the first model's material), one camera at the defaults (keeping the name of the camera in use), one environment at the defaults (keeping the first one's name), the starting lights, and no folders or groups. Its name stays. One step of undo |
| **Delete** | Deletes the row. A group goes with all it holds; a light group goes with its lights, and a camera lit by it alone is then lit by every light of the scene. A scene folder goes alone: what it held moves up into the folder it was in, or its heading. A scene shown in a 3D View is replaced there by its neighbour |

## Several rows picked {#several-rows}

Right-clicking one of several rows picked opens one menu for all of them: **Group**, where a group can hold one of them, which puts those it can hold in a new one, **Create prefab**, where a prefab can hold one of them, and **Delete *N* items**, where *N* counts those that can be deleted — a row inside a picked folder goes with its folder and is not counted again. When none of them can be deleted, the entry reads **Delete** and is greyed out. See [Picking several rows](./organising.md#picking-several-rows).

![Two materials picked together, their shared right-click menu offering Delete 2 items](/img/guide/explorer/explorer-multiselect.png)
