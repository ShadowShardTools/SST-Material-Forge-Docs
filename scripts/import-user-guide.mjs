// Imports the application's user guide into docs/guide/, one page per topic.
//
// The guide's source of truth is `docs/user-guide.md` in the application
// repository — the same file the editor shows under Help (F1). This splits it
// into the pages below so the two never drift: change the guide there, then
//
//   node scripts/import-user-guide.mjs ../docs/user-guide.md
//
// and commit the regenerated pages. They are tracked rather than generated in
// CI because the application repository is not available to the docs build.
// Hand edits to docs/guide/*.md are overwritten by the next import.

import {mkdir, readFile, rm, writeFile} from 'node:fs/promises';
import {dirname, join, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const source = resolve(process.argv[2] ?? join(root, '..', 'docs', 'user-guide.md'));
const outDir = join(root, 'docs', 'guide');
const lines = (await readFile(source, 'utf8')).replace(/\r\n/g, '\n').split('\n');

const headings = [];
lines.forEach((line, index) => {
  const match = /^(#{1,4}) (.+)$/.exec(line);
  if (match) headings.push({index, level: match[1].length, title: match[2].trim()});
});

/**
 * The body under a heading of the guide, without the heading itself, up to the
 * next heading of any level — so a topic does not drag its subtopics along.
 * `heading` gives it one of the page's own instead.
 */
function section(title, heading) {
  const at = headings.findIndex((h) => h.title === title);
  if (at < 0) throw new Error(`The guide has no section "${title}" — was it renamed?`);
  const end = headings[at + 1]?.index ?? lines.length;
  const body = lines.slice(headings[at].index + 1, end).join('\n').trim();
  return heading ? `## ${heading}\n\n${body}` : body;
}

/** The editor writes keys as [[Ctrl+Z]]; the site draws them as keycaps. */
function keycaps(text) {
  return text.replace(/\[\[([^\]]+)\]\]/g, (_, keys) =>
    ['+', '?', ','].includes(keys)
      ? `<kbd>${keys}</kbd>`
      : keys.split(/\+(?=.)/).map((key) => `<kbd>${key}</kbd>`).join('+'),
  );
}

const PAGES = [
  ['requirements', 'Requirements', 'What SST Material Forge needs to run, and how working resolution affects GPU memory.',
    [section('Requirements'), section('Resolution and GPU memory', 'Resolution and GPU memory')]],
  ['workspace', 'The workspace', 'Forge, every panel of the editor and how to arrange them, and the scenes the 3D View shows, with their models, environments, lights, probes, shading, gizmos, cameras and render profiles.',
    [section('Forge', 'Forge'), section('The workspace', 'The panels'), section('Arranging the workspace', 'Arranging the workspace')]],
  ['building-a-material', 'Building a material', 'Adding and connecting nodes, adjusting settings, and the Output node that ends every material.',
    [section('Building a material')]],
  ['node-categories', 'Node categories', 'The categories of the node menu, in the order a graph is built, and the nodes each one holds.',
    [section('Node categories')]],
  ['ports-and-values', 'Ports and values', 'What port and wire colors mean, and the range of values a node carries.',
    [section('Port colors', 'Port colors'), section('Values and range', 'Values and range')]],
  ['material-settings-and-presets', 'Material settings and presets', 'Inputs a material offers, and named presets of their values.',
    [section('Material settings and presets')]],
  ['subgraphs', 'Reusing work with subgraphs', 'Packaging part of a graph as a node of its own, using one material inside another, and structures — several images on one wire.',
    [section('Reusing work with subgraphs'), section('Structures', 'Structures'), section('Materials on one wire', 'Materials on one wire')]],
  ['custom-nodes', 'Writing your own nodes', 'Custom nodes written in code — making, importing and sharing them, how one declares its inputs, controls and passes, and the language they are written in.',
    [section('Writing your own nodes'), section('Declaring a node', 'Declaring a node'), section('Passes', 'Passes'), section('The language', 'The language')]],
  ['driving-settings-with-images', 'Driving settings with images', 'Letting a setting vary across the texture by connecting a map to it.',
    [section('Driving settings with images')]],
  ['organising-a-graph', 'Organising a graph', 'Groups, comments, reroutes, copy and paste, alignment and wire styles.',
    [section('Organising a graph')]],
  ['images-and-resources', 'Images and resources', 'Importing textures, environment maps, drawings and fonts into a project, and linking them to their files on disk.',
    [section('Images'), section('Environment maps and fonts', 'Environment maps, drawings and fonts'), section('Linked files', 'Linked files')]],
  ['asset-library', 'The asset library', 'Packages, textures, HDRIs, SVGs, fonts and custom nodes kept between projects, in folders of your own, and used in any of them.',
    [section('The asset library')]],
  ['noise', '2D Noise', 'The rules every noise node shares, from range and tiling to octaves and warp, and which noise to reach for.',
    [section('2D Noise')]],
  ['coordinates-and-sampling', 'Coordinates and sampling', 'Bending texture coordinates with UV and UV Transform, and what happens past the edge of an image.',
    [section('Working in coordinates')]],
  ['placing-by-hand', 'Placing things by hand', 'The Node View frame for UV Transform, Normal UV Transform, Text, SVG and Crop.',
    [section('Placing things by hand')]],
  ['splines', '2D Splines', 'Drawing curves, carrying them between nodes, and drawing, filling, mapping and scattering along them.',
    [section('2D Splines')]],
  ['text-and-drawings', 'Text and drawings', 'Setting type with the Text node and drawing imported SVGs.',
    [section('Setting text', 'Setting text'), section('Drawings', 'Drawings')]],
  ['shapes-and-patterns', 'Shapes and patterns', 'The Shape node and its shapes, outlines, rounding and stretch; Checkerboard and Grid.',
    [section('Shapes and patterns')]],
  ['masks-and-layering', 'Masks and layering', 'Distance fields, polar transforms, blending by height, and the masks a height or normal map gives.',
    [section('Growing, bending and layering', 'Distance, polar and blending'), section('Masks from height', 'Masks from height'), section('Reflectance masks', 'Reflectance masks')]],
  ['signed-distance-fields', '2D signed distance fields', 'Building shapes as signed distances — joining them smoothly, reshaping and repeating them — and drawing them as fills, strokes, bevels and glows.',
    [section('2D signed distance fields')]],
  ['math', 'Math', 'How the Math nodes treat channels, division by zero and other edge cases, and the ones worth knowing by name.',
    [section('Math')]],
  ['shaping-signals', 'Shaping signals and edges', 'Easing curves, bevels, sharpening, embossing, edge detection, swirl, posterization and color replacement.',
    [section('Easing a signal', 'Easing a signal'), section('Shaping and finding edges', 'Shaping and finding edges')]],
  ['height-normals-and-light', 'Height, normals and light', 'Turning a height into normals, occlusion and shadows that agree on depth, and the nodes that work from a normal map.',
    [section('Height, normals and light')]],
  ['baking-from-models', 'Baking maps from models', 'The Model Bake node, which bakes normals, positions, heights, IDs, ambient occlusion, bent normals, thickness and curvature from a high poly model onto the UVs of a low poly one — cages and ray distances, painted cages, Estimate Cage, the Cage Brush over the UVs or on the model in 3D and rebaking while painting, shaping occlusion, adaptive sampling and denoising the ray maps, pairing parts by name or overlap and the Parts table, maps carried over from the materials of the high poly, normal map conventions and the ranges of the maps, antialiasing, padding across seams, diffused or filling the whole image and what lies past it, other sources and colors for the ID map, the layout maps (wireframe, hard edges, UV map, vector displacement), bevel normal and edge mask, baking a model from itself, texture sets, tiles to bake, baking one map, file names, out of date maps, undo, saving the maps as textures, problems and warnings, and the diagnostics — Check, the Bake Check map and the bake overlay in the 3D View.',
    [section('Baking maps from models')]],
  ['color-and-tone', 'Color and tone', 'Levels, Curves, HSL, Color Correct, Dither, Color Bands, Replace Color and the other adjustments.',
    [section('Color and tone')]],
  ['saving-and-exporting', 'Saving and exporting', 'Project and package files, and baking maps for game engines and other tools.',
    [section('Saving, opening and exporting')]],
  ['command-line', 'Command line', 'Running the application from a terminal to export, render, bake and check projects from scripts, with job files and exit codes.',
    [section('Command line'), section('Commands', 'Commands'), section('Job files', 'Job files'), section('Exit codes', 'Exit codes')]],
  ['studio-pipeline', 'Studio pipeline', 'The command line on render nodes and in a studio pipeline — GPUs, studio licences, config files, runs from data, preset files, quality checks, reviews, watching, the server and the Python client.',
    [section('Studio pipeline'), ...['Render nodes', 'Studio licences', 'Defaults and environment', 'Runs driven from data', 'Preset files', 'Scripts that edit projects', 'Quality checks', 'Reviews', 'Watching a project', 'The server', 'Python'].map((title) => section(title, title))]],
  ['console', 'Console', 'The Console panel, which lists what the editor says as you work, and its input line, which runs commands on the open project.',
    [section('Console'), section('The input line', 'The input line')]],
  // One part per page of the Settings window, each under its own heading, which the window's Documentation link goes to.
  ['settings', 'Settings', 'Editor, 3D View, appearance, display, shortcuts and backup settings.',
    [section('Settings'), ...['Editor', '3D View', 'Appearance', 'Display', 'Shortcuts', 'Backup'].map((title) => section(title, title))]],
  ['troubleshooting', 'Troubleshooting', 'What to do when something goes wrong, finding your version, and what is recorded.',
    [section('When something goes wrong'), section('Which version am I on?', 'Which version am I on?'), section('Privacy', 'Privacy')]],
  ['keyboard-shortcuts', 'Keyboard shortcuts', 'The default keyboard and mouse bindings.',
    [section('Keyboard and mouse reference')]],
];

/** Where the guide refers to itself as one page, which the site splits up. */
const LINKS = {
  workspace: [
    ['(see *Material settings and presets*)',
      '(see [Material settings and presets](./material-settings-and-presets.md))'],
    ['(see *Baking maps from models*)', '(see [Baking maps from models](./baking-from-models.md))'],
  ],
  'text-and-drawings': [
    ['Select the node to place it by hand in the Node View, as below.',
      'Select the node to place it by hand in the Node View — see [Placing things by hand](./placing-by-hand.md).'],
  ],
  'keyboard-shortcuts': [['| Open this guide |', '| Open the user guide |']],
  'node-categories': [
    ['see 2D Noise, below.', 'see [2D Noise](./noise.md).'],
    ['(see *Baking maps from models*, below)', '(see [Baking maps from models](./baking-from-models.md))'],
  ],
  'baking-from-models': [
    ['(*Material settings and presets*)', '([Material settings and presets](./material-settings-and-presets.md))'],
    ['(see *Building a material*)', '(see [Building a material](./building-a-material.md))'],
  ],
  'material-settings-and-presets': [['a **Model Bake** node\'s Low Poly, High Poly or Cage', 'a [Model Bake](./baking-from-models.md) node\'s Low Poly, High Poly or Cage']],
  'saving-and-exporting': [['(see *Baking maps from models*)', '(see [Baking maps from models](./baking-from-models.md))']],
  // Said three times, each replaced once.
  'command-line': [
    ...Array.from({length: 3}, () => ['(see *Studio pipeline*)', '(see [Studio pipeline](./studio-pipeline.md))']),
    [': see *Studio pipeline*.', ': see [Studio pipeline](./studio-pipeline.md).'],
    ['under *Studio pipeline*.', 'under [Studio pipeline](./studio-pipeline.md).'],
  ],
  'custom-nodes': [['keeps a node in your asset library (see The asset library).', 'keeps a node in your [asset library](./asset-library.md).']],
};

await rm(outDir, {recursive: true, force: true});
await mkdir(outDir, {recursive: true});

let position = 1;
for (const [slug, title, description, parts] of PAGES) {
  let body = parts.join('\n\n');
  for (const [from, to] of LINKS[slug] ?? []) {
    if (!body.includes(from)) throw new Error(`${slug}: the guide no longer says "${from.slice(0, 50)}…" — update LINKS`);
    body = body.replace(from, to);
  }
  const front = ['---', `title: ${title}`, `sidebar_position: ${position++}`, `description: ${description}`, '---'].join('\n');
  await writeFile(join(outDir, `${slug}.md`), `${front}\n\n${keycaps(body).trim()}\n`);
}
console.log(`user guide: ${PAGES.length} pages from ${source} -> docs/guide/`);
