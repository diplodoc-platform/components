import {execFileSync} from 'node:child_process';
import {copyFile, rm} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
// eslint-disable-next-line import/no-extraneous-dependencies -- Build tools come from the Components workspace root.
import {build} from 'esbuild';

await rm('build', {recursive: true, force: true});
const tsc = fileURLToPath(import.meta.resolve('typescript/bin/tsc'));
execFileSync(process.execPath, [tsc, '-p', 'tsconfig.json'], {stdio: 'inherit'});

const formats = [
    ['esm', 'mjs'],
    ['cjs', 'cjs'],
];

await Promise.all(
    formats.map(([format, extension]) =>
        build({
            entryPoints: ['src/Gallery.tsx'],
            outfile: `build/index.${extension}`,
            bundle: true,
            packages: 'external',
            format,
            sourcemap: true,
        }),
    ),
);

await copyFile('build/Gallery.d.ts', 'build/Gallery.d.mts');
await build({
    entryPoints: ['src/styles.css'],
    outfile: 'build/styles.css',
    bundle: true,
});
await copyFile('src/styles.d.ts', 'build/styles.d.ts');
