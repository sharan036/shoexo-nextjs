// The mirror has Font Awesome CSS but omits its referenced webfonts.
// Resolve them from the official npm dependency on the user's machine.
import { createRequire } from 'node:module';
import { mkdir, copyFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
const require = createRequire(import.meta.url);
const source = join(dirname(require.resolve('@fortawesome/fontawesome-free/package.json')), 'webfonts');
const destination = new URL('../public/webfonts/', import.meta.url);
await mkdir(destination, { recursive: true });
for (const name of ['fa-brands-400.woff2', 'fa-regular-400.woff2', 'fa-solid-900.woff2', 'fa-v4compatibility.woff2']) {
  await copyFile(join(source, name), new URL(name, destination));
}
