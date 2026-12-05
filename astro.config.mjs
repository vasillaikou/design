import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  build: { format: 'file' },
  site: process.env.PORTFOLIO_SITE,
  base: process.env.PORTFOLIO_BASE ?? '/',
});
