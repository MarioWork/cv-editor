import babel from '@rolldown/plugin-babel';
import react, { reactCompilerPreset } from '@vitejs/plugin-react';
import path from 'node:path';
import { defineConfig } from 'vitest/config';
import { cvFilePlugin } from './server/cvFile/cvFile.plugin.ts';
import { cvPdfPlugin } from './server/cvPdf/cvPdf.plugin.ts';

const WATCH_INTERVAL_MS = 300;

const alias = {
  '@application': path.resolve(import.meta.dirname, 'src/application'),
  '@app-types': path.resolve(import.meta.dirname, 'src/types'),
  '@assets': path.resolve(import.meta.dirname, 'src/assets'),
  '@components': path.resolve(import.meta.dirname, 'src/common/components'),
  '@data': path.resolve(import.meta.dirname, 'data'),
  '@pages': path.resolve(import.meta.dirname, 'src/pages'),
  '@api': path.resolve(import.meta.dirname, 'src/common/api'),
  '@services': path.resolve(import.meta.dirname, 'src/common/api/services'),
  '@test-utils': path.resolve(import.meta.dirname, 'src/testUtils'),
  '@utils': path.resolve(import.meta.dirname, 'src/common/utils'),
};

export default defineConfig({
  // GitHub Pages serves the demo under /cv-editor/.
  base: process.env.VITE_PROJECT_PATH ?? '/',
  plugins: [
    react(),
    // React Compiler: components and hooks are memoized at build time, so no manual useMemo/useCallback.
    babel({ presets: [reactCompilerPreset()] }),
    cvFilePlugin(),
    cvPdfPlugin(),
  ],
  resolve: { alias },
  server: {
    watch: {
      // The editor reloads cv.json itself; the page must not hot-reload when Save writes it.
      ignored: ['**/data/cv.json', '**/data/cv.json.*.tmp'],
      // Windows file events sometimes miss quick writes (stale code until restart); polling never does.
      usePolling: true,
      interval: WATCH_INTERVAL_MS,
    },
  },
  test: {
    globals: true,
    setupFiles: ['./src/setupTests.ts'],
    restoreMocks: true,
    unstubGlobals: true,
    css: false,
    // `.test.ts` runs on `node`, `.test.tsx` on jsdom.
    projects: [
      {
        extends: true,
        test: { name: 'node', environment: 'node', include: ['src/**/*.test.ts', 'server/**/*.test.ts'] },
      },
      { extends: true, test: { name: 'dom', environment: 'jsdom', include: ['src/**/*.test.tsx'] } },
    ],
  },
});
