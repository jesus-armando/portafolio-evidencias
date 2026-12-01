# Portafolio de evidencias · Cómputo en la Nube

Sitio estático hecho con Astro.

**Sitio desplegado:** https://d2arcym23ixk3q.cloudfront.net

Los archivos de evidencia (`public/evidencias/`, PDF/MP4) no se versionan en este repositorio; solo el código.

- `src/data/portafolio.ts`: datos del alumno, capacidades, unidades y actividades. Aquí se agrega o actualiza todo.
- `public/evidencias/unidad-N/`: archivos (PDF/MP4) con nombre estándar `act-<número>_<slug>.<ext>`.
- Actividades sin `archivo` aparecen como "Pendiente". Para publicarlas, copia el archivo a `public/evidencias/` y agrega `archivo`.

## Construir

    npm install
    npm run build      # genera ./dist

## Subir a S3 y servir con CloudFront

    aws s3 sync dist/ s3://portafolio-evidencias-130655 --delete \
      --cache-control "public,max-age=300"
    aws s3 sync dist/_astro s3://portafolio-evidencias-130655/_astro \
      --cache-control "public,max-age=31536000,immutable"
    aws cloudfront create-invalidation --distribution-id E15NG4CE5BVVZD --paths "/*"

CloudFront: origen = bucket S3 con Origin Access Control (OAC), bucket privado,
*Default root object* = `index.html`. Todas las rutas del sitio son relativas,
así que funciona en la raíz del dominio.
