import { defineConfig, mergeConfig } from 'vite';
import { angularConfig } from '@nativescript/vite-angular';
import { protect, restore } from './postcss-masonkit.mjs';

export default defineConfig(({ mode }) =>
  mergeConfig(angularConfig({ mode }), {
    optimizeDeps: {
      // MasonKit must load as a single instance over the HMR server. Its root
      // import is served unbundled, so a pre-bundled subpath (e.g. `/angular`)
      // would carry a second copy.
      exclude: [
        '@triniwiz/nativescript-masonkit',
        '@triniwiz/nativescript-masonkit/angular',
        '@triniwiz/nativescript-masonkit/web',
        '@triniwiz/nativescript-masonkit/elements',
      ],
    },
    css: {
      postcss: {
        // Lets Tailwind layout utilities (flex, grid, gap, max-w, ...) reach
        // MasonKit views instead of being stripped for core layouts.
        plugins: [protect(), restore()],
      },
    },
  }),
);
