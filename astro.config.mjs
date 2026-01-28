// @ts-check
import { defineConfig } from 'astro/config';
import UnoCSS from 'unocss/astro';

import icon from 'astro-icon';
import compressor from 'astro-compressor';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://onelife-fertility.web.app',
  outDir: 'build',
  integrations: [
    UnoCSS({injectReset: true}), 
    icon(),
    compressor(),
    sitemap(),
  ],
});