# Portafolio Profesional — Emmanuel Seguro Urrego

Portafolio minimalista oscuro construido con **Next.js (App Router)**, **TypeScript** y **Tailwind CSS**, listo para desplegar en **Vercel**.

## Características principales

- **Selector de enfoque con color dinámico**: cambia el acento visual (`General` y `Fullstack` esmeralda, `Backend y datos` cobalto, `Power Platform` iris, `Calidad y pruebas` ámbar), el orden de logros en la Universidad EAFIT, el proyecto destacado, el diagrama activo y el botón principal de descarga de la hoja de vida.
- **Demostraciones interactivas con datos de ejemplo (`EafitInteractiveLab`)**: aplicación por roles, comparador animado de cargas rápidas (de 10 minutos a 6 segundos) y seguimiento de la migración de datos (más de 19.000 registros).
- **Galería visual de proyectos**: capturas reales de `PomodoroKanban`, `Blissens Flow`, `Libros Oriente` (`https://libros-oriente.vercel.app/`), `Candy's Cream Menú` y `PDV Scheduler`, más vistas previas fieles de `RunZone` y `DocuCloud` en `public/projects/`.
- **Buscador rápido (`Ctrl+K` / `⌘K`)**: navegación por teclado para cambiar de enfoque, abrir cualquier proyecto, ir a una sección, copiar el correo electrónico o descargar cualquiera de las 4 hojas de vida en PDF.
- **Diagramas interactivos de cómo trabajo**: 5 vistas paso a paso con decisiones de diseño y cuidados aplicados en cada proyecto.
- **Panel / Drawer de Casos de Estudio**: vista detallada por proyecto (*Contexto*, *Mi aporte*, *Stack*, *Resultado* y *Enlaces verificados*).
- **Descarga directa de 4 CVs reales en PDF**: ubicados en `public/cv/` y accesibles desde el lente activo, la sección de contacto y `Ctrl+K`.
- **Preparado para internacionalización (i18n)**: todo el contenido vive tipado en `src/data/locales/es.ts` y se consume mediante `getPortfolioContent("es")`, listo para añadir `en.ts` sin reescribir componentes.
- **Accesibilidad y rendimiento**: soporte completo de `prefers-reduced-motion`, transiciones con propiedades explícitas (sin `transition-all`), navegación por teclado y diseño responsivo para escritorio y móvil.

## Estructura del proyecto

```text
public/
  images/
    emmanuel-seguro.jpg
  projects/
    blissens-flow.png
    candys-cream.png
    docucloud.jpg
    libros-oriente.png
    pdv-scheduler.png
    pomodoro-kanban.png
    runzone.jpg
  cv/
    CV_Emmanuel_Seguro_Fullstack.pdf
    CV_Emmanuel_Seguro_Backend_Python.pdf
    CV_Emmanuel_Seguro_PowerPlatform.pdf
    CV_Emmanuel_Seguro_QA_Automation.pdf
src/
  app/
    globals.css
    icon.svg
    layout.tsx
    page.tsx
  components/
    ArchitectureExplorer.tsx
    BlueprintSchematic.tsx
    CaseStudyDrawer.tsx
    CommandPalette.tsx
    ContactFooter.tsx
    EafitInteractiveLab.tsx
    EducationSection.tsx
    ExperienceSection.tsx
    Header.tsx
    HeroWorkbench.tsx
    PortfolioStudio.tsx
    ProjectsSection.tsx
    SkillsSection.tsx
  data/
    index.ts
    types.ts
    locales/
      es.ts
  lib/
    clipboard.ts
    focusTrap.ts
```

## Desarrollo local

Requisitos: Node.js 20+ y npm.

```bash
npm install
npm run dev
```

Abre `http://localhost:3000` en tu navegador.

## Verificación de calidad

```bash
npm run lint
npm run build
```

## Despliegue en GitHub y Vercel

1. Crea un repositorio en GitHub (por ejemplo `emmanuelsegurou/portafolio-emmanuel`) y sube la rama principal:

   ```bash
   git add .
   git commit -m "feat: portafolio interactivo en Next.js"
   git branch -M main
   git remote add origin https://github.com/emmanuelsegurou/portafolio-emmanuel.git
   git push -u origin main
   ```

2. Inicia sesión en [Vercel](https://vercel.com), importa el repositorio `portafolio-emmanuel` y conserva la configuración detectada automáticamente para Next.js (`npm run build`).
3. Una vez publicado, asigna el dominio corto (por ejemplo `emmanuelseguro.vercel.app`) y agrégalo a la cabecera de tus 4 CVs.

## Privacidad y NDA

- Las soluciones desarrolladas durante la práctica en la Universidad EAFIT se presentan de forma estrictamente abstraída, sin código fuente interno, capturas privadas ni datos institucionales.
- La demostración pública de Blissens Flow opera exclusivamente con datos sintéticos y anonimizados.
- Se muestran únicamente los datos profesionales autorizados: nombre, Medellín (Antioquia), correo electrónico, LinkedIn y GitHub.
