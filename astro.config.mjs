import { defineConfig, fontProviders } from 'astro/config';

export default defineConfig({
  devToolbar: { enabled: false },
  // GitHub Pages serves the demo from /NovaMC4/; local builds stay at the root.
  base: process.env.BASE_PATH || '/',
  // One less round trip before first paint: matters on slow mobile networks.
  build: { inlineStylesheets: 'always' },
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Poppins',
      cssVariable: '--font-poppins',
      weights: [500, 600, 700],
      styles: ['normal'],
      subsets: ['latin', 'devanagari'],
      fallbacks: ['sans-serif'],
    },
  ],
});
