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
  "permissions": {
    "change-project": "Adds the blur, and wires it in."
  }
}
```

| Name | What it is |
| --- | --- |
| `id` | Small letters, digits and hyphens. Two plugins of one id cannot both be installed |
| `name`, `version`, `author` | Shown to whoever installs it |
| `description` | What it is for. It can be left out |
| `api` | The version of what is described here: 1 |
| `editor` | The first version of the editor it works in, such as `"2027.1"`: an older one says so and does not run it. Left out, any will do |
| `waits` | `true` for a plugin that adds only commands, tools and importers: it starts when one of them is first used, not with the editor, so it costs nothing until then (see [Waiting](#waiting)) |
| `main` | The file it starts in. Left out, it is `main.ts` |
| `permissions` | What it needs beyond adding commands, each with why. Whoever installs it reads your words, so say what it is for. `read-project`: to read the open project. `change-project`: to change it, and read it. `wgsl`: to bring render effects written in WGSL (see [Nodes, effects and presets](#brings)) |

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

Change `radius` in the file and save: the plugin starts over by itself, as it does for any file it uses, and not for the others in the folder. What it logs, and what goes wrong in it, is in the Console, with the line of your file.

## Reading the project {#reading}

A plugin has a copy of the project, kept up to date as the project changes. So reading it is reading a property: there is nothing to wait for. It holds everything but the heavy data, which is [asked for and waited on](#heavy).

| What | What it gives |
| --- | --- |
| `project.openMaterial` | The material or subgraph that is open, or `null` |
| `project.materials`, `project.subgraphs` | All there are, whatever folder they are in |
| `project.shaderSubgraphs` | The [shader subgraphs](./subgraphs-and-structures.md#shader-subgraphs). They are built in the editor's graph: a plugin can list, name and remove them |
| `project.textures`, `project.vectorImages`, `project.fonts`, `project.modelFiles`, `project.luts`, `project.iesProfiles` | The imported files. Their `settings` are their import settings |
| `project.customNodes`, `project.renderEffects`, `project.materialShaders`, `project.sharedCode`, `project.profiles` | A custom node, a render effect, a material shader and shared code each have their `source`; a profile its `target`, the `inputs` and `outputs` it adds, and in its `settings` the `parent` it is under, `'shader'` for a profile of a material shader, which is then its `shader` |
| `project.packages` | The packages, each with its `folders`; a folder has `folders`, `materials`, `subgraphs` and `shaderSubgraphs`, and `contents`, which is everything in it |
| `project.openScene`, `project.scenes` | A scene has `cameras`, `environments`, `models`, `lightGroups`, `lights`, `probeVolumes`, `reflectionProbes` and `groups`. A model, camera, light, probe volume, reflection probe or group is put in a group by its setting `inGroup`: the group's `id`, or `null` for none |
| `project.renderProfiles` | The render profiles |
| `project.picked` | What is picked in the Explorer or a 3D View |
| `project.pickedNodes` | The nodes picked in the open material |

Everything there is has a `name`, a `kind`, an `id` that stays the same, and `settings`. `exists` says whether it is still there: a thing deleted never turns into another.

An imported file has its type as `mime`, and `linked` and `missing`; a texture its `width` and `height`, a font its `family`, a model file its `format`, a LUT its `size`, an IES profile its `peak` and `lumens`. A plugin is not told where on the disk a file is.

A material has `path`, `nodes`, `inputs`, `presets`, `groups` and `comments`, the `preset` applied last, and its size and precision in its `settings`: `width`, `height`, `precision` and `shader`, which is `null` where its own profile lights it. Its `variantOf` is the material it is a [variant](./material-settings-and-presets.md#variants) of, or `null`, and its `variants` are those made from it. A variant's nodes, wires and inputs can be read, and are changed in the material it is made from; an input's `settings.current` is the variant's own. A node has `type`, its place `at`, the settings it shows as inputs (`exposed`), and its ports:

- `node.output('Name').to` is the inputs an output is wired to, and `node.input('Name').from` the output an input is wired to. A port goes by the name it shows; `output()` with no name is the first.
- `material.nodes.ofType('Blur')` is the nodes of a type, by the name the node menu gives it.

Settings go by the names the project's file has for them, which are not always the ones Properties shows. The reference lists those of [scenes](../reference/plugins/scenes.md), [files](../reference/plugins/files.md) and [materials](../reference/plugins/materials.md); a node's are in what `log(node)` writes. All a plugin can call is under [What a plugin calls](../reference/plugins/calls.md).

`project.whenChanged(listener)` calls your function with the things that changed, once for each edit, and with who made it: `'user'`, `'me'` for your own plugin, or `'plugin'` for another. A listener that edits should answer the user alone, or two plugins could answer each other without end: `project.whenChanged((things, by) => { if (by === 'user') … })`. `whenChanged` on a thing is for that one alone, and is told only who.

## Changing it {#changing}

Everything that changes the project is done inside `edit`:

```text
edit('Dim the lights', () => {
  for (const light of project.openScene.lights) light.settings.intensity /= 2;
});
```

The user undoes an edit as one step, by the name you give it. All the edits of one command are one step too, with the name of the first, however long it waits between them; so are those of a file imported or a button of a panel. As with any change, undo reaches the project and the open material: one that changes several materials is undone in each. An edit is done whole or not at all: where something in it cannot be done, nothing is, and the error says why. What you change can be read at once, before the edit is over.

| Change | How |
| --- | --- |
| Set something | `thing.settings.name = value`, or several with `thing.set({ … })`. A list or a group of values, such as a position, is set as a whole. A number past its range is brought into it |
| Rename, delete | `thing.name = 'New name'`, `thing.remove()` |
| Keep something of your own with a thing | `thing.kept.set('reviewed', true)`, or `project.kept.set(…)` for the project as a whole. See below |
| Add to a scene | `scene.cameras.add('Close up', { fov: 20 })`, and so for each list of a scene; `thing.duplicate()` copies |
| Make a material | `project.addMaterial('Brick')`, or `folder.materials.add('Brick')` |
| Make a custom node | `project.addCustomNode('Rings', source)` |
| Change one, compiled anew with every node made of it | `node.source = node.source.replaceAll('0.5', '0.25')` |
| Make a render profile | `project.renderProfiles.add('Dusk', { contrast: 0.2 })` |
| Set how a file is imported | `texture.set({ textureType: 'normal', maxSize: 1024 })` |
| Add a node | `material.nodes.add('Blur', { radius: 0.02 }, [x, y])`. With no place, it is placed by its wires |
| Move a node | `node.at = [x, y]` |
| Wire | `output.wireTo(input)`, or `output.channel('r').wireTo(input)` for one channel; `input.unwire()` |
| Show settings as inputs | `node.exposed = ['radius']` |
| Put a group around nodes | `material.groups.around(nodes, 'Masks', { color: 'blue' })`. A group's and a comment's `name` is what is written on it, and `settings.bounds` where it stands |
| Add a comment | `material.comments.add('Ask before changing', { bounds: { x: 0, y: -200, width: 240, height: 120 } })` |
| Give a material an input | `material.inputs.add('Amount', { type: 'float' })`; `material.nodes.addInput(input)` adds the node that reads it. Its `settings.value` is its default, `settings.current` what the material sets it to |
| Save a preset | `material.presets.add('Wet')` keeps what the inputs are set to now. `preset.settings.inputs` is what it holds: a value for each input, by the input's `id` |
| Apply a preset | `preset.apply()` sets the inputs to what it holds, and any it does not name to their defaults |
| Make a variant | `material.addVariant('Worn')`, then `variant.inputs.find(({ name }) => name === 'Wear')?.set({ current: 0.9 })`. `current: null` follows the material again |
| Make a profile | `project.addProfile('Terrain', { parent: 'openpbr' })`, then `profile.outputs.add('Wetness', { type: 'float' })`. One under `'subgraph'` can have `inputs` too |

The function you give `edit` runs at once and cannot wait for anything. `edit` itself gives a promise, kept once the editor has done it: write `await edit(…)`, or return it from your command as above, so that what goes wrong is told.

The order of a model file's meshes can be read but not changed once a scene keeps settings of them.

## Settings of a command {#command-settings}

A command that needs to know something first says so, and the editor asks the user in a [dialog](../reference/dialogs/plugin-command.md) before it runs:

```text
command('Scatter copies', (settings) => {
  for (let at = 0; at < settings.count; at += 1) log(settings.prefix, at);
}, {
  about: 'Adds copies of the picked model around it.',
  settings: {
    count: { value: 10, min: 1, max: 500, whole: true, label: 'How many' },
    prefix: { value: 'Copy' },
    along: { value: 'floor', choices: [['floor', 'The floor'], ['walls', 'The walls']] },
    keepSize: { value: true },
  },
});
```

What a setting starts as says what kind it is: a number, text, `true` or `false`, or a color. A number can have `min`, `max`, `step` and `whole`; text with `choices` is one of a list. `label` is what the user reads, where the name in your code will not do. Your function gets what the user set by the same names — after the things, for a command [in things' own menus](#calls) — and TypeScript knows the type of each. The dialog starts with what was set last. From a [command line](../reference/commands/plugins.md) they are given as `--set count=200`.

### Settings of the plugin {#own-settings}

`settings` gives the plugin itself settings, which the user finds under it on the [Plugins page](../reference/settings/plugins.md#own-settings) and which are kept from one start to the next. They are written as a command's are:

```text
const mine = settings({ unit: { value: 'm', choices: ['m', 'cm'], label: 'Lengths in' } });
command('Say the unit', () => log(mine.values.unit));
mine.whenChanged(() => log('Set to', mine.values.unit));
```

## A long command {#long}

What takes longer than a moment is shown in the bar at the bottom of the window, with the plugin's name and **Cancel**. Say how far it is with `progress(done, total)`:

```text
command('Take every picture', async () => {
  const { cameras } = project.openScene;
  for (const [at, camera] of [...cameras].entries()) {
    progress(at, cameras.length);
    await project.addTexture(camera.name, await camera.render());
  }
});
```

**Cancel** needs nothing of you: whatever your command asks of the editor next is refused, which ends it there, and what it has changed so far stays as one step of undo. A command that asks for nothing and goes on for three more seconds has its plugin started over. The same happens to a command still running as the user opens another project, so it never goes on in a project it was not run in.

## Images, files and models {#heavy}

The contents of files are large, so they are not in the plugin's copy of the project. Ask for them and wait:

| Call | What it gives |
| --- | --- |
| `await file.bytes()` | An imported file as it was imported, as a `Uint8Array` |
| `await texture.pixels(size)` | `width`, `height` and `data`: four numbers for each pixel — red, green, blue and alpha, 0 to 1 — with the top row first, read as its import settings say. `size` is the longer side, 1024 where left out; an image is never made larger. `isLinear` says whether the numbers are light itself, as in OpenEXR files, or encoded for display |
| `await modelFile.geometry()` | `positions` in meters, `normals`, `uvs` (a list of sets), `colors` where it has any, `triangles`, and `parts`: which triangles are of which mesh and material slot |

And what a plugin made is added to the project so. Each is a step of undo, or part of the command's, and gives the thing it added:

| Call | What it does |
| --- | --- |
| `await project.importFile('Bark.png', bytes)` | Imports a file, as if it was dropped on the Explorer. Its ending says what it is |
| `await project.addTexture('Dots', { width, height, data })` | Adds pixels as a texture. A `Uint8Array`, 0 to 255, is kept as a PNG; a `Float32Array` as an OpenEXR file, whose numbers are light. What a 2D canvas gives by `getImageData` can be given as it is |
| `await project.addModelFile('Rock', { positions, triangles })` | Adds a model of vertices and triangles, as `geometry()` gives them, or as [shapes](#shapes) do. Normals left out are calculated |

Each takes a folder last, to put it in: `project.importFile('Bark.png', bytes, folder)`.

Or it takes the place of what a file holds. The file stays the same thing, so what uses it uses the new contents, read by the import settings it has. This is a step of undo in the same way; a linked file is kept in the project from then on:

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

## Shapes made in code {#shapes}

`shapes` makes models without working out each vertex. A shape is made in meters, Y up, about the origin, and `model()` gives the arrays `addModelFile` and `setGeometry` take:

```text
import { command, project, shapes } from '@sstmf/plugin';

