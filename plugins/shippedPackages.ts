import {readFileSync, writeFileSync} from 'node:fs';
import {join} from 'node:path';
import type {Plugin} from '@docusaurus/types';

/**
 * The packages whose code the site's pages carry, with their licences: what a copy of the site that is handed out
 * (the application ships one as its user guide) owes a notice for. Written to the file SSTMF_GUIDE_PACKAGES names
 * when it is set, from the browser bundle as it was built: a package only the build runs (the bundler, its loaders,
 * the server-side renderer) is not in it, so it is not listed.
 */

/** One package, as the notices show it. */
interface ShippedPackage {
  readonly name: string;
  readonly version: string;
  readonly license: string;
  readonly url: string;
  readonly text: string | null;
}

/** The part of a bundler's module statistics read here: the file a module was made from. */
interface ModuleStats {
  readonly nameForCondition?: string | null;
  readonly modules?: readonly ModuleStats[];
}

interface Compiler {
  readonly hooks: {readonly done: {tap(name: string, run: (stats: {toJson(options: object): {modules?: readonly ModuleStats[]}}) => void): void}};
}

const LICENSE_FILES = ['LICENSE', 'LICENSE.md', 'LICENSE.txt', 'LICENCE', 'LICENCE.md', 'LICENCE.txt', 'license', 'license.md', 'LICENSE-MIT', 'LICENSE-MIT.txt'];

/** The folder of the package a file is in: up to its last `node_modules/<name>` (or `<scope>/<name>`), or null. */
function packageFolder(file: string): string | null {
  const match = /^(.*[\\/]node_modules[\\/](?:@[^\\/]+[\\/])?[^\\/]+)[\\/]/.exec(file);
  return match ? match[1] : null;
}

function readPackage(folder: string): ShippedPackage | null {
  let manifest: {
    name?: string;
    version?: string;
    license?: string | {type?: string};
    repository?: string | {url?: string};
    homepage?: string;
    author?: string | {name?: string};
  };
  try {
    manifest = JSON.parse(readFileSync(join(folder, 'package.json'), 'utf8'));
  } catch {
    return null;
  }
  if (!manifest.name) return null;
  const repository = typeof manifest.repository === 'string' ? manifest.repository : manifest.repository?.url;
  const license = typeof manifest.license === 'string' ? manifest.license : manifest.license?.type;
  const url = (repository ?? manifest.homepage ?? '').replace(/^git\+/, '').replace(/^git:\/\//, 'https://').replace(/\.git$/, '');
  const author = typeof manifest.author === 'string' ? manifest.author : manifest.author?.name;
  return {
    name: manifest.name,
    version: manifest.version ?? '',
    license: license ?? 'Unknown',
    url,
    text: licenseFile(folder) ?? readmeLicense(folder) ?? (license === 'MIT' ? mitWithout(manifest.name, author, url) : null),
  };
}

function licenseFile(folder: string): string | null {
  for (const name of LICENSE_FILES) {
    try {
      // Lines end in \n alone, whatever the file has: the notices made from this are compared as git keeps them.
      return readFileSync(join(folder, name), 'utf8').replace(/\r\n?/g, '\n').trim();
    } catch {
      // The next spelling.
    }
  }
  return null;
}

/** The licence section of a package's README, for a package that puts its notice there rather than in a file. */
function readmeLicense(folder: string): string | null {
  let readme: string;
  try {
    readme = readFileSync(join(folder, 'README.md'), 'utf8').replace(/\r\n?/g, '\n');
  } catch {
    return null;
  }
  const match = /^#+ *licen[cs]e\b.*\r?\n([\s\S]*?)(?=^#|(?![\s\S]))/im.exec(readme);
  const section = match?.[1].replace(/&lt;/g, '<').replace(/&gt;/g, '>').trim();
  return section && /copyright/i.test(section) ? section : null;
}

/** An MIT package that ships no notice of its own: the licence's terms, and whose they are. */
function mitWithout(name: string, author: string | undefined, url: string): string {
  return [
    `${name} ships no licence file. It is licensed under the MIT License, copyright its authors${author ? ` (${author})` : ''}${url ? `, ${url}` : ''}.`,
    '',
    'Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated',
    'documentation files (the "Software"), to deal in the Software without restriction, including without limitation the',
    'rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit',
    'persons to whom the Software is furnished to do so, subject to the following conditions:',
    '',
    'The above copyright notice and this permission notice shall be included in all copies or substantial portions of the',
    'Software.',
    '',
    'THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE',
    'WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR',
    'COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR',
    'OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.',
  ].join('\n');
}

/** Every module's file, those concatenated into another included. */
function* filesOf(modules: readonly ModuleStats[] | undefined): Generator<string> {
  for (const module of modules ?? []) {
    if (module.nameForCondition) yield module.nameForCondition;
    yield* filesOf(module.modules);
  }
}

export default function shippedPackages(): Plugin {
  return {
    name: 'shipped-packages',
    configureWebpack(_config, isServer) {
      const out = process.env.SSTMF_GUIDE_PACKAGES;
      if (isServer || !out) return {};
      return {
        plugins: [
          {
            apply(compiler: Compiler) {
              compiler.hooks.done.tap('shipped-packages', (stats) => {
                const folders = new Set<string>();
                for (const file of filesOf(stats.toJson({all: false, modules: true, nestedModules: true}).modules)) {
                  const folder = packageFolder(file);
                  if (folder) folders.add(folder);
                }
                const byKey = new Map<string, ShippedPackage>();
                for (const folder of folders) {
                  const found = readPackage(folder);
                  if (found) byKey.set(`${found.name}@${found.version}`, found);
                }
                const list = [...byKey.values()].sort((a, b) => a.name.localeCompare(b.name) || a.version.localeCompare(b.version));
                writeFileSync(out, `${JSON.stringify(list, null, 2)}\n`, 'utf8');
              });
            },
          },
        ],
      };
    },
  };
}
