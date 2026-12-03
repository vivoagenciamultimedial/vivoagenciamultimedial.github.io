// Control final de `dist/` antes de publicar en GitHub Pages.
import fs from 'node:fs/promises';
import path from 'node:path';

const root = path.resolve('dist');
const FILE_LIMIT = 100 * 1048576;   // límite por archivo de GitHub
const SITE_BUDGET = 900 * 1048576;  // margen de seguridad para el sitio completo
let total = 0;
let count = 0;

async function scan(dir) {
  for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      await scan(file);
    } else {
      const stat = await fs.stat(file);
      if (stat.size >= FILE_LIMIT) throw Error('Asset exceeds GitHub file limit: ' + file);
      total += stat.size;
      count++;
    }
  }
}

await scan(root);
if (total >= SITE_BUDGET) throw Error('Published site exceeds 900 MiB safety budget');

const report = JSON.parse(await fs.readFile(root + '/publication-resources.json'));
const unauthorizedPending = report.pending_youtube.some((p) => !report.allowed_pending_youtube?.includes(p));
if (unauthorizedPending || report.mode !== 'production') throw Error('Unfinished YouTube mapping or non-production build');

console.log('Pages ready: ' + count + ' files, ' + (total / 1048576).toFixed(2) + ' MiB.');