command('Table', async () => {
  const top = shapes.box(1.6, 0.05, 0.9).bevelled(0.01, { steps: 3 }).moved(0, 0.725, 0).inSlot('Wood');
  const leg = shapes.cylinder(0.03, 0.7, { topRadius: 0.04 }).inSlot('Steel');
  const legs = [-0.7, 0.7].flatMap((x) => [-0.35, 0.35].map((z) => leg.moved(x, 0.35, z)));
  await project.addModelFile('Table', top.joined(...legs).model());
});
```

| Call | What it makes |
| --- | --- |
| `shapes.box(width, height, depth)` | A box |
| `shapes.plane(width, depth, { parts })` | A flat sheet that faces up, in as many faces as `parts` says |
| `shapes.cylinder(radius, height, { sides, topRadius, open })` | A cylinder that stands up; a cone where `topRadius` is 0 |
| `shapes.sphere(radius, { sides, rings })` | A sphere |
| `shapes.tube(points, radius, { sides, pieces, closed })` | A tube along a smooth curve through points |
| `shapes.extruded(outline, depth, { holes })` | A flat outline, a list of `[x, y]`, given a depth |
| `shapes.from(await modelFile.geometry())` | The shape of a model in the project |

And what is done with one. Nothing changes a shape: each call gives a new one, so one can be used many times.

| Call | What it gives |
| --- | --- |
| `moved(x, y, z)`, `turned(x, y, z)`, `scaled(x, y, z)` | The shape elsewhere, turned in degrees, or larger |
| `joined(…)` | Several shapes as one, each as it is |
| `united(other)`, `cutBy(other)`, `sharedWith(other)` | All that two shapes take up, the first without the second, or what both take up, as one closed surface |
| `bevelled(width, { steps, sharpAbove })` | Its sharp edges cut off, or rounded with more `steps` |
| `welded(distance)`, `smoothed(degrees)` | Points near each other made one; faces that meet at `degrees` or less lit as round |
| `uvFromSides(size)` | UVs laid out anew from the side each face looks to, an image `size` meters wide |
| `inSlot(name)`, `inMesh(name)` | Its faces in a material slot, or in a mesh |

Two shapes to be united, cut or shared have to be closed, with no edge open. All but `shapes.plane` and an `open` cylinder are. A hole through a box, for example, is `shapes.box(1).cutBy(shapes.cylinder(0.3, 2))`: the faces the cut makes keep the material slot of what cut them. The page [Shapes](../reference/plugins/shapes.md) has every setting.

## Models with settings {#makers}

A command makes a model once. `modelMaker` adds a kind of model with settings of its own, which stay with it:

```text
import { modelMaker, shapes } from '@sstmf/plugin';

