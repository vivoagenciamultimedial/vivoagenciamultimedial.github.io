// Prepara la carpeta .pages-public con SOLO los recursos de /public que usa el código.
// Uso:
//   node scripts/prepare-pages.mjs            → producción (lo corre `npm run build:pages`)
//   node scripts/prepare-pages.mjs --audit    → imprime el reporte sin copiar nada
//   node scripts/prepare-pages.mjs --preview  → copia también los MP4 sin ID de YouTube
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const { youtubeVideos, pendingYoutubeVideos } = await import('../src/data/youtubeVideos.js');
const audit = process.argv.includes('--audit');
const preview = process.argv.includes('--preview');
const GITHUB_FILE_LIMIT = 100 * 1048576;

// 1. Los videos sin ID válido de YouTube sólo se permiten si están autorizados como pendientes.
const missing = Object.entries(youtubeVideos).filter(([, id]) => !/^[\w-]{11}$/.test(id));
const unexpected = missing.filter(([videoPath, id]) => id || !pendingYoutubeVideos.includes(videoPath));
if (unexpected.length && !audit && !preview) {
  throw Error('Publicación bloqueada: hay IDs inválidos o pendientes no autorizados.');
}

// 2. Junta todo el código fuente para detectar qué recursos de /public se referencian.
let source = '';
async function readSource(dir) {
  for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) await readSource(file);
    else if (/\.(jsx?|css)$/.test(entry.name)) source += '\n' + await fs.readFile(file, 'utf8');
  }
}
await readSource(path.join(root, 'src'));

const resourcePattern = /["'`]\/((?:videos|portfolio|portfolio-docs|images|team|fonts|svg)\/[^"'`\n]+\.(?:mp4|webp|png|jpe?g|gif|pdf|glb|svg|ttf|woff2?))/g;
const refs = new Set([...source.matchAll(resourcePattern)].map((match) => match[1]));

// 3. Valida cada recurso (los videos ya subidos a YouTube no se publican).
const files = [];
const publicRoot = path.resolve(root, 'public') + path.sep;
for (const ref of [...refs].sort()) {
  if (Object.hasOwn(youtubeVideos, '/' + ref) && (!preview || youtubeVideos['/' + ref])) continue;
  const from = path.resolve(root, 'public', ref);
  if (!from.startsWith(publicRoot)) throw Error('Invalid resource path');
  const stat = await fs.stat(from);
  if (!stat.isFile()) throw Error('Not a resource ' + ref);
  if (!preview && stat.size >= GITHUB_FILE_LIMIT) throw Error('GitHub file limit: ' + ref);
  files.push({ path: ref, bytes: stat.size });
}

const report = {
  mode: audit ? 'audit' : preview ? 'preview' : 'production',
  pending_youtube: missing.map(([videoPath]) => videoPath),
  allowed_pending_youtube: pendingYoutubeVideos,
  files,
  total_bytes: files.reduce((sum, file) => sum + file.bytes, 0),
};

if (audit) {
  console.log(JSON.stringify(report, null, 2));
  process.exit(0);
}

// 4. Copia los recursos a .pages-public (Vite la usa como publicDir en modo "pages").
const staging = path.resolve(root, '.pages-public');
if (path.dirname(staging) !== root || path.basename(staging) !== '.pages-public') throw Error('Unsafe staging path');
await fs.rm(staging, { recursive: true, force: true });
await fs.mkdir(staging, { recursive: true });
for (const file of files) {
  const to = path.join(staging, file.path);
  await fs.mkdir(path.dirname(to), { recursive: true });
  await fs.copyFile(path.join(root, 'public', file.path), to);
}
await fs.writeFile(staging + '/.nojekyll', '');
await fs.writeFile(staging + '/publication-resources.json', JSON.stringify(report, null, 2));
console.log(files.length + ' resources, ' + (report.total_bytes / 1048576).toFixed(2) + ' MiB; YouTube pending: ' + missing.length);
