---
title: Example plugins
description: "Three whole plugins to start from: renaming many things at once, a panel of favorite materials, and an exporter for an engine."
---

Each plugin here is whole. Make one with **New…** on the [Plugins page of Settings](../reference/settings/plugins.md#new), put its code in `main.ts` in place of what is there, and save. [Write a plugin](write-a-plugin.md) explains what they are made of.

## Rename many things at once {#rename}

A panel that replaces a text in the names of all you have picked, and shows the new names first. It is under **Plugins → Rename panel**.

```ts
import { edit, panel, project } from '@sstmf/plugin';

let find = '';
let replacement = '';

panel('Rename', (panel) => {
  panel.field('Find', find, (text) => { find = text; });
  panel.field('Replace with', replacement, (text) => { replacement = text; });

  const found = find === '' ? [] : project.picked.filter(({ name }) => name.includes(find));
  if (found.length === 0) return panel.text('Pick things whose names have this text in them.');

  const newName = (name: string) => name.replaceAll(find, replacement);
  for (const { name } of found) panel.text(`${name} → ${newName(name)}`);
  panel.button('Rename', () => edit('Rename', () => {
    for (const thing of found) thing.name = newName(thing.name);
  }));
});
```

- What the user types is kept in two variables outside the panel, since the panel is written again after each change.
- `project.picked` changes as the user picks something else, and the panel with it.
- All the names change in one `edit`, so one undo brings them all back.

## A panel of favorite materials {#favorites}

Two commands in the right-click menu of materials, and a panel with a button that opens each favorite.

```ts
import { command, kept, panel, project, show } from '@sstmf/plugin';

const favorites = () => kept.get<string[]>('favorites', []);

const list = panel('Favorites', (panel) => {
  const materials = project.materials.filter(({ id }) => favorites().includes(id));
  if (materials.length === 0) panel.text('Right-click a material in the Explorer to add it here.');
  for (const material of materials) panel.button(material.name, () => show(material));
});

function keep(ids: string[]) {
  kept.set('favorites', ids);
  list.refresh();
}

command('Add to favorites', (materials) => {
  const added = materials.map(({ id }) => id);
  keep([...new Set([...favorites(), ...added])]);
}, { on: 'material' });

command('Remove from favorites', (materials) => {
  const removed = materials.map(({ id }) => id);
  keep(favorites().filter((id) => !removed.includes(id)));
}, { on: 'material' });
```

- `kept` holds the list between starts. It holds ids rather than names, because a material keeps its id when it is renamed.
- The list is the plugin's own and not the project's, so the panel does not know when it changed: `refresh()` says so.
- A favorite of another project stays in the list, and is shown when that project is open.

## An exporter for an engine {#exporter}

A section in Properties, under a material's own settings, that saves all its maps as one file. The engine, Pondlight, is made up: put what yours reads in place of it.

```ts
import { inProperties, kept, saveFile, type Material } from '@sstmf/plugin';

inProperties('material', 'Pondlight', (panel, material) => {
  panel.choice('Size', kept.get('size', '1024'), ['512', '1024', '2048', '4096'], (size) => kept.set('size', size));
  panel.button('Export…', () => exportMaterial(material, Number(kept.get('size', '1024'))));
});

/** A line of JSON that says what is in the file, then the pixels of each map, four bytes each. */
async function exportMaterial(material: Material, size: number) {
  const about = [];
  const pixels = [];
  for (const map of await material.maps()) {
    const { width, height, data } = await map.pixels(size);
    about.push({ map: map.suffix, width, height });
    pixels.push(Uint8ClampedArray.from(data, (value) => value * 255));
  }
  const file = new Blob([`${JSON.stringify({ material: material.name, maps: about })}\n`, ...pixels]);
  await saveFile(`${material.name}.pondlight`, new Uint8Array(await file.arrayBuffer()));
}
```

- `material.maps()` gives the maps an export makes: those something is wired to. `map.suffix` is the name a map has in file names, `basecolor` say.
- Pixels come as numbers from 0 to 1. A map that goes past that, such as a height in meters or a strong emission, needs a format with more room than bytes.
- `saveFile` asks the user where to put the file, so the plugin needs no permission for it.

An engine that reads usual image files needs no plugin: write an [export preset](write-a-plugin.md#brings) for it.
