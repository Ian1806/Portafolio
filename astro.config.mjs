import { defineConfig } from 'astro/config';

// Cuando tengas dominio, define SITE_URL en tu hosting (o escríbelo aquí).
export default defineConfig({
  site: process.env.SITE_URL || undefined,
});
