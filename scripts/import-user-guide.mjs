// Imports the application's user guide into docs/: its five parts, page for page.
//
// The guide's source of truth is `docs/guide/` in the application repository —
// the same files the editor shows under Help (Shift+F1), one Markdown file per
// page, in folders that are the guide's parts (`_category_.json` gives each its
// label and place). They are copied here as they are, so the two never drift:
// change the guide there, then
//
//   node scripts/import-user-guide.mjs ../docs/guide
//
// and commit the copied pages. They are tracked rather than copied in CI
// because the application repository is not available to the docs build. Hand
// edits to the copied pages are overwritten by the next import.
//
// One thing changes on the way: keys the guide writes as [[Ctrl+Z]] become
// keycaps.

import {cp, mkdir, readdir, readFile, rm, writeFile} from 'node:fs/promises';
import {dirname, join, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const source = resolve(process.argv[2] ?? join(root, '..', 'docs', 'guide'));
const docs = join(root, 'docs');

/** The guide's parts: every folder of it, copied whole. */
const parts = (await readdir(source, {withFileTypes: true})).filter((entry) => entry.isDirectory()).map((entry) => entry.name);

/** The editor writes keys as [[Ctrl+Z]]; the site draws them as keycaps. Code is left as it is written. */
function keycaps(text) {
  let fenced = false;
  return text
    .split('\n')
    .map((line) => {
      if (line.startsWith('```')) fenced = !fenced;
      if (fenced) return line;
      return line.replace(/\[\[([^\]]+)\]\]/g, (_, keys) =>
        ['+', '?', ','].includes(keys) ? `<kbd>${keys}</kbd>` : keys.split(/\+(?=.)/).map((key) => `<kbd>${key}</kbd>`).join('+'),
      );
    })
    .join('\n');
}

async function copyPart(from, to) {
  await mkdir(to, {recursive: true});
  for (const entry of await readdir(from, {withFileTypes: true})) {
    const there = join(from, entry.name);
    const here = join(to, entry.name);
    if (entry.isDirectory()) await copyPart(there, here);
    else if (entry.name.endsWith('.md')) await writeFile(here, keycaps((await readFile(there, 'utf8')).replace(/\r\n/g, '\n')));
    else if (entry.name === '_category_.json') await cp(there, here);
  }
}

let pages = 0;
for (const part of parts) {
  await rm(join(docs, part), {recursive: true, force: true});
  await copyPart(join(source, part), join(docs, part));
}
for (const part of parts) pages += await countPages(join(docs, part));

console.log(`user guide: ${pages} pages in ${parts.length} parts from ${source} -> docs/`);

async function countPages(folder) {
  let count = 0;
  for (const entry of await readdir(folder, {withFileTypes: true})) {
    if (entry.isDirectory()) count += await countPages(join(folder, entry.name));
    else if (entry.name.endsWith('.md')) count += 1;
  }
  return count;
}
