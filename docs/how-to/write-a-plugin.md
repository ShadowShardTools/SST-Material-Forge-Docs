---
title: Write a plugin
description: A plugin that adds a command to the editor and changes a material, written in TypeScript in a folder of its own.
---

A plugin adds commands to the editor. It is written in TypeScript, in a folder of its own, and needs no build step and nothing installed. This page makes one that adds a blur after every noise of the open material.

The quickest start is **New…** on the [Plugins page of Settings](../reference/settings/plugins.md#new). It makes the folder, with a small plugin in it to change, and runs it. The rest of this page says what is in there and what a plugin can do. [Example plugins](example-plugins.md) has three whole ones.

Plugins run in the desktop app only, in the editor and [from its command line](../reference/commands/plugins.md). They are a preview: while the editor is in Early Access, what is described here may change.

## The folder {#folder}

Make a folder with two files in it. The first, `plugin.json`, says what the plugin is:

```json
{
  "id": "soften-noise",
  "name": "Soften noise",
  "version": "1.0",
  "author": "Your name",
  "description": "Adds a blur after every 2D Fractal Noise.",
  "api": 1,
  "permissions": ["project"]
}
```

| Name | What it is |
| --- | --- |
| `id` | Small letters, digits and hyphens. Two plugins of one id cannot both be installed |
| `name`, `version`, `author` | Shown to whoever installs it |
| `description` | What it is for. It can be left out |
| `api` | The version of what is described here: 1 |
| `main` | The file it starts in. Left out, it is `main.ts` |
| `permissions` | What it needs beyond adding commands. `project`: to read the open project and change it |

## The code {#code}

The second file, `main.ts`, runs when the plugin starts:

```ts
import { command, edit, log, project } from '@sstmf/plugin';

command('Soften noise', () => {
  const material = project.openMaterial;
  if (!material) return log('Open a material first.');

  return edit('Soften noise', () => {
    for (const noise of material.nodes.ofType('2D Fractal Noise')) {
      const fed = noise.output().to;
      const blur = material.nodes.add('Blur', { radius: 0.02 });
      for (const input of fed) blur.output().wireTo(input);
      noise.output().wireTo(blur.input('In'));
    }
  });
});
```

Other files of the folder are imported as usual: `import { helper } from './helper';`. Types are taken out as the file is read, so TypeScript that makes code of its own, such as `enum`, is refused.

### Checked as you type {#types}

A folder made with **New…** also has `sstmf-plugin.d.ts`, which says in full what a plugin can use, and `tsconfig.json`, by which a code editor reads it. So your code editor completes names, shows what each is for and marks mistakes as you type. The editor never checks types itself: it only takes them out.

For a folder of your own, copy the two files from a new one. The editor renews `sstmf-plugin.d.ts` in a linked folder when it has a newer one, and leaves the rest of the folder alone.

The types of the project's things are in the same module: `import type { ScenePoint } from '@sstmf/plugin'`.

## Running it {#running}

1. In the editor, choose **Plugins → Manage plugins…** and press **Link folder…**.
2. Choose the folder and press **Link and run**.
3. Open a material with a 2D Fractal Noise in it and choose **Plugins → Soften noise**.

Change `radius` in the file and save: the plugin starts over by itself. What it logs, and what goes wrong in it, is in the Console, with the line of your file.

## Reading the project {#reading}

A plugin has a copy of the project, kept up to date as the project changes. So reading it is reading a property: there is nothing to wait for. It holds everything but the heavy data, which is [asked for and waited on](#heavy).

| What | What it gives |
| --- | --- |
| `project.openMaterial` | The material or subgraph that is open, or `null` |
| `project.materials`, `project.subgraphs` | All there are, whatever folder they are in |
| `project.textures`, `project.vectorImages`, `project.fonts`, `project.modelFiles`, `project.luts`, `project.iesProfiles` | The imported files. Their `settings` are their import settings |
| `project.customNodes`, `project.profiles` | A custom node has its `source`; a profile its `target`, `parent`, `inputs` and `outputs` |
| `project.packages` | The packages, each with its `folders`; a folder has `folders`, `materials` and `subgraphs`, and `contents`, which is everything in it |
| `project.openScene`, `project.scenes` | A scene has `cameras`, `environments`, `models`, `lightGroups`, `lights`, `probeVolumes` and `reflectionProbes` |
| `project.renderProfiles` | The render profiles |
| `project.picked` | What is picked in the Explorer or a 3D View |
| `project.pickedNodes` | The nodes picked in the open material |

Everything there is has a `name`, a `kind`, an `id` that stays the same, and `settings`. `exists` says whether it is still there: a thing deleted never turns into another.

An imported file has its type as `mime`, and `linked` and `missing`; a texture its `width` and `height`, a font its `family`, a model file its `format`, a LUT its `size`, an IES profile its `peak` and `lumens`. A plugin is not told where on the disk a file is.

A material has `path`, `nodes`, `inputs`, `groups` and `comments`, and its size and precision in its `settings`: `width`, `height`, `precision` and `shader`, which is `null` where its own profile lights it. A node has `type`, its place `at`, the settings it shows as inputs (`exposed`), and its ports:

- `node.output('Name').to` is the inputs an output is wired to, and `node.input('Name').from` the output an input is wired to. A port goes by the name it shows; `output()` with no name is the first.
- `material.nodes.ofType('Blur')` is the nodes of a type, by the name the node menu gives it.

Settings go by the names the project's file has for them, which are not always the ones Properties shows. The reference lists those of [scenes](../reference/plugins/scenes.md), [files](../reference/plugins/files.md) and [materials](../reference/plugins/materials.md); a node's are in what `log(node)` writes. All a plugin can call is under [What a plugin calls](../reference/plugins/calls.md).

`project.whenChanged(listener)` calls your function with the things that changed, once for each edit, whoever made it. `whenChanged` on a thing is for that one alone.

## Changing it {#changing}

Everything that changes the project is done inside `edit`:

```text
edit('Dim the lights', () => {
  for (const light of project.openScene.lights) light.settings.intensity /= 2;
});
```

The user undoes an edit as one step, by the name you give it. As with any change, undo reaches the project and the open material: one that changes several materials is undone in each. An edit is done whole or not at all: where something in it cannot be done, nothing is, and the error says why. What you change can be read at once, before the edit is over.

| Change | How |
| --- | --- |
| Set something | `thing.settings.name = value`, or several with `thing.set({ … })`. A list or a group of values, such as a position, is set as a whole. A number past its range is brought into it |
| Rename, delete | `thing.name = 'New name'`, `thing.remove()` |
| Keep something of your own with a thing | `thing.kept.set('reviewed', true)`, or `project.kept.set(…)` for the project as a whole. See below |
| Add to a scene | `scene.cameras.add('Close up', { fov: 20 })`, and so for each list of a scene; `thing.duplicate()` copies |
| Make a material | `project.addMaterial('Brick')`, or `folder.materials.add('Brick')` |
| Make a custom node | `project.addCustomNode('Rings', source)` |
| Make a render profile | `project.renderProfiles.add('Dusk', { contrast: 0.2 })` |
| Set how a file is imported | `texture.set({ textureType: 'normal', maxSize: 1024 })` |
| Add a node | `material.nodes.add('Blur', { radius: 0.02 }, [x, y])`. With no place, it is placed by its wires |
| Move a node | `node.at = [x, y]` |
| Wire | `output.wireTo(input)`, or `output.channel('r').wireTo(input)` for one channel; `input.unwire()` |
| Show settings as inputs | `node.exposed = ['radius']` |
| Put a group around nodes | `material.groups.around(nodes, 'Masks', { color: 'blue' })`. A group's and a comment's `name` is what is written on it, and `settings.bounds` where it stands |
| Add a comment | `material.comments.add('Ask before changing', { bounds: { x: 0, y: -200, width: 240, height: 120 } })` |
| Give a material an input | `material.inputs.add('Amount', { type: 'float' })`; `material.nodes.addInput(input)` adds the node that reads it. Its `settings.value` is its default, `settings.current` what the material sets it to |

The function you give `edit` runs at once and cannot wait for anything. `edit` itself gives a promise, kept once the editor has done it: write `await edit(…)`, or return it from your command as above, so that what goes wrong is told.

A material's presets are not told to a plugin so far. The source of a custom node and what a profile holds can be read but not changed, and so can the order of a model file's meshes once a scene keeps settings of them.

## Images, files and models {#heavy}

The contents of files are large, so they are not in the plugin's copy of the project. Ask for them and wait:

| Call | What it gives |
| --- | --- |
| `await file.bytes()` | An imported file as it was imported, as a `Uint8Array` |
| `await texture.pixels(size)` | `width`, `height` and `data`: four numbers for each pixel — red, green, blue and alpha, 0 to 1 — with the top row first, read as its import settings say. `size` is the longer side, 1024 where left out; an image is never made larger. `isLinear` says whether the numbers are light itself, as in OpenEXR files, or encoded for display |
| `await modelFile.geometry()` | `positions` in meters, `normals`, `uvs` (a list of sets), `colors` where it has any, `triangles`, and `parts`: which triangles are of which mesh and material slot |

And what a plugin made is added to the project so. Each is a step of undo of its own, and gives the thing it added:

| Call | What it does |
| --- | --- |
| `await project.importFile('Bark.png', bytes)` | Imports a file, as if it was dropped on the Explorer. Its ending says what it is |
| `await project.addTexture('Dots', { width, height, data })` | Adds pixels as a texture. A `Uint8Array`, 0 to 255, is kept as a PNG; a `Float32Array` as an OpenEXR file, whose numbers are light. What a 2D canvas gives by `getImageData` can be given as it is |
| `await project.addModelFile('Rock', { positions, triangles })` | Adds a model of vertices and triangles, as `geometry()` gives them. Normals left out are calculated |

Each takes a folder last, to put it in: `project.importFile('Bark.png', bytes, folder)`.

Or it takes the place of what a file holds. The file stays the same thing, so what uses it uses the new contents, read by the import settings it has. This is a step of undo of its own too; a linked file is kept in the project from then on:

| Call | What it does |
| --- | --- |
| `await texture.setPixels({ width, height, data })` | Puts other pixels in a texture, kept as `addTexture` keeps them |
| `await modelFile.setGeometry({ positions, triangles })` | Puts another shape in a model file, for one whose `format` is `glb` |
| `await file.replace('Bark.png', bytes)` | Puts another file of the same kind in its place |

For example, a command that adds a texture of random dots:

```text
command('Dots', async () => {
  const size = 256;
  const data = new Uint8Array(size * size * 4);
  for (let at = 0; at < data.length; at += 4) data.set([Math.random() * 255, 0, 0, 255], at);
  await project.addTexture('Dots', { width: size, height: size, data });
});
```

A model file is seen once a scene shows it: `edit('Show it', () => project.openScene.models.add('Rock', { model: file.id }))`.

## What the editor makes {#jobs}

A node's image, a camera's picture and a bake take the editor time. Ask for them and wait. The status bar shows an image or a picture as it is made, with the plugin's name.

| Call | What it gives |
| --- | --- |
| `await node.output('Name').pixels(size)` | What the output gives, as `texture.pixels` does: `size` is the longer side, a multiple of 64 up to 8192, 1024 where left out, in the material's shape. The material's inputs are as they are set, and the material need not be open |
| `await camera.render({ width, height, renderer, samples, light })` | The picture the camera takes, as [Render Image](../reference/panels/3d-view/rendering.md) makes it. What you leave out is as the camera has it. `renderer` is `'raster'` or `'raytraced'`, and `samples` is for ray traced pictures. `light: true` gives the light itself, before exposure and color |
| `await node.bake()` | Nothing: a Model Bake node has its maps once the wait is over |

Pictures are made one after another. Where one cannot be made, the error says why. For example, a command that adds a picture of each camera as a texture:

```text
command('Take pictures', async () => {
  for (const camera of project.openScene.cameras) {
    await project.addTexture(camera.name, await camera.render({ width: 640, height: 360, light: true }));
  }
});
```

## A panel of its own {#panels}

`panel(name, write)` adds a panel, which the Plugins menu opens and you dock like any other. `write` is given the panel and writes its rows from the top down:

```text
panel('Lights', (panel) => {
  for (const light of project.openScene.lights) {
    panel.number(light.name, light.settings.intensity, { min: 0, max: 5000 }, (intensity) => {
      edit('Set a light', () => { light.settings.intensity = intensity; });
    });
  }
});
```

| Row | What it is |
| --- | --- |
| `panel.text(said)` | A paragraph |
| `panel.button(name, press)` | A button |
| `panel.number(name, value, range, change)` | A slider, or a field to type in where `range` has no `min` and `max`. It can also have a `step`, and `whole: true` for whole numbers |
| `panel.checkbox(name, value, change)` | A switch |
| `panel.choice(name, value, choices, change)` | One of a list of names, or of pairs of a value and its name |
| `panel.field(name, value, change)` | A line of text |
| `panel.color(name, value, change)` | A color, `{ r, g, b }` from 0 to 1, as settings have it |
| `panel.picture(name, picture)` | Pixels, as `pixels()` and `render()` give them |
| `panel.section(title, write)` | Rows under a heading that folds them |

You never change a row: write the panel as it should be now, and it is written again when the project changes and after each of its controls. So read what it shows each time, and keep what is the panel's own in a variable outside. Where it shows something else, that you waited for, say, call `refresh()` on what `panel` gave you. A panel nobody looks at is not written.

A slider calls `change` while it is dragged. The edits of one drag are one step of undo, as long as they have the same name and are made before your function waits for anything.

### In Properties {#sections}

`inProperties(kind, title, write)` adds a section under the settings Properties shows for things of a kind, or of a list of kinds: any that the Explorer lists, `'node'` and `'input'`. `write` is given the thing too:

```text
inProperties('light', 'Compared', (panel, light) => {
  const brightest = Math.max(...project.openScene.lights.map((each) => each.settings.intensity));
  panel.text(`${Math.round((light.settings.intensity / brightest) * 100)}% of the brightest`);
});
```

Where `write` writes nothing for a thing, there is no section.

### In the Explorer {#badges}

`badge` says a few words at the end of a thing's row in the Explorer. Your function is asked of each thing of the kinds you name: `true` shows the words, `false` nothing, and text shows that text instead, up to 40 characters.

```text
badge('material', 'Large', (material) => material.nodes.length > 100);
badge('light', 'Brightness', (light) => `${light.settings.intensity}`);
```

It is asked again whenever the project changes, of every thing of the kind, so keep it quick.

## Lines, words and handles over a view {#drawings}

`drawOver('scene', title, write)` draws over a scene in every 3D View that shows it, and `drawOver('node', title, write)` over a node's image in the Node View: to measure, to mark, or to set by hand what is hard to type. It is never in a render or an export. `write` is given the drawing, and the scene or the node:

```text
const ends: ScenePoint[] = [[0, 0, 0], [1, 0, 0]];
drawOver('scene', 'Ruler', (drawing) => {
  drawing.line(ends);
  drawing.label(ends[1], `${Math.hypot(...ends[0].map((each, at) => each - ends[1][at])).toFixed(2)} m`);
  drawing.handle('Start', ends[0], (to) => { ends[0] = to; });
  drawing.handle('End', ends[1], (to) => { ends[1] = to; });
});
```

| Call | What it draws |
| --- | --- |
| `drawing.line(points, { color, width, closed })` | A line from point to point. `width` is in pixels of the screen, `closed` takes it back to where it began |
| `drawing.label(at, said, { color })` | Words beside a point |
| `drawing.handle(name, at, move, { along, color })` | A point to drag. `move` is called with where it is taken, as it moves. With `along` it goes only that way and back: `[0, 1, 0]` is up |

A point of a scene is `[x, y, z]` in meters, as the positions of its things are. A point of an image is `[x, y]` from 0 to 1, from its top left corner. In a scene a handle without `along` goes across the view, at the distance it is.

A drawing is written again as a panel is: after each of its handles, when the project changes, and when you call `refresh()` on what `drawOver` gave you. The edits of one drag are one step of undo. The user hides all of it with **Plugin drawings** in the view's Gizmos menu. What goes wrong in it is said in the Console.

## Values of your own {#kept}

A plugin keeps values of its own in one of two places:

- **With a thing of the project.** `material.kept.set('reviewed', true)` inside an edit, and `material.kept.get('reviewed', false)` to read it. It is saved in the project, copied with the thing and undone as any change is. `project.kept` is for what is of no one thing. No other plugin sees it, and whoever opens the project without your plugin saves it back as it was. Up to 1 MB of each thing. A node keeps nothing: keep it with its material, by the node's `id`.
- **For the user**, whatever project is open: `kept.get(name, otherwise)` and `kept.set(name, value)`, for settings of its own, say. Up to 1 MB in all; it goes when the plugin is removed.

A value is a number, text, `true` or `false`, `null`, or lists and groups of them.

```text
command('Mark as reviewed', ([material]) => edit('Mark as reviewed', () => material.kept.set('reviewed', true)), { on: 'material' });

inProperties('material', 'Review', (panel, material) => {
  if (material.kept.get('reviewed', false)) panel.text('Reviewed');
});
```

## Files {#files}

A plugin never reaches the network, and reaches no file on the disk but those the user gives it, one dialog or drop at a time. So it needs no permission for this:

| Call | What it does |
| --- | --- |
| `importer('csv', run)` | Takes the files the editor does not know by the ending of their names, dropped on the Explorer or chosen in **Import files…**. `run` is given the `file`, with its `name` and `bytes`, and the folder it is for |
| `openFiles('csv', 'txt')` | Asks the user for files with these endings, or any with none given, and gives those they chose |
| `saveFile(name, contents)` | Asks the user where to keep bytes or text, and saves them there. Gives whether they did |

An exporter is a command in the menu of materials that saves a file of the maps the material makes:

```text
command('Save average colors…', async ([material]) => {
  const lines = [];
  for (const map of await material.maps()) {
    const { data } = await map.pixels(64);
    let red = 0;
    for (let at = 0; at < data.length; at += 4) red += data[at] / (data.length / 4);
    lines.push(`${map.name}: ${red.toFixed(3)}`);
  }
  await saveFile(`${material.name}.txt`, lines.join('\n'));
}, { on: 'material' });
```

## Nodes, effects and presets {#brings}

A plugin can bring files for the editor to offer while it runs. They need no permission and no code: put them in these two folders beside `plugin.json`.

| Folder | What it holds |
| --- | --- |
| `nodes` | Custom nodes, one `.sstmfsl` file each (see [Custom node language](../reference/custom-node-language.md)). They are in the node menu under **Custom**, in a group with the plugin's name. [Effects](../reference/custom-nodes/effects.md) and [material shaders](../reference/custom-nodes/material-shaders.md) go here too: they are offered where one is chosen in Properties, under the plugin's name. Using any of them puts a copy in the project, so the project opens without the plugin |
| `export-presets` | Presets for the **Engine** list of the Bake dialog, in `.json` files as a studio writes them (see [Preset files](../reference/studio-pipeline.md#preset-files)) |

Your code can add such a node by its name, as any other: `material.nodes.add('Glow')`. An effect and a material shader go by the names of their files:

```ts
command('Foggy steps', () =>
  edit('Foggy steps', () => {
    project.openMaterial?.set({ shader: { id: 'Steps', settings: {} } });
    project.renderProfiles.add('Foggy', { effects: [{ shader: 'Haze', enabled: true, settings: { Amount: 0.3 } }] });
  }),
);
```

A file that cannot be read, or a node with a mistake in it, is told in the Console. Up to 200 files of each kind are read, each up to 256 KB.

## Commands and windows {#calls}

| Call | What it does |
| --- | --- |
| `command(name, run)` | Adds a command to the Plugins menu. One of the same name takes the place of the one before. The user can [give it a key](../reference/settings/plugins.md#keys), which stays with its name |
| `command(name, run, { on: 'material' })` | Adds it to the right-click menu that things of that `kind` have in the Explorer instead, or, for `'node'`, nodes in the graph. `run` is given a list of those it was asked for. `on` can be a list of kinds |
| `badge(kind, words, is)` | Says something after the names of things in the [Explorer](#badges) |
| `show(thing)` | Picks a thing, as a click on it does, so Properties shows it. A material or a scene is opened, a node with its material. Several go together: `show(...nodes)` |
| `showWindow('Console')` | Brings one of the editor's windows forward, by the name on its tab. `show()` on what `panel` gave you does it for a panel of your own |
| `log(…)` | Writes a line in the Console |

## Sharing it {#sharing}

Press **Save as file…** under the plugin on the Plugins page. It makes one `.zip` file, and whoever you give it to installs it from their own Plugins page. The file has all that is in the folder but `sstmf-plugin.d.ts`, `tsconfig.json`, `node_modules` and what is hidden, with a dot before its name. File names in it are plain letters, digits, spaces and `-_.()+`.

You can also zip the folder yourself, or give out the zip a code host makes of it: what is left out above is left out as it is installed.
