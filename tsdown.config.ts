import { defineConfig } from 'tsdown';

export default defineConfig({
    dts: true,
    entry: ['src/lib/index.ts'],
    format: ['esm', 'cjs'],
    minify: true,
    root: 'src',
    sourcemap: true,
});
