import { defineConfig, fontProviders } from 'astro/config';

export default defineConfig({
  devToolbar: { enabled: false },
  // GitHub Pages serves the demo from /NovaMC4/; local builds stay at the root.
  base: process.env.BASE_PATH || '/',
  // Canonical link, share card, sitemap and Google data point here (plus base).
  // shortcut: GitHub Pages address for now; when novaelectricals.in is live, set it here and build with BASE_PATH unset.
  site: 'https://tanishchudiwal.github.io',
  // One less round trip before first paint: matters on slow mobile networks.
  build: { inlineStylesheets: 'always' },
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Poppins',
      cssVariable: '--font-poppins',
      weights: [500, 600, 700],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['sans-serif'],
    },
  ],
});
