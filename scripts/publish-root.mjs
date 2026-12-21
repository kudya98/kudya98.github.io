import { cp, mkdir, readdir, rm } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distRoot = path.join(projectRoot, 'dist');

// В корень копируются только файлы готового сайта. Исходники и старые демо-папки не затрагиваются.
const publishedEntries = [
  'assets',
  '.nojekyll',
  'avatar.jpg',
  'favicon.svg',
  'index.html',
  'og-avatar.jpg',
  'resume.html',
  'robots.txt',
];

await mkdir(projectRoot, { recursive: true });

for (const entry of publishedEntries) {
  const source = path.join(distRoot, entry);
  const target = path.join(projectRoot, entry);
  await rm(target, { recursive: true, force: true });
  await cp(source, target, { recursive: true });
}

const rootFiles = await readdir(projectRoot);
const missing = publishedEntries.filter((entry) => !rootFiles.includes(entry));

if (missing.length > 0) {
  throw new Error(`Не удалось опубликовать файлы: ${missing.join(', ')}`);
}

console.log(`Готовый сайт скопирован в корень: ${publishedEntries.join(', ')}`);
