// Generates the node reference (docs/nodes/) from data/nodes.json: an overview,
// an index per category, and a page per node.
//
// data/nodes.json is exported from the editor's own node registry by
// `build/exportNodeReference.mjs` in the application repository, so every name,
// description, port and default here is the one the editor shows. Edit the
// application, re-export, and commit the JSON — never the generated pages,
// which are rebuilt before every `start` and `build` and are not tracked.

import {existsSync} from 'node:fs';
import {mkdir, readFile, rm, writeFile} from 'node:fs/promises';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = join(root, 'docs', 'nodes');
/** Pictures of each node, taken by `npm run docs:shots` in the application repository. */
const shotDir = join(root, 'static', 'img', 'nodes');
const data = JSON.parse(await readFile(join(root, 'data', 'nodes.json'), 'utf8'));

/** One line under each heading: what the category is for. */
const BLURBS = {
  '2D Noise': 'Random signals to start a surface from — smooth, cellular, fractal and directional noise.',
  Patterns: 'Regular and scattered shapes: bricks, tiles, grids, scatters and atlases.',
  '2D Splines': 'Curves you draw, carried between nodes on a wire: drawn, filled, mapped, scattered along, moved and lofted.',
  Gradients: 'Ramps and splits across the texture.',
  Inputs: 'Values and resources brought into the graph: textures, text, drawings, coordinates, constants and the material\'s own inputs.',
  Adjustments: 'Tone and color changes that work pixel by pixel: levels, curves, hue, contrast, keying and value remapping.',
  Effects: 'Filters that read a neighbourhood: blur, sharpen, denoise, edges, emboss, bevel and painterly smoothing.',
  Transform: 'Moving, turning, warping, pinning in perspective, cropping, mirroring and tiling an image.',
  Composite: 'Layering one image over another, by opacity or by height.',
  Masks: 'Masks built from shapes: islands found and read out one by one, distance fields, and masks by facing direction.',
  '2D SDF': 'Shapes as signed distance fields: dozens of primitives, joined smoothly, reshaped, repeated, and drawn as fills, strokes, bevels and glows.',
  Surface: 'Reading a surface out of height and normal maps — normals, curvature, occlusion, shadows — reflectance, and maps baked from models.',
  Channels: 'Splitting, combining and converting channels, and taking structures apart or putting them together.',
  Math: 'Arithmetic, ranges, rounding, interpolation, trigonometry, vectors and matrices on whole images, under sub-headings.',
  Conditional: 'Choosing between inputs, per pixel.',
  Subgraphs: 'Your own subgraphs, used as nodes.',
  Custom: 'Nodes of your own, written in code.',
  Material: 'The Output node and the package\'s materials used as nodes.',
};

/** Categories with no fixed nodes, explained instead of listed. */
const PROSE_ONLY = {
  Subgraphs:
    'This heading lists the subgraphs in your project, so what it holds is yours. See [Subgraphs and structures](../../how-to/subgraphs-and-structures.md) for how to make one and declare its inputs and outputs.',
  Custom:
    'This heading lists the nodes your project defines in code, and those kept in your library under **My Library**, so what it holds is yours. See [Writing your own nodes](../../reference/custom-node-language.md) for how to write one and the language they are written in.',
  Material:
    'Every material ends in one **Output** node, which is part of the material rather than something added from the menu. This heading also lists the package\'s other materials, so one material can be built on another. See [Building a material](../../get-started/first-material.md).',
};

const TYPE_NAMES = {
  boolean: 'Boolean',
  int: 'Integer',
  grayscale: 'Grayscale',
  rg: 'RG',
  rgb: 'Color (RGB)',
  rgba: 'Color + alpha (RGBA)',
  spline: 'Spline (curves)',
  sdf2d: '2D SDF (signed distance)',
  matrix: 'Matrix',
  text: 'Text',
  font: 'Font',
  svg: 'Drawing (SVG)',
};

const KIND_NAMES = {
  float: 'Number',
  int: 'Whole number',
  bool: 'On / off',
  enum: 'Choice',
  color: 'Color',
  gradient: 'Gradient',
  spline: 'Curve',
  splines: 'Curves',
  text: 'Text',
  texture: 'Texture',
  svg: 'Drawing',
  font: 'Font',
  matrix: 'Matrix',
  outputs: 'Output list',
};

const slug = (category) => category.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/** Text from the registry, made safe for MDX: no JSX braces or tags, no table breaks. */
/** A description's first sentence: what the node is, for cards, search results and the page's opening line. */
function firstSentence(text) {
  const match = /^(.+?[.!?])(\s+(?=[A-Z])|$)/s.exec(text.trim());
  return match ? match[1] : text.trim();
}

