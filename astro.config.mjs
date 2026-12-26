import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://18586267001-collab.github.io',
  markdown: {
    shikiConfig: {
      theme: 'github-dark',
      wrap: true,
    },
  },
});
