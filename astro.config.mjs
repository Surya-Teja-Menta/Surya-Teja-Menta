import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://suryatejamenta.co.in',
  // about.html and archive.html keep the addresses the old site used.
  build: { format: 'file' },
});
