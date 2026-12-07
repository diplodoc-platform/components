import {execFileSync} from 'node:child_process';
import {copyFile, rm} from 'node:fs/promises';
// eslint-disable-next-line import/no-extraneous-dependencies -- Build tools come from the Components workspace root.
import {build} from 'esbuild';

await rm('build', {recursive: true, force: true});
execFileSync('tsc', ['-p', 'tsconfig.json'], {stdio: 'inherit'});

for (const [format, extension] of [
    ['esm', 'mjs'],
    ['cjs', 'cjs'],
]) {
    await build({
        entryPoints: ['src/Gallery.tsx'],
        outfile: `build/index.${extension}`,
        bundle: true,
        packages: 'external',
        format,
        sourcemap: true,
    });
}

await copyFile('build/Gallery.d.ts', 'build/Gallery.d.mts');
await build({
    entryPoints: ['src/styles.css'],
    outfile: 'build/styles.css',
    bundle: true,
});
await copyFile('src/styles.d.ts', 'build/styles.d.ts');
