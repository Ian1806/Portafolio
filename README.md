# freelance-developer-portfolio

Minimalist personal portfolio for a freelance developer, built with Astro and a warm coffee-inspired visual identity.

![Vista previa del portafolio](docs/captura.jpg)

*Vista previa con contenido de ejemplo.*

## Tecnologías

Astro 7, TypeScript, CSS y JavaScript nativo. Sin React ni Vue. Fuentes Lora y DM Sans (SIL OFL) alojadas en el proyecto.

## Requisitos

- [Node.js](https://nodejs.org) 22.12 o superior (con npm)
- [Git](https://git-scm.com)

## Instalación y comandos

```bash
npm install        # instala las dependencias (solo la primera vez)
npm run dev        # desarrollo: http://localhost:4321
npm run build      # producción: genera la carpeta dist/
npm run preview    # revisa la versión de producción
npm run check      # revisión de tipos (ofrece instalar @astrojs/check)
```

Tras el primer `npm install`, guarda `package-lock.json` en Git:

```bash
git add package-lock.json
git commit -m "Añadir lockfile"
```

## Estructura

```text
public/            favicon e imágenes
src/
  assets/fonts/    tipografías
  components/      una sección por componente
  data/            todo el contenido editable
  layouts/         HTML base y SEO
  pages/           index.astro
  scripts/         menú, animaciones y formulario
  styles/          variables, estilos y animaciones
```

## Personalizar el contenido

| Qué | Archivo |
|---|---|
| Nombre, logotipo, frases, correo, foto, formulario | `src/data/site.ts` |
| Sobre mí y menú | `src/data/site.ts` |
| Tecnologías | `src/data/skills.ts` |
| Servicios | `src/data/services.ts` |
| Colores | `src/styles/variables.css` |
| Imagen para redes (1200×630) | `public/images/og.png` |

La imagen `og.png` dice "Desarrolladora web freelance" sin nombre; sustitúyela cuando quieras.

**Foto:** copia tu imagen (proporción 4:5, idealmente WebP de menos de 200 KB) a `public/images/` y cambia `photo` en `site.ts`.

### Agregar proyectos

Copia un bloque en `src/data/projects.ts`. Pon la captura (16:10) en `public/images/`, completa `demoUrl` y `repoUrl`, y quita `example: true`. Sin URL se muestra como "pendiente".

### Enlaces sociales

Cambia `TU-USUARIO` en `src/data/socialLinks.ts` y borra las plataformas que no uses. En GitHub y LinkedIn conserva el nombre para que sigan apareciendo en Contacto.

### Formulario

1. Crea un formulario en [Formspree](https://formspree.io).
2. Copia su URL en `formEndpoint` dentro de `src/data/site.ts`.
3. Haz un envío de prueba.

Sin esa URL el sitio avisa de que el mensaje no se envió.

## Publicar en GitHub

Con [GitHub CLI](https://cli.github.com):

```bash
gh auth login
gh repo create freelance-developer-portfolio --public --source=. --remote=origin --push --description "Minimalist personal portfolio for a freelance developer, built with Astro and a warm coffee-inspired visual identity."
```

Sin GitHub CLI: crea en github.com un repositorio **vacío** con ese nombre y ejecuta (cambia `TU-USUARIO`):

```bash
git remote add origin https://github.com/TU-USUARIO/freelance-developer-portfolio.git
git push -u origin main
```

Nunca escribas tokens dentro del código.

## Desplegar

En Netlify, Vercel o Cloudflare Pages: importa el repositorio, con comando `npm run build` y carpeta de salida `dist`.

**Dominio propio:** conéctalo en el panel del hosting y define la variable `SITE_URL=https://tudominio.com`. Así se generan la URL canónica y la imagen de Open Graph.

En GitHub Pages con un repositorio de proyecto también hay que configurar `base` en `astro.config.mjs` ([guía oficial](https://docs.astro.build/en/guides/deploy/github/)).

## Créditos de iconos

Simple Icons (CC0), Font Awesome Free (CC BY 4.0) y VS Code Codicons (CC BY 4.0). Las marcas pertenecen a sus propietarios.
