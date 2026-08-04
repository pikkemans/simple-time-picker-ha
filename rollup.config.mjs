import { readFileSync } from 'node:fs';

import resolve from '@rollup/plugin-node-resolve';
import typescript from '@rollup/plugin-typescript';
import terser from '@rollup/plugin-terser';

const { version } = JSON.parse(readFileSync('./package.json', 'utf8'));

export default {
  input: 'src/simple-time-picker-card.ts',
  output: {
    file: 'dist/simple-time-picker-card.js',
    format: 'es',
    banner: `/*! simple-time-picker-card v${version} | MIT | https://github.com/pikkemans/simple-time-picker-ha */`,
    sourcemap: false,
  },
  plugins: [
    resolve(),
    typescript({
      // Rollup owns emit, so the tsconfig's noEmit-adjacent settings are
      // overridden here rather than fought with.
      noEmitOnError: true,
      declaration: false,
      declarationMap: false,
      exclude: ['**/*.test.ts'],
    }),
    terser({
      ecma: 2022,
      format: { comments: /^!/ },
    }),
  ],
};