/** The page's opening: the first sentence in bold, the rest of the description after it. */
function leadOf(description) {
  const first = firstSentence(description);
  const rest = description.trim().slice(first.length).trim();
  return rest ? `**${prose(first)}** ${prose(rest)}` : `**${prose(first)}**`;
}

function prose(text) {
  return String(text).replace(/[{}<>]/g, (c) => ({'{': '\\{', '}': '\\}', '<': '&lt;', '>': '&gt;'})[c]);
}
const cell = (text) => prose(text).replace(/\|/g, '\\|').replace(/\n/g, ' ');

function number(value) {
  if (typeof value !== 'number') return String(value);
  return Number.isInteger(value) ? String(value) : String(Number(value.toFixed(4)));
}

function color(value) {
  if (!value || typeof value !== 'object') return '';
  const hex = ['r', 'g', 'b']
    .map((k) => Math.round(Math.max(0, Math.min(1, value[k] ?? 0)) * 255).toString(16).padStart(2, '0'))
    .join('');
  const alpha = typeof value.a === 'number' && value.a !== 1 ? `, alpha ${number(value.a)}` : '';
  return `\`#${hex.toUpperCase()}\`${alpha}`;
}

function defaultOf(parameter) {
  switch (parameter.kind) {
    case 'float':
    case 'int':
      return number(parameter.default);
    case 'bool':
      return parameter.default ? 'On' : 'Off';
    case 'enum':
      return cell(parameter.options.find((o) => o.value === parameter.default)?.label ?? parameter.default);
    case 'color':
      return color(parameter.default);
    case 'text':
      return parameter.default ? `“${cell(parameter.default)}”` : '—';
    case 'matrix':
      return 'Identity';
    default:
      return '—';
  }
}

function rangeOf(parameter) {
  if (parameter.kind === 'enum') return parameter.options.map((o) => cell(o.label)).join(', ');
  if ((parameter.kind === 'float' || parameter.kind === 'int') && parameter.min !== undefined) {
    return `${number(parameter.min)} to ${number(parameter.max)}`;
  }
  if (parameter.kind === 'float' || parameter.kind === 'int') return 'Any value';
  return '';
}

/** "Shown when Mode is Signed" — the condition in the labels the inspector uses; several are joined by "or". */
function conditionOf(parameter, siblings) {
  const condition = parameter.visibleWhen;
  if (!condition) return '';
  const parts = (Array.isArray(condition) ? condition : [condition]).map((one) => {
    const owner = siblings.find((p) => p.id === one.parameter);
    if (!owner) return '';
    const labels = one.values.map((v) => owner.options?.find((o) => o.value === v)?.label ?? v);
    const list = labels.length > 1 ? `${labels.slice(0, -1).join(', ')} or ${labels.at(-1)}` : labels[0];
    return `${owner.label} is ${list}`;
  });
  if (parts.length === 0 || parts.some((part) => !part)) return '';
  return `Shown when ${parts.join(', or when ')}.`;
}


/** Where a node's page is, from another node's page: its category's folder, by type. */
const categoryOf = new Map(data.nodes.map((node) => [node.type, slug(node.category)]));
const labelOf = new Map(data.nodes.map((node) => [node.type, node.label]));
const banner = `{/* Generated by scripts/generate-node-docs.mjs from data/nodes.json — do not edit. */}`;

function portTable(ports, heading, anchor) {
  if (ports.length === 0) return '';
  const rows = ports.map((p) => {
    const type = TYPE_NAMES[p.type] ?? p.type;
    const carries = p.adaptive ? `${type}, follows its inputs` : type;
    return `| ${cell(p.label)}${p.repeats ? ' (one per item)' : ''} | ${carries} | ${p.description ? cell(p.description) : ''} |`;
  });
  return [`## ${heading} {#${anchor}}`, '', '| Port | Carries | What it is for |', '| --- | --- | --- |', ...rows, ''].join('\n');
}

/**
 * A node's settings as Properties shows them: in its sections, Sampling first and the rest under Parameters or their
 * own group, each section anchored by its name as the editor's question mark opens it.
 */
function settingsSection(node, drivable, settable) {
  const parameters = node.parameters;
  if (parameters.length === 0) return '';
  const groups = new Map([['Sampling', []]]);
  for (const p of parameters) {
    const key = p.group ?? 'Parameters';
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(p);
  }
  const out = ['## Settings {#settings}', ''];
  for (const [group, members] of groups) {
    if (members.length === 0) continue;
    out.push(`### ${cell(group)} {#${slug(group)}}`, '', '| Setting | What it does | Default | Range or choices |', '| --- | --- | --- | --- |');
    for (const p of members) {
      const notes = [p.description ?? '', drivable.has(p.id) ? 'Can be driven by a map.' : '', settable.has(p.id) ? 'Can be set by a material input.' : '', conditionOf(p, parameters)]
        .filter(Boolean)
        .join(' ');
      out.push(`| ${cell(p.label)} | ${cell(notes)} | ${defaultOf(p)} | ${rangeOf(p)} |`);
    }
    out.push('');
    // Each choice's own words under the table, for the settings that have them.
    for (const p of members) {
      const told = (p.options ?? []).filter((o) => o.description);
      if (told.length === 0) continue;
      out.push(`**${cell(p.label)}**`, '', ...told.map((o) => `- **${cell(o.label)}** — ${prose(o.description)}`), '');
    }
  }
  return out.join('\n');
}

