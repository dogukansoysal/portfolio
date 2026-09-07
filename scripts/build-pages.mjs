import { spawnSync } from 'node:child_process';
import { accessSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '/portfolio';
const output = join(root, 'dist', 'client');
const build = spawnSync(
  process.execPath,
  ['node_modules/vinext/dist/cli.js', 'build'],
  {
    cwd: root,
    stdio: 'inherit',
    env: {
      ...process.env,
      GITHUB_PAGES: 'true',
      NEXT_PUBLIC_BASE_PATH: basePath,
    },
  },
);
if (build.error) throw build.error;
if (build.status !== 0) process.exit(build.status ?? 1);

accessSync(join(output, 'index.html'));

// Pages mounts this directory at the repository URL, so it already supplies
// the prefix that Vinext also puts in the generated asset directory.
if (basePath) {
  const source = resolve(output, basePath.slice(1), '_next');
  const destination = resolve(output, '_next');
  if (
    !source.startsWith(output + sep) ||
    !destination.startsWith(output + sep)
  ) {
    throw new Error('Pages asset directories must stay inside dist/client.');
  }
  renameSync(source, destination);
}

const html = readFileSync(join(output, 'index.html'), 'utf8');
const localUrls = [...html.matchAll(/(?:src|href)="(\/(?!\/)[^"]+)"/g)];
for (const [, url] of localUrls) {
  if (!url.startsWith(`${basePath}/`))
    throw new Error(`Unprefixed asset URL: ${url}`);
  const asset = decodeURIComponent(
    url.slice(basePath.length + 1).split(/[?#]/)[0],
  );
  accessSync(join(output, asset));
}
writeFileSync(join(output, '.nojekyll'), '');
console.log(
  `Validated index.html and ${localUrls.length} local asset references.`,
);
console.log('GitHub Pages output ready in dist/client.');
