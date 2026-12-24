import { defineConfig } from 'vite';
import pkg from './package.json' with { type: 'json' };

export default defineConfig({
  // Ścieżki względne, bo GitHub Pages udostępnia stronę w podfolderze /JSbubble/.
  base: './',
  define: { __APP_VERSION__: JSON.stringify(pkg.version) },
});
