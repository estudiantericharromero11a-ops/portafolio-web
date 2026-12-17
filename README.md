# Hoja de vida y portafolio

Portafolio web hecho con React, TypeScript, Vite y Tailwind CSS.

## Ejecutar localmente

Requiere Node.js 20.19+ o 22.12+.

```bash
npm install
npm run dev
```

Vite muestra la dirección local en la terminal. Para validar y generar la versión
de producción:

```bash
npm run lint
npm run build
npm run preview
```

## Contenido

- Perfil, experiencia, habilidades, proyectos, formación, idiomas, certificaciones e investigación: `src/data/portfolioData.ts`.
- Retrato: `public/richar-profile.jpg`.
- Logo y favicon: `src/components/DevSysLogo.tsx` y `public/favicon.svg`.
- El CV en pantalla, PDF y Markdown utiliza los mismos datos del perfil.