/**
 * The node in an example graph and what it makes there, side by side, when
 * pictures of it have been taken. A node without them is described in words
 * alone rather than given a broken image.
 */
function shots(node) {
  const example = `${node.type}.png`;
  const result = `${node.type}-result.png`;
  if (!existsSync(join(shotDir, example)) || !existsSync(join(shotDir, result))) return '';
  const label = node.label.replace(/"/g, '&quot;');
  const figure = (file, alt, caption) =>
    `<figure className="node-shot"><img src={require('@site/static/img/nodes/${file}').default} alt="${alt}" loading="lazy" /><figcaption>${caption}</figcaption></figure>`;
  return ['<div className="node-shots">', figure(example, `${label} in an example graph`, 'Example graph'), figure(result, `What ${label} makes in the example`, 'Result'), '</div>', ''].join('\n');
}

/** A setting at a few values, where the shot script took it (`strips/<type>--<setting>.png`). */
function strips(node) {
  const taken = node.parameters.filter((p) => existsSync(join(shotDir, 'strips', `${node.type}--${p.id}.png`)));
  if (taken.length === 0) return '';
  const figure = (p) =>
    `<figure className="node-strip"><img src={require('@site/static/img/nodes/strips/${node.type}--${p.id}.png').default} alt="${p.label.replace(/"/g, '&quot;')} at several values" loading="lazy" /><figcaption>${prose(p.label)}</figcaption></figure>`;
  return ['## Settings in pictures {#settings-in-pictures}', '', ...taken.map(figure), ''].join('\n');
}

/** A node's notes (docs/nodes in the application): their opening paragraphs, and their `###` parts as the page's sections. */
function notesParts(node) {
  if (!node.notes) return {lead: '', sections: ''};
  const text = prose(node.notes);
  const at = text.search(/^### /m);
  const lead = (at < 0 ? text : text.slice(0, at)).trim();
  const sections = at < 0 ? '' : text.slice(at).replace(/^### (.+)$/gm, (_, title) => `## ${title} {#${slug(title)}}`).trim();
  return {lead, sections};
}

function relatedSection(node) {
  const related = (node.related ?? []).filter((type) => categoryOf.has(type) && type !== node.type);
  if (related.length === 0) return '';
  const link = (type) => `[${cell(labelOf.get(type))}](../${categoryOf.get(type)}/${type}.md)`;
  return ['## Related nodes {#related}', '', related.map(link).join(' · '), ''].join('\n');
}

function nodePage(node, position) {
  const drivable = new Set(node.inputs.filter((p) => p.drives && !p.fromInput).map((p) => p.drives));
  const settable = new Set(node.inputs.filter((p) => p.drives && p.fromInput).map((p) => p.drives));
  const inputs = node.inputs.filter((p) => !p.drives);
  const where = node.subcategory ? `${node.category} › ${node.subcategory}` : node.category;
  const found = node.tags?.length
    ? `_In the node menu under **${cell(where)}**, and found by searching for:_ ${node.tags.map(cell).join(', ')}.`
    : `_In the node menu under **${cell(where)}**._`;
  const {lead, sections} = notesParts(node);
  return [
    '---',
    `title: ${JSON.stringify(node.label)}`,
    `sidebar_label: ${JSON.stringify(node.label)}`,
    `sidebar_position: ${position}`,
    `description: ${JSON.stringify(firstSentence(node.description))}`,
    '---',
    '',
    banner,
    '',
    leadOf(node.description),
    '',
    lead,
    '',
    found,
    '',
    shots(node),
    portTable(inputs, 'Inputs', 'inputs'),
    portTable(node.outputs, 'Outputs', 'outputs'),
    settingsSection(node, drivable, settable),
    strips(node),
    sections,
    '',
    relatedSection(node),
  ].join('\n');
}

const byCategory = new Map(data.categories.map((c) => [c, []]));
for (const node of data.nodes) byCategory.get(node.category)?.push(node);

// A category with sub-headings (Math) lists its nodes as the menu does: a
// sub-heading at a time, alphabetically within each.
const subheadings = data.subcategories ?? {};
for (const [category, subs] of Object.entries(subheadings)) {
  const order = (node) => subs.indexOf(node.subcategory);
  byCategory.get(category)?.sort((a, b) => order(a) - order(b) || a.label.localeCompare(b.label));
}

/** A category's nodes as cards: a picture where one was taken, the name, what it does. */
function cards(nodes) {
  const card = (n) => {
    const picture = existsSync(join(shotDir, `${n.type}-result.png`))
      ? `<img src={require('@site/static/img/nodes/${n.type}-result.png').default} alt="" loading="lazy" />`
      : '<span className="node-card__blank" />';
    return `<Link className="node-card" to="/nodes/${slug(n.category)}/${n.type}">${picture}<strong>${prose(n.label)}</strong><span>${prose(firstSentence(n.description))}</span></Link>`;
  };
  return ['<div className="node-cards">', ...nodes.map(card), '</div>', ''].join('\n');
}

/** What a category's index lists, by sub-heading where it has them. */
function contents(category, nodes) {
  const subs = subheadings[category];
  if (!subs) return [cards(nodes)];
  return subs.flatMap((sub) => {
    const members = nodes.filter((n) => n.subcategory === sub);
    return members.length > 0 ? [`## ${sub} {#${slug(sub)}}`, '', cards(members)] : [];
  });
}

await rm(outDir, {recursive: true, force: true});
await mkdir(outDir, {recursive: true});

// The overview: every category, how many nodes it holds, and where to read about them.
const overviewRows = data.categories.map((category) => {
  const count = byCategory.get(category).length;
  const what = count > 0 ? `${count} node${count === 1 ? '' : 's'}` : 'Your own';
  return `| [${category}](./${slug(category)}/index.md) | ${what} | ${BLURBS[category] ?? ''} |`;
});

await writeFile(
  join(outDir, 'index.md'),
  [
    '---',
    'title: Node reference',
    'slug: /nodes',
    'sidebar_position: 0',
    'sidebar_label: Overview',
    'description: Every node in SST Material Forge, by category, each on a page of its own.',
    '---',
    '',
    banner,
    '',
    `SST Material Forge ${data.version} has **${data.nodes.length} nodes** in ${data.categories.length} categories. The node menu lists the categories in the order a graph is built: make something, change it, read a surface out of it, then the plumbing that carries values about.`,
    '',
    'Every node has a page of its own: what it does and when to reach for it, pictures, each input and output, every setting with what it does, its default and its range, tips, what to watch for, and the nodes used with it. In the editor, the question mark at the head of a node\'s Properties opens its page, and so does <kbd>F1</kbd> over the node. Settings marked *can be driven by a map* have a plug button in Properties; see [Driving settings with images](../how-to/driving-settings-with-images.md). Those marked *can be set by a material input* take one of the material\'s inputs; see [Material settings and presets](../how-to/material-settings-and-presets.md).',
    '',
    '| Category | Holds | For |',
    '| --- | --- | --- |',
    ...overviewRows,
    '',
    'Use the search box at the top of the page to find a node by name or by what it is for.',
    '',
  ].join('\n'),
);

let position = 1;
for (const category of data.categories) {
  const nodes = byCategory.get(category);
  const folder = join(outDir, slug(category));
  await mkdir(folder, {recursive: true});
  await writeFile(join(folder, '_category_.json'), `${JSON.stringify({label: category, position, collapsed: true, link: {type: 'doc', id: `nodes/${slug(category)}/index`}}, null, 2)}\n`);
  const body = [`${BLURBS[category] ?? ''}`, '', ...(PROSE_ONLY[category] ? [PROSE_ONLY[category], ''] : []), ...(nodes.length > 0 ? contents(category, nodes) : [])];
  await writeFile(
    join(folder, 'index.md'),
    [
      '---',
      `title: ${JSON.stringify(category)}`,
      'sidebar_position: 0',
      `description: ${JSON.stringify(BLURBS[category] ?? category)}`,
      '---',
      '',
      "import Link from '@docusaurus/Link';",
      '',
      banner,
      '',
      ...body,
      '',
    ].join('\n'),
  );
  let at = 1;
  for (const node of nodes) await writeFile(join(folder, `${node.type}.md`), nodePage(node, at++));
  position += 1;
}

// The homepage quotes the count and version; a small file keeps the full data out of its bundle.
const statsDir = join(root, 'src', 'generated');
await mkdir(statsDir, {recursive: true});
await writeFile(join(statsDir, 'stats.json'), `${JSON.stringify({version: data.version, nodes: data.nodes.length, categories: data.categories.length}, null, 2)}\n`);

await writeFile(join(outDir, '_category_.json'), `${JSON.stringify({label: 'Node reference', collapsed: false}, null, 2)}\n`);
console.log(`node reference: ${data.nodes.length} nodes, a page each, in ${data.categories.length} categories -> docs/nodes/`);
