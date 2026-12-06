# ITCR Atlas

Guía estudiantil independiente de la organización del ITCR y su movimiento estudiantil. El sitio ofrece contenido en español e inglés y preferencias de tema claro, oscuro o del sistema.

## Desarrollo

Requiere Node.js 22 y pnpm. Ejecutá `pnpm install`, `pnpm dev` y abrí la dirección indicada. `pnpm test` valida el directorio y sus relaciones; `pnpm build` genera el sitio estático en `out/`. Para revisarlo localmente, ejecutá `pnpm serve` después de compilar.

## Publicación

GitHub Actions ejecuta pruebas y publica `out/` en GitHub Pages. El flujo toma el nombre del repositorio para `NEXT_PUBLIC_BASE_PATH` y el propietario para `NEXT_PUBLIC_SITE_URL`. Para compilar para otro destino, definí esas variables: por ejemplo, `NEXT_PUBLIC_BASE_PATH=/repositorio NEXT_PUBLIC_SITE_URL=https://usuario.github.io pnpm build`. Para una página en la raíz del dominio, dejá `NEXT_PUBLIC_BASE_PATH` vacío. El archivo `.nojekyll` permite servir los recursos de Next.js.

## Datos y fuentes

`data/contenido.json` contiene los órganos y relaciones del movimiento estudiantil; `data/asociaciones.json` contiene el directorio. Los nombres de usuario de Instagram se validan antes de publicar y los enlaces de asociaciones se derivan de nombre, carrera y sede. El organigrama institucional en `/itcr/` utiliza diagramas interactivos de nodos, con vistas por rama y búsqueda bilingüe. Los nodos y relaciones están documentados en [las fuentes del ITCR](docs/tec-sources.md). Consultá la normativa vigente antes de realizar trámites.

Para regenerar las tres imágenes sociales con la marca ITCR, ejecutá `node scripts/generate-og.mjs`.
