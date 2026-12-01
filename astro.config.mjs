import { defineConfig } from 'astro/config';

// Sitio 100% estático: `npm run build` genera ./dist, listo para subir a S3.
export default defineConfig({
  output: 'static',
  build: { format: 'file' }, // index.html, sin subcarpetas (más simple con S3 + CloudFront)
});
