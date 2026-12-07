# Atlas ITCR

Una guía independiente para explorar cómo se organizan el ITCR y su movimiento estudiantil.

**Dos estructuras, en un solo lugar:**

- **Movimiento estudiantil** — órganos de representación, asociaciones e historia.
- **Institución** — dependencias, unidades y relaciones del ITCR.

Los diagramas son interactivos y se pueden buscar en español o inglés. El sitio también admite tema claro, oscuro y del sistema.

## Desarrollo

Necesitás Node.js 22 o superior y pnpm.

```bash
pnpm install
pnpm dev
```

Abrí la dirección que aparece en la terminal. Para validar y generar el sitio estático:

```bash
pnpm test
pnpm build
pnpm serve
```

`pnpm serve` sirve la compilación de `out/` en `http://127.0.0.1:4173`.

## Datos

El contenido vive en [`data/`](data/): los órganos y relaciones del movimiento estudiantil, el directorio de asociaciones y la estructura institucional. Los registros de investigación se mantienen junto a los datos correspondientes.

## Publicación

GitHub Actions ejecuta las pruebas y publica el sitio en GitHub Pages. Para compilar para otro destino, configurá `NEXT_PUBLIC_SITE_URL` y, si el sitio se sirve desde un subdirectorio, `NEXT_PUBLIC_BASE_PATH`:

```bash
NEXT_PUBLIC_SITE_URL=https://usuario.github.io NEXT_PUBLIC_BASE_PATH=/repositorio pnpm build
```

Para un sitio en la raíz del dominio, dejá `NEXT_PUBLIC_BASE_PATH` vacío. Las imágenes para compartir se regeneran con `node scripts/generate-og.mjs`.

---

Atlas ITCR es un proyecto independiente y no está afiliado al Tecnológico de Costa Rica.