modelMaker('Staircase', {
  steps: { value: 12, min: 2, max: 60, whole: true },
  width: { value: 1, min: 0.5, max: 4 },
  rise: { value: 0.17, min: 0.1, max: 0.25 },
}, ({ steps, width, rise }) => {
  const step = (at: number) => shapes.box(width, rise * (at + 1), 0.28).moved(0, (rise * (at + 1)) / 2, at * -0.28);
  return shapes.joined(step(0), ...Array.from({ length: steps - 1 }, (_, at) => step(at + 1)));
}, { about: 'A straight flight of steps' });
```

The user finds **Staircase** in the **New** menu of a package and of its Models folder, and in **New model** of a scene. Its settings are in [Properties](../reference/properties/model-import.md#making), and the function is run for each change, with a drag as one step of undo. While it works on one value, the values the user drags past are left out. The settings are written as those of a [command](#command-settings) are.

It needs no permission: it is given numbers and gives a shape. A plugin that `waits` can add makers. The project keeps the shape beside the settings, so it opens without the plugin, and nothing is made again until the user changes a setting. A command can add one too, with the permission to change the project: `const stairs = modelMaker(…); await stairs.add({ steps: 20 })`.

## What the editor makes {#jobs}

A node's image, a camera's picture and a bake take the editor time. Ask for them and wait. The status bar shows an image or a picture as it is made, with the plugin's name.

| Call | What it gives |
| --- | --- |
| `await node.output('Name').pixels(size)` | What the output gives, as `texture.pixels` does: `size` is the longer side, a multiple of 64 up to 8192, 1024 where left out, in the material's shape. The material's inputs are as they are set, and the material need not be open |
| `await camera.render({ width, height, renderer, samples, light })` | The picture the camera takes, as [Render Image](../reference/panels/3d-view/rendering.md) makes it. What you leave out is as the camera has it. `renderer` is `'raster'` or `'raytraced'`, and `samples` is for ray traced pictures. `light: true` gives the light itself, before exposure and color |
| `await node.bake()` | Nothing: a Model Bake node has its maps once the wait is over |
| `await material.export({ engine, size, format, normals, quality, presets })` | The material's maps as finished files, each with its `name` and `bytes`, as the [Bake dialog](../reference/dialogs/bake.md) makes them. `engine` is `'godot'`, `'gltf'` or another of those `await enginePresets()` gives, a studio's own and your plugin's among them; left out, every map is a file of its own. `size` is 2048 where left out. `presets` makes the files of each preset given |

Pictures are made one after another. Where one cannot be made, the error says why. For example, a command that adds a picture of each camera as a texture:

```text
command('Take pictures', async () => {
  for (const camera of project.openScene.cameras) {
    await project.addTexture(camera.name, await camera.render({ width: 640, height: 360, light: true }));
  }
});
```

## When the editor has done something {#done}

`whenDone` runs a function of yours each time the editor has done one of these, whoever asked for it:

| What | What the function is given |
| --- | --- |
| `'save'` | `file`, the name of the project's file |
| `'export'` | The `material` and the names of the `files`. `node` is the node, where the output of one was saved |
| `'bake'` | The Model Bake `node`, and the `material` it is in |
| `'render'` | The `camera`, the name of the `file`, and its `width` and `height` |

```text
whenDone('export', ({ material, files }) => {
  edit('Note the export', () => material.kept.set('exported', files.length));
});
```

- Only what went well is told: not what was stopped, or could not be done.
- You are told file names, never the folders they are in.
- What goes wrong in your function is written in the Console. The save or the export is done by then, and stays so.
- You are not told of a bake your plugin asked for itself.
- `whenDone` gives back a function that ends it.

The plugin needs the permission `read-project`, and has to be running: [one that waits](#waiting) cannot use it.

## A panel of its own {#panels}

`panel(name, write)` adds a panel, which the Plugins menu opens and you dock like any other. `write` is given the panel and writes its rows from the top down:

```text
panel('Lights', (panel) => {
  for (const light of project.openScene.lights) {
    const set = (intensity: number) => edit('Set a light', () => { light.settings.intensity = intensity; });
    panel.number(light.name, light.settings.intensity, set, { min: 0, max: 5000 });
  }
});
```

| Row | What it is |
| --- | --- |
| `panel.text(said)` | A paragraph |
| `panel.info(name, said)` | A name and what is so of it, to read |
| `panel.button(name, press)` | A button |
| `panel.buttons([{ name, press }, …], { name })` | Several buttons side by side, beside what they are for |
| `panel.number(name, value, change)` | A slider with `{ min, max }`, a field to type in without. It can also have a `step`, `whole: true` for whole numbers, and `logarithmic: true` where small numbers need the room |
| `panel.point(name, value, change)` | Three numbers, `[x, y, z]`: a place or a size, or a turn in degrees with `isTurn: true` |
| `panel.checkbox(name, value, change)` | A switch |
| `panel.choice(name, value, choices, change)` | One of a list of names. In place of a name, `[value, name, tip]` says what a choice is called and what it does |
| `panel.field(name, value, change)` | A line of text |
| `panel.color(name, value, change)` | A color, `{ r, g, b }` from 0 to 1, as settings have it |
| `panel.picture(name, picture, { press })` | Pixels, as `pixels()` and `render()` give them. `press` is called with the point pressed, `[x, y]` from 0 to 1 |
| `panel.pictures(name, value, choices, change)` | One of several `{ value, name, picture }`, chosen by how they look |
| `panel.section(title, write)` | Rows under a heading that folds them |
| `panel.under(write)` | Rows set in a step, that belong to the one before them |

How a row looks comes last, and all of it can be left out:

| Look | What it does |
| --- | --- |
| `tip` | What is said while the pointer rests on the row |
| `start` | What the value starts as. While it is something else, a button beside the name puts it back |
| `isDisabled` | `true` shows the row, and does not let it be changed |
| `spoken` | What the control is called where it is read aloud, if its name says too little on its own |
| `icon` | For a button: one of the editor's icons by [its name](../reference/plugins/sheets.md), or a small picture of your own |
| `isOn` | For a button that turns something on and off: whether it is on |

You never change a row: write the panel as it should be now, and it is written again when the project changes, and after all that the user has the plugin do: a control of the panel, a command, a tool. So read what it shows each time, and keep what is the panel's own in a variable outside. Where it shows something else, that you waited for, say, call `refresh()` on what `panel` gave you. A panel nobody looks at is not written.

A slider calls `change` while it is dragged. The edits of one drag are one step of undo.

### Rows for settings {#setting-rows}

Where several rows show the settings of one thing, `panel.of(settings, change)` gives a writer that names each setting once. It reads the value, and gives `change` what the user changed:

```text
panel('Sun', (panel) => {
  const sun = project.openScene.lights[0];
  const rows = panel.of(sun.settings, (changed) => edit('Set the sun', () => Object.assign(sun.settings, changed)), {
    ranges: { intensity: [0, 100_000] },
  });
  rows.number('intensity', 'Intensity', { step: 100 });
  rows.color('tint', 'Tint');
  rows.checkbox('castShadows', 'Shadows');
  if (sun.settings.castShadows) rows.under(() => rows.number('radius', 'Softness'));
});
```

The third argument is for what is known of the settings: `ranges`, from what to what each number goes, and `start`, what each starts as. Most of the editor's own Properties are written this way, so yours look and work as they do.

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

A drawing is written again as a panel is: after each of its handles or anything else the user has the plugin do, when the project changes, and when you call `refresh()` on what `drawOver` gave you. The edits of one drag are one step of undo. The user hides all of it with **Plugin drawings** in the view's Gizmos menu. What goes wrong in it is said in the Console.

## A tool in the 3D View {#tools}

`sceneTool(name, tool)` adds a button beside Move, Rotate and Scale. While it is the tool in use, what the user presses and drags in the view goes to it:

```text
sceneTool('Hang lamps', {
  icon: 'light',
  about: 'Puts a lamp where you press, 20 cm off the surface',
  press: ({ scene, at, facing }) =>
    edit('Hang a lamp', () => {
      const [x, y, z] = at;
      scene.lightGroups[0].lights.add('Lamp', { kind: 'point', position: [x + facing[0] * 0.2, y + facing[1] * 0.2, z + facing[2] * 0.2] });
    }),
});
```

| What | When it is called |
| --- | --- |
| `press(point)` | The pointer is pressed on a model, or on the ground where no model is under it |
| `move(point)` | It is moved, pressed still. Can be left out |
| `release()` | It is let go. Can be left out |

A `point` has the `scene`, the `model` under the pointer or `null` for the ground, `at` on its surface, `facing`, the way the surface faces there, and whether `shift` and `ctrl` are held. The ground is the plane at height 0.

- All a tool changes from a press to letting go is one step of undo.
- Each call is waited for before the next. What the pointer does meanwhile is not lost: it is told after.
- A press beside the scene turns the view, and so does any drag with <kbd>Alt</kbd> held. <kbd>Esc</kbd> puts the tool away, and so does pressing its button again.
- `icon` is one of [the editor's icons](../reference/plugins/sheets.md#buttonlook), and `about` is said as the pointer rests on the button.

To show what the tool would do, [draw it over the view](#drawings). A plugin has at most 10 tools.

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
| `chooseFolder()` | Asks the user for a folder to write in, and gives it, or `null`. `folder.save('maps/wood.png', contents)` writes a file in it, as many as you like, in place of one there of that name. What else is in the folder you do not see |
| `pictureFile(picture, format, options)` | Makes a file of pixels, in any format the [Bake dialog](../reference/dialogs/bake.md) writes: `'png8'`, `'png16'`, `'exr16'`, `'tga'`, `'jpeg'`, `'dds-bc7'`… Gives its `bytes` and the `ending` for its name. `holds: 'data'` or `'normals'` writes the numbers as they are, `channels` is 1, 3 or 4, and `quality` 0 to 1 |
| `ownFile(path)` | A file of your plugin's own folder, a table or a picture you ship with it: its `name` and `bytes` |
| `readPicture(file, size)` | The pixels of a picture file, as `texture.pixels` gives them: `await readPicture(await ownFile('stamps/leaf.png'))` |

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

For the files an engine reads, `material.export` packs and names them as the Bake dialog does:

```text
command('Send to the game…', async (materials) => {
  const folder = await chooseFolder();
  if (!folder) return;
  for (const material of materials) {
    for (const { name, bytes } of await material.export({ engine: 'godot', size: 1024 })) await folder.save(`${material.name}/${name}`, bytes);
  }
}, { on: 'material' });
```

Or take the maps one by one, and write each as you like:

```text
command('Export for the archive…', async (materials) => {
  const folder = await chooseFolder();
  if (!folder) return;
  for (const material of materials) {
    for (const map of await material.maps()) {
      const { ending, bytes } = await pictureFile(await map.pixels(2048), 'png16', { holds: map.isColor ? 'color' : 'data', channels: map.values });
      await folder.save(`${material.name}/${map.name}.${ending}`, bytes);
    }
  }
}, { on: 'material' });
```

Where several plugins import files of one ending, the user is asked which should.

### Code in WebAssembly {#webassembly}

Code written in another language, or made to be fast, runs in a plugin as WebAssembly. Put the `.wasm` file in your folder and start it from its bytes:

```text
const { bytes } = await ownFile('simplify.wasm');
const { instance } = await WebAssembly.instantiate(bytes);
const twice = instance.exports.twice as (of: number) => number;
command('Try it', () => log(twice(21)));
```

It has what your plugin has and no more: no network, no files, no graphics card, and one thread. Its memory counts as the plugin's, 2 GB in all. Loading by an address, as `WebAssembly.instantiateStreaming(fetch(…))` does, is refused. A tool that makes a script beside the `.wasm` file has to be told to take the bytes from you.

## Nodes, effects and presets {#brings}

A plugin can bring files for the editor to offer while it runs. They need no code, and but for WGSL no permission: put them in these two folders beside `plugin.json`.

| Folder | What it holds |
| --- | --- |
| `code` | What is written in the editor's own language, a file for each: custom nodes in `.sstmfmcn` files, [render effects](../reference/shader-language/render-effects.md) in `.sstmfre` files and [material shaders](../reference/shader-language/material-shaders.md) in `.sstmfsl` files, and the [code they share](../reference/shader-language/sharing-code.md) in `.sstmfsc` files. Nodes are in the node menu under **Custom**, in a group with the plugin's name; effects and shaders are offered where one is chosen in Properties, under the plugin's name. Using any of them puts a copy in the project, with the shared code it includes, so the project opens without the plugin. A render effect [written in WGSL](../reference/shader-language/render-effects.md#wgsl) can be a `.wgsl` file here, and needs the permission `wgsl` |
| `export-presets` | Presets for the **Engine** list of the Bake dialog, in `.json` files as a studio writes them (see [Preset files](../reference/studio-pipeline.md#preset-files)) |

Your code can add such a node by its name, as any other: `material.nodes.add('Glow')`. A render effect and a material shader go by the names of their files:

```ts
command('Foggy steps', () =>
  edit('Foggy steps', () => {
    const stepped = project.addProfile('Stepped', { parent: 'shader', shader: 'Steps' });
    for (const output of project.openMaterial?.nodes.ofType('material-output') ?? []) output.settings.profile = stepped.id;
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
| `command(name, run, { about, settings, when })` | `about` says what it does, as the pointer rests on it in the menu; `settings` is [asked for first](#command-settings); `when` is a function asked as the menu opens, given the same things, and the command is gray where it gives `false` |
| `progress(done, total)` | Says how far [a long command](#long) is |
| `badge(kind, words, is)` | Says something after the names of things in the [Explorer](#badges) |
| `show(thing)` | Picks a thing, as a click on it does, so Properties shows it. A material or a scene is opened, a node with its material. Several go together: `show(...nodes)` |
| `showWindow('Console')` | Brings one of the editor's windows forward, by the name on its tab. `show()` on what `panel` gave you does it for a panel of your own |
| `log(…)` | Writes a line in the Console |

### Waiting until it is needed {#waiting}

Every plugin that runs takes some memory, about 75 MB. With `"waits": true` in `plugin.json` yours does not run until one of its commands, tools or importers is used: the editor remembers what it added the last time and shows that meanwhile. It runs once when it is installed, and after each change, to find out. Panels, sections, badges, drawings and `whenDone` need the plugin running, so a plugin that waits cannot use them, and `when` is asked only once it runs.

## Sharing it {#sharing}

Press **Save as file…** under the plugin on the Plugins page. It makes one `.zip` file, and whoever you give it to installs it from their own Plugins page. The file has all that is in the folder but `sstmf-plugin.d.ts`, `tsconfig.json`, `node_modules` and what is hidden, with a dot before its name. File names in it are plain letters, digits, spaces and `-_.()+`.

Give each version you hand out a higher `version` in `plugin.json`. Saved to a shared [asset library](../reference/panels/asset-library.md#plugins), it is then [offered as an update](../reference/settings/plugins.md#newer) to everyone who has the one before.

Where a studio [shares an asset library](./asset-libraries-on-disk.md), press **Save to asset library** instead: the plugin goes into its **Plugins** folder, and everyone installs it from the Asset Library panel. A new version saved there takes the place of the old one; each person installs it again to have it.

You can also zip the folder yourself, or give out the zip a code host makes of it: what is left out above is left out as it is installed.
