// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  // Served to the tailnet only, by Tailscale Serve on the NAS ("home").
  site: 'https://home.tailad1114.ts.net',
  output: 'static',
  build: {
    // Emits /recipes/foo/index.html so the static file server gives clean URLs.
    format: 'directory',
  },
});
