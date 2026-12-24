import type { PortfolioContent } from "../types";

export const esContent: PortfolioContent = {
  locale: "es",
  meta: {
    title:
      "Emmanuel Seguro Urrego | Desarrollo de Software, Datos y Automatización",
    description:
      "Portafolio de Emmanuel Seguro Urrego, Tecnólogo en Análisis y Desarrollo de Software en Medellín. Experiencia en la Universidad EAFIT creando aplicaciones web, automatizaciones y soluciones de datos.",
  },
  identity: {
    fullName: "Emmanuel Seguro Urrego",
    brandName: "Emmanuel Seguro",
    location: "Medellín, Antioquia, Colombia",
    email: "emmanuel.segurou@gmail.com",
    photoSrc: "/images/emmanuel-seguro.jpg",
    photoAlt: "Retrato de Emmanuel Seguro Urrego",
    linkedinUrl: "https://www.linkedin.com/in/emmanuel-seguro-urrego",
    linkedinDisplay: "linkedin.com/in/emmanuel-seguro-urrego",
    githubUrl: "https://github.com/emmanuelsegurou",
    githubDisplay: "github.com/emmanuelsegurou",
  },
  nav: {
    experience: "Experiencia",
    projects: "Proyectos",
    architecture: "Cómo trabajo",
    skills: "Tecnologías",
    education: "Formación",
    contact: "Contacto",
    commandTrigger: "Buscar",
  },
  cvDocuments: [
    {
      id: "fullstack",
      label: "Hoja de vida Fullstack",
      shortLabel: "Fullstack",
      filename: "CV_Emmanuel_Seguro_Fullstack.pdf",
      href: "/cv/CV_Emmanuel_Seguro_Fullstack.pdf",
      focusSummary:
        "Para roles donde se construye la aplicación completa: servidor, base de datos y pantalla final.",
    },
    {
      id: "backend",
      label: "Hoja de vida Backend y datos",
      shortLabel: "Backend y datos",
      filename: "CV_Emmanuel_Seguro_Backend_Python.pdf",
      href: "/cv/CV_Emmanuel_Seguro_Backend_Python.pdf",
      focusSummary:
        "Para roles enfocados en Python, servidores, bases de datos y migraciones de información.",
    },
    {
      id: "power-platform",
      label: "Hoja de vida Power Platform",
      shortLabel: "Power Platform",
      filename: "CV_Emmanuel_Seguro_PowerPlatform.pdf",
      href: "/cv/CV_Emmanuel_Seguro_PowerPlatform.pdf",
      focusSummary:
        "Para automatizar procesos internos con Power Apps, Power Automate y SharePoint.",
    },
    {
      id: "qa",
      label: "Hoja de vida Calidad y pruebas",
      shortLabel: "Calidad y pruebas",
      filename: "CV_Emmanuel_Seguro_QA_Automation.pdf",
      href: "/cv/CV_Emmanuel_Seguro_QA_Automation.pdf",
      focusSummary:
        "Para asegurar que cada entrega funcione bien mediante pruebas automáticas y revisión de datos.",
    },
  ],
  lenses: [
    {
      id: "general",
      label: "General",
      shortLabel: "General",
      heroHeadline:
        "Creo aplicaciones web, automatizaciones y soluciones de datos listas para usarse.",
      heroSummary:
        "Soy Tecnólogo en Análisis y Desarrollo de Software con experiencia en la Universidad EAFIT construyendo soluciones reales.",
      ctaLabel: "Descargar hoja de vida (PDF)",
      cvHref: "/cv/CV_Emmanuel_Seguro_Fullstack.pdf",
      cvFilename: "CV_Emmanuel_Seguro_Fullstack.pdf",
      workbenchTitle: "Vista general de mi trabajo",
      workbenchFocus:
        "Un recorrido rápido por mi experiencia en la Universidad EAFIT y los proyectos que he llevado a producción.",
      featuredProjectId: "pomodoro-kanban",
      defaultArchitectureId: "general-systems",
      achievementOrder: [
        "sinapsis-etl",
        "power-apps-prod",
        "power-automate-batch",
        "qa-alm-ai",
      ],
      projectOrder: [
        "pomodoro-kanban",
        "blissens-flow",
        "runzone",
        "docucloud",
        "pdv-scheduler",
        "libros-oriente",
        "candys-cream",
      ],
      skillCategoryOrder: [
        "backend-data",
        "frontend-web",
        "power-platform",
        "qa-devops",
        "ai-methods",
      ],
    },
    {
      id: "backend",
      label: "Backend y datos",
      shortLabel: "Backend y datos",
      heroHeadline:
        "Construyo servidores rápidos y procesos confiables de datos en Python.",
      heroSummary:
        "Organicé más de 19.000 registros en la Universidad EAFIT y lideré el servidor de Blissens Flow.",
      ctaLabel: "Hoja de vida Backend y datos (PDF)",
      cvHref: "/cv/CV_Emmanuel_Seguro_Backend_Python.pdf",
      cvFilename: "CV_Emmanuel_Seguro_Backend_Python.pdf",
      workbenchTitle: "Enfoque en servidores y datos",
      workbenchFocus:
        "Cómo estructuro bases de datos, organizo cargas masivas de información y conecto servicios de forma segura.",
      featuredProjectId: "blissens-flow",
      defaultArchitectureId: "sinapsis-etl",
      achievementOrder: [
        "sinapsis-etl",
        "power-automate-batch",
        "qa-alm-ai",
        "power-apps-prod",
      ],
      projectOrder: [
        "blissens-flow",
        "pdv-scheduler",
        "runzone",
        "docucloud",
        "pomodoro-kanban",
        "libros-oriente",
        "candys-cream",
      ],
      skillCategoryOrder: [
        "backend-data",
        "qa-devops",
        "ai-methods",
        "frontend-web",
        "power-platform",
      ],
    },
    {
      id: "fullstack",
      label: "Fullstack",
      shortLabel: "Fullstack",
      heroHeadline:
        "Diseño y programo aplicaciones web completas, rápidas y fáciles de usar.",
      heroSummary:
        "Conecto el servidor, la base de datos y la pantalla final para resolver problemas reales de punta a punta.",
      ctaLabel: "Hoja de vida Fullstack (PDF)",
      cvHref: "/cv/CV_Emmanuel_Seguro_Fullstack.pdf",
      cvFilename: "CV_Emmanuel_Seguro_Fullstack.pdf",
      workbenchTitle: "Enfoque en aplicaciones completas",
      workbenchFocus:
        "Del diseño en pantalla a la lógica del servidor y la publicación en la nube.",
      featuredProjectId: "pomodoro-kanban",
      defaultArchitectureId: "blissens-architecture",
      achievementOrder: [
        "power-apps-prod",
        "sinapsis-etl",
        "qa-alm-ai",
        "power-automate-batch",
      ],
      projectOrder: [
        "pomodoro-kanban",
        "blissens-flow",
        "runzone",
        "docucloud",
        "libros-oriente",
        "candys-cream",
        "pdv-scheduler",
      ],
      skillCategoryOrder: [
        "frontend-web",
        "backend-data",
        "qa-devops",
        "ai-methods",
        "power-platform",
      ],
    },
    {
      id: "power-platform",
      label: "Power Platform",
      shortLabel: "Power Platform",
      heroHeadline:
        "Convierto procesos manuales en aplicaciones y flujos automáticos.",
      heroSummary:
        "En la Universidad EAFIT llevé aplicaciones a producción y bajé cargas de 10 minutos a 6 segundos.",
      ctaLabel: "Hoja de vida Power Platform (PDF)",
      cvHref: "/cv/CV_Emmanuel_Seguro_PowerPlatform.pdf",
      cvFilename: "CV_Emmanuel_Seguro_PowerPlatform.pdf",
      workbenchTitle: "Enfoque en automatización empresarial",
      workbenchFocus:
        "Aplicaciones internas con permisos por persona, automatización rápida de tareas repetitivas y orden entre pruebas y producción.",
      featuredProjectId: "blissens-flow",
      defaultArchitectureId: "power-automate-batch",
      achievementOrder: [
        "power-automate-batch",
        "power-apps-prod",
        "qa-alm-ai",
        "sinapsis-etl",
      ],
      projectOrder: [
        "blissens-flow",
        "pdv-scheduler",
        "pomodoro-kanban",
        "docucloud",
        "runzone",
        "libros-oriente",
        "candys-cream",
      ],
      skillCategoryOrder: [
        "power-platform",
        "backend-data",
        "ai-methods",
        "qa-devops",
        "frontend-web",
      ],
    },
    {
      id: "qa",
      label: "Calidad y pruebas",
      shortLabel: "Calidad y pruebas",
      heroHeadline:
        "Me aseguro de que cada aplicación funcione bien antes de salir al público.",
      heroSummary:
        "Creo pruebas automáticas y reviso los datos a fondo para entregar software confiable en producción.",
      ctaLabel: "Hoja de vida Calidad y pruebas (PDF)",
      cvHref: "/cv/CV_Emmanuel_Seguro_QA_Automation.pdf",
      cvFilename: "CV_Emmanuel_Seguro_QA_Automation.pdf",
      workbenchTitle: "Enfoque en calidad y pruebas",
      workbenchFocus:
        "Verificación automática de pantallas, lógica de negocio y consistencia de datos antes de cada lanzamiento.",
      featuredProjectId: "pomodoro-kanban",
      defaultArchitectureId: "qa-automation-flow",
      achievementOrder: [
        "qa-alm-ai",
        "sinapsis-etl",
        "power-automate-batch",
        "power-apps-prod",
      ],
      projectOrder: [
        "pomodoro-kanban",
        "blissens-flow",
        "docucloud",
        "libros-oriente",
        "runzone",
        "pdv-scheduler",
        "candys-cream",
      ],
      skillCategoryOrder: [
        "qa-devops",
        "backend-data",
        "ai-methods",
        "frontend-web",
        "power-platform",
      ],
    },
  ],
  experience: {
    heading: "Experiencia",
    intro:
      "Durante mi práctica en la Universidad EAFIT construí aplicaciones usadas por personas reales, organicé miles de registros y automaticé tareas que antes tomaban mucho tiempo.",
    eafit: {
      organization: "Universidad EAFIT",
      role: "Aprendiz de Desarrollo de Software",
      area: "Equipo de Soluciones de Software y Automatizaciones",
      period: "Mayo a noviembre de 2026",
      location: "Medellín, Antioquia",
      ndaNote:
        "Por acuerdo de confidencialidad con la Universidad EAFIT, aquí muestro la lógica y simulaciones con datos de ejemplo, sin código ni pantallas privadas.",
      achievements: [
        {
          id: "sinapsis-etl",
          title: "Migración de información histórica hacia Sinapsis (PURE)",
          metric: "Más de 19.000 registros consolidados",
          summary:
            "Programé procesos en Python para leer, limpiar y organizar la producción académica e institucional antes de enviarla al sistema Sinapsis, asegurando que la carga se pudiera pausar y reanudar sin duplicar información.",
          details:
            "En total quedaron listos para producción 8.179 tesis de grado, 203 productos de software, 94 obras literarias, artísticas y audiovisuales, y 10.823 eventos y actividades académicas, con documentación clara para el equipo.",
          lenses: ["general", "backend", "fullstack", "qa"],
        },
        {
          id: "power-automate-batch",
          title: "Cargas masivas mucho más rápidas y reportes confiables",
          metric: "De 10 minutos a 6 segundos por carga",
          summary:
            "Rediseñé flujos en Power Automate para agrupar registros en vez de guardar uno por uno: pasamos de unas 2.000 operaciones a solo 4 envíos por lote, y generamos reportes en Excel en 12 segundos.",
          details:
            "Además revisé reportes históricos contrastándolos con archivos de control, depurando de 6.118 a 6.064 registros reales, y dejé la configuración dinámica lista para pasar entre entornos de prueba y producción sin editar manualmente.",
          lenses: ["general", "power-platform", "backend", "qa"],
        },
        {
          id: "power-apps-prod",
          title: "Aplicaciones internas en uso real con Power Apps",
          metric: "Asambleas en producción · Conferencias en QA",
          summary:
            "Diseñé aplicaciones internas en Power Apps y SharePoint Online reemplazando formularios sueltos y hojas de Excel manuales: llevé a producción Asambleas Estudiantiles (con soporte en jornada real) y desplegué y validé en QA Conferencias de Posgrado junto a usuarios reales.",
          details:
            "Cada perfil ve únicamente las pantallas y acciones que le corresponden. Acompañé el lanzamiento y el soporte en jornadas reales, y también aporté en Evaluaciones Formativas y el prototipo de Capacitaciones de Tecnología.",
          lenses: ["general", "power-platform", "fullstack"],
        },
        {
          id: "qa-alm-ai",
          title: "Pruebas automáticas, orden de entregas e inteligencia artificial",
          metric: "Playwright, Azure DevOps e inteligencia artificial",
          summary:
            "Creé pruebas automáticas con Playwright para verificar los recorridos clave antes de mostrarlos a usuarios reales, manteniendo el control de cambios y versiones entre ambientes en Azure DevOps.",
          details:
            "También estandaricé formas de trabajar con especificaciones claras y asistentes de inteligencia artificial (GitHub Copilot, Claude Code y Antigravity conectados mediante servidores MCP a Power Platform, Azure DevOps y Figma), compartiendo guías con el equipo.",
          lenses: ["general", "qa", "power-platform", "fullstack", "backend"],
        },
      ],
    },
    freelance: {
      title: "Proyectos independientes",
      period: "Abril a diciembre de 2026",
      summary:
        "Creación de dos sitios web comerciales pensados para usarse cómodamente desde el celular: Libros Oriente (catálogo con pedidos directos por WhatsApp) y Candy's Cream Menú (menú digital interactivo).",
    },
  },
  architecture: {
    heading: "Cómo pienso y construyo cada solución",
    intro:
      "Haz clic en cada paso para ver cómo resuelvo el problema, qué decisión tomé y cómo protejo la información.",
    nodeInstruction:
      "Selecciona cualquier paso para leer la explicación completa.",
    decisionLabel: "Por qué lo diseñé así",
    safeguardLabel: "Cómo cuidé el resultado",
    techLabel: "Herramientas",
    diagrams: [
      {
        id: "general-systems",
        blueprintCode: "01",
        flowTag: "Datos, web, automatización y calidad",
        title: "Cómo conecto datos, web, automatización y calidad",
        shortTitle: "Visión general",
        scopeNote: "Resumen de mis cuatro frentes de trabajo",
        summary:
          "Así abordo los proyectos en los que participo: primero entiendo la información, luego construyo la herramienta, automatizo lo repetitivo y pruebo todo antes de entregarlo.",
        outcome:
          "Más de 19.000 registros organizados en la Universidad EAFIT, aplicaciones usadas por equipos reales y cargas que bajaron de 10 minutos a 6 segundos.",
        nodes: [
          {
            id: "gen-data",
            code: "01",
            title: "Datos y servidor en Python",
            layer: "Base de datos y lógica",
            protocol: "Información limpia",
            summary:
              "Preparo la información y creo los servicios que la guardan, la consultan y la procesan de manera ordenada.",
            engineeringDecision:
              "Mantener las reglas del negocio separadas del servidor web para que el código sea fácil de entender y mantener con el tiempo.",
            safeguard:
              "Validaciones previas y registros de avance para no perder información ni crear duplicados en cargas grandes.",
            technologies: ["Python", "FastAPI", "Pandas", "SQL", "PostgreSQL"],
          },
          {
            id: "gen-web",
            code: "02",
            title: "Aplicaciones web claras",
            layer: "Pantalla para el usuario",
            protocol: "Conexión segura",
            summary:
              "Construyo pantallas rápidas, responsivas y fáciles de recorrer tanto en computador como en celular.",
            engineeringDecision:
              "Organizar cada pantalla en piezas reutilizables con diseño accesible y tipografía cómoda de leer.",
            safeguard:
              "Pruebas en distintos tamaños de pantalla y uso exclusivo de datos de ejemplo en demostraciones públicas.",
            technologies: [
              "React 19",
              "Vue 3",
              "Angular 20",
              "TypeScript",
              "Next.js",
            ],
          },
          {
            id: "gen-pp",
            code: "03",
            title: "Automatización de procesos",
            layer: "Ahorro de tiempo",
            protocol: "Procesos por lotes",
            summary:
              "Reemplazo tareas manuales en formularios y hojas de Excel con aplicaciones y flujos automáticos en Microsoft Power Platform.",
            engineeringDecision:
              "Agrupar operaciones en lotes y guardar la configuración por ambiente en un solo lugar para mover cambios con seguridad.",
            safeguard:
              "Permisos claros según el rol de cada persona y verificación de cifras frente a archivos de control.",
            technologies: [
              "Power Apps",
              "Power Automate",
              "SharePoint Online",
              "Azure DevOps",
            ],
          },
          {
            id: "gen-qa",
            code: "04",
            title: "Pruebas y acompañamiento",
            layer: "Calidad final",
            protocol: "Entrega confiable",
            summary:
              "Compruebo cada flujo con pruebas automáticas y apoyo al equipo con documentación clara antes de salir a producción.",
            engineeringDecision:
              "Escribir primero qué debe hacer la aplicación y apoyarme en asistentes de inteligencia artificial con reglas claras.",
            safeguard:
              "Seguimiento de cada ajuste en Azure DevOps y respeto total por la confidencialidad de los datos.",
            technologies: ["Playwright", "Pytest", "Vitest", "Azure DevOps"],
          },
        ],
      },
      {
        id: "sinapsis-etl",
        blueprintCode: "02",
        flowTag: "Migración segura paso a paso",
        title: "Cómo organicé más de 19.000 registros sin perder datos",
        shortTitle: "Migración de datos",
        scopeNote: "Proceso explicado sin datos privados (Universidad EAFIT)",
        summary:
          "Un programa en Python que lee archivos históricos en Excel, los limpia, evita duplicados y los envía con cuidado al sistema académico destino.",
        outcome:
          "Más de 19.000 registros listos para producción: 8.179 tesis, 203 productos de software, 94 obras y 10.823 eventos y actividades.",
        nodes: [
          {
            id: "etl-extract",
            code: "01",
            title: "Lectura de archivos en Excel",
            layer: "Entrada de datos",
            protocol: "Tablas ordenadas",
            summary:
              "El proceso lee distintas colecciones académicas desde un mismo punto de entrada y unifica nombres de columnas y formatos.",
            engineeringDecision:
              "Separar la lógica por tipo de colección manteniendo un único coordinador para que cualquier persona del equipo pueda ejecutarlo.",
            safeguard:
              "Revisión previa de organizaciones, escuelas y autores para evitar referencias incompletas antes de enviar nada.",
            technologies: ["Python", "Pandas", "OpenPyXL"],
          },
          {
            id: "etl-transform",
            code: "02",
            title: "Limpieza y organización",
            layer: "Preparación",
            protocol: "Validación",
            summary:
              "Cada registro se transforma al formato que espera la plataforma destino conservando toda su información adicional.",
            engineeringDecision:
              "Guardar clasificaciones o datos complementarios dentro de notas estructuradas para no perder contexto histórico.",
            safeguard:
              "Reglas automáticas que detectan registros repetidos y comprueban campos obligatorios antes del envío.",
            technologies: ["Python", "JSON", "Validación de datos"],
          },
          {
            id: "etl-resilience",
            code: "03",
            title: "Control de ritmo y guardado de avance",
            layer: "Ejecución segura",
            protocol: "4 envíos por segundo",
            summary:
              "El envío se hace a un ritmo controlado para no saturar el servicio destino, guardando el progreso de cada registro.",
            engineeringDecision:
              "Anotar qué registros ya fueron procesados permite pausar una carga larga y continuar exactamente donde quedó.",
            safeguard:
              "Reanudación segura sin repetir registros ya guardados en la plataforma destino.",
            technologies: ["Python", "Puntos de control", "Control de ritmo"],
          },
          {
            id: "etl-delivery",
            code: "04",
            title: "Publicación ordenada por ambientes",
            layer: "Entrega final",
            protocol: "Pruebas y producción",
            summary:
              "Los cambios pasan primero por un ambiente de pruebas y luego a producción, siempre documentados y trazables.",
            engineeringDecision:
              "Separar configuraciones por ambiente en Azure DevOps junto con una guía paso a paso para el equipo.",
            safeguard:
              "Verificación completa por cada colección antes de confirmar la consolidación final.",
            technologies: ["Servicios web", "Azure DevOps", "Git"],
          },
        ],
      },
      {
        id: "blissens-architecture",
        blueprintCode: "03",
        flowTag: "De Excel a una plataforma de seguimiento",
        title: "De un archivo Excel a una plataforma de seguimiento clínico",
        shortTitle: "Blissens Flow",
        scopeNote: "Demostración pública solo con datos inventados de ejemplo",
        summary:
          "En vez de revisar hojas de cálculo a mano, el equipo sube su agenda en Excel y la plataforma organiza automáticamente a quién contactar primero y qué horarios están libres.",
        outcome:
          "Procesa 885 citas y 255 pacientes de ejemplo en cerca de un segundo, lista para usarse desde el navegador.",
        nodes: [
          {
            id: "bf-etl",
            code: "01",
            title: "Carga inteligente de Excel",
            layer: "Entrada",
            protocol: "Lectura rápida",
            summary:
              "Valida el archivo subido y actualiza citas y tratamientos sin borrar las llamadas o notas que el equipo ya había registrado.",
            engineeringDecision:
              "Procesar todo el archivo en una sola operación segura con Pandas para que los datos nunca queden a medio actualizar.",
            safeguard:
              "Revisión automática del formato de cada columna y aislamiento total de datos ficticios en la versión pública.",
            technologies: ["Python", "Pandas", "OpenPyXL", "Pydantic"],
          },
          {
            id: "bf-rules",
            code: "02",
            title: "Reglas de prioridad y cupos libres",
            layer: "Lógica del negocio",
            protocol: "Cálculo automático",
            summary:
              "Ordena los pacientes según urgencia y seguimiento, y encuentra automáticamente espacios disponibles en la agenda.",
            engineeringDecision:
              "Separar estas reglas del servidor web para probarlas con facilidad y ajustar criterios sin romper la pantalla.",
            safeguard:
              "Pruebas automáticas con Pytest que verifican cada regla cada vez que se hace un cambio.",
            technologies: ["FastAPI", "SQLAlchemy", "Pytest"],
          },
          {
            id: "bf-db",
            code: "03",
            title: "Base de datos y acceso por rol",
            layer: "Almacenamiento",
            protocol: "Inicio de sesión",
            summary:
              "Guarda el historial de citas, pacientes y gestiones con cuentas diferenciadas para cada integrante del equipo.",
            engineeringDecision:
              "Compatible tanto con una base local sencilla para pruebas como con PostgreSQL en la nube para uso real.",
            safeguard:
              "Control de acceso según el perfil de cada usuario para cuidar la privacidad de la información.",
            technologies: ["PostgreSQL", "SQLite", "Better Auth", "Render"],
          },
          {
            id: "bf-ui",
            code: "04",
            title: "Panel diario fácil de usar",
            layer: "Pantalla principal",
            protocol: "Aplicación web",
            summary:
              "Una interfaz limpia donde el equipo consulta a quién contactar hoy, la agenda, los pacientes y los indicadores principales.",
            engineeringDecision:
              "Construida en React 19 y TypeScript para que sea ágil, clara y adaptable a pantallas de escritorio o tablet.",
            safeguard:
              "La versión publicada usa únicamente información ficticia para proteger la privacidad clínica.",
            technologies: [
              "React 19",
              "TypeScript",
              "Tailwind CSS",
              "Vercel",
            ],
          },
        ],
      },
      {
        id: "power-automate-batch",
        blueprintCode: "04",
        flowTag: "Más velocidad con menos envíos",
        title: "Cómo aceleré cargas masivas de 10 minutos a 6 segundos",
        shortTitle: "Automatización rápida",
        scopeNote: "Flujo explicado sin datos privados (Universidad EAFIT)",
        summary:
          "Cómo pasé de procesos lentos que guardaban registro por registro a flujos agrupados en lotes y fáciles de llevar entre pruebas y producción.",
        outcome:
          "De unas 2.000 operaciones a solo 4 envíos por lote, de 10 minutos a 6 segundos, y reportes en Excel generados en 12 segundos.",
        nodes: [
          {
            id: "pa-canvas",
            code: "01",
            title: "Aplicación interna según el rol",
            layer: "Interfaz",
            protocol: "Power Fx",
            summary:
              "Cada persona inicia sesión y ve únicamente los botones, filtros y registros que necesita para su trabajo.",
            engineeringDecision:
              "Centralizar los permisos al abrir la aplicación y estructurar las consultas para que respondan rápido incluso con muchos registros.",
            safeguard:
              "Separación clara entre usuarios finales, operadores y administradores del sistema.",
            technologies: [
              "Power Apps Canvas",
              "Power Fx",
              "SharePoint Online",
            ],
          },
          {
            id: "pa-config",
            code: "02",
            title: "Configuración en un solo lugar",
            layer: "Portabilidad",
            protocol: "Consulta dinámica",
            summary:
              "Las direcciones de listas y parámetros del sistema se leen automáticamente en lugar de estar escritos fijos en el código.",
            engineeringDecision:
              "Usar una biblioteca centralizada en SharePoint para pasar mejoras de pruebas a producción sin retrabajo manual.",
            safeguard:
              "Despliegues consistentes y menos riesgo de olvidar un ajuste entre ambientes.",
            technologies: [
              "SharePoint HTTP",
              "Variables de entorno",
              "Azure DevOps",
            ],
          },
          {
            id: "pa-batch",
            code: "03",
            title: "Guardado por lotes y exportación Excel",
            layer: "Automatización",
            protocol: "6 segundos por lote",
            summary:
              "Agrupa cientos de registros en solo 4 envíos y genera reportes limpios en Excel con formato automático.",
            engineeringDecision:
              "Reemplazar ciclos lentos uno por uno con envío por lotes en Power Automate y formato automático mediante Office Scripts.",
            safeguard:
              "Cifras contrastadas con archivos de control, depurando de 6.118 a 6.064 registros reales.",
            technologies: ["Power Automate", "Office Scripts", "Validación DAX"],
          },
          {
            id: "pa-qa",
            code: "04",
            title: "Revisión automática antes de publicar",
            layer: "Calidad",
            protocol: "Playwright",
            summary:
              "Antes de las jornadas con usuarios reales, un robot con Playwright recorre la aplicación y confirma que todo responda bien.",
            engineeringDecision:
              "Automatizar los pasos más importantes y registrar cada mejora directamente en Azure DevOps.",
            safeguard:
              "Entregas más tranquilas y documentación lista para que el equipo dé soporte.",
            technologies: ["Playwright", "Azure DevOps", "Inteligencia artificial"],
          },
        ],
      },
      {
        id: "qa-automation-flow",
        blueprintCode: "05",
        flowTag: "De la idea a una entrega confiable",
        title: "Cómo verifico cada aplicación antes de pasar a producción",
        shortTitle: "Calidad y pruebas",
        scopeNote: "Aplicado en la Universidad EAFIT y proyectos propios",
        summary:
          "Un proceso sencillo pero riguroso: primero dejo claro qué debe ocurrir, luego pruebo cada pieza por separado, recorro la pantalla completa y reviso los datos reales.",
        outcome:
          "Pruebas automáticas en aplicaciones clave, depuración de reportes de 6.118 a 6.064 registros válidos y 144 horas certificadas en Control y Aseguramiento de Calidad.",
        nodes: [
          {
            id: "qa-sdd",
            code: "01",
            title: "Definir qué debe funcionar",
            layer: "Planeación",
            protocol: "Lista de criterios",
            summary:
              "Anoto reglas, roles y casos poco comunes antes de programar para que no queden supuestos en el aire.",
            engineeringDecision:
              "Escribir especificaciones claras permite trabajar mejor en equipo y aprovechar mejor los asistentes de inteligencia artificial.",
            safeguard:
              "Cada requisito sirve después como guía directa para comprobar la entrega final.",
            technologies: [
              "Especificaciones claras",
              "Diagramas",
              "Azure DevOps",
            ],
          },
          {
            id: "qa-unit",
            code: "02",
            title: "Pruebas de la lógica interna",
            layer: "Pieza por pieza",
            protocol: "Pytest y Vitest",
            summary:
              "Pequeñas pruebas automáticas revisan cálculos, temporizadores, mensajes y validaciones en cuestión de segundos.",
            engineeringDecision:
              "Mantener la lógica importante separada del diseño visual para que sea fácil y rápido comprobarla.",
            safeguard:
              "Evita que un cambio nuevo rompa algo que ya funcionaba en Blissens Flow, PomodoroKanban o Libros Oriente.",
            technologies: ["Pytest", "Vitest", "Revisión de código"],
          },
          {
            id: "qa-e2e",
            code: "03",
            title: "Recorridos completos en navegador",
            layer: "Como un usuario real",
            protocol: "Playwright",
            summary:
              "Playwright abre la aplicación, hace clic, llena formularios y confirma que el flujo completo termine correctamente.",
            engineeringDecision:
              "Probar las pantallas más usadas antes de invitar a los usuarios a validar la solución.",
            safeguard:
              "Cualquier detalle encontrado queda documentado y verificado antes del lanzamiento.",
            technologies: ["Playwright", "Azure DevOps", "Postman"],
          },
          {
            id: "qa-release",
            code: "04",
            title: "Revisión final de datos",
            layer: "Salida a producción",
            protocol: "Control de cifras",
            summary:
              "Comparo cantidades, estados y relaciones entre los datos originales y el resultado final antes de liberar.",
            engineeringDecision:
              "Validar siempre con números concretos en lugar de asumir que la migración o el reporte quedaron bien.",
            safeguard:
              "Consolidación revisada de más de 19.000 registros y reportes depurados de 6.118 a 6.064 registros reales.",
            technologies: ["Python", "Validación DAX", "Listas de verificación"],
          },
        ],
      },
    ],
  },
  projects: {
    heading: "Proyectos destacados",
    intro:
      "Capturas reales y vistas previas de lo que he construido. Haz clic en cualquiera para conocer la historia completa.",
    openCaseStudyLabel: "Ver historia completa",
    freelanceGroupHeading: "Proyectos independientes para negocios reales",
    drawerLabels: {
      context: "El reto que resolvimos",
      contribution: "Lo que construí y decidí",
      stack: "Tecnologías utilizadas",
      result: "El resultado",
      links: "Enlaces disponibles",
      noExternalLink:
        "Caso documentado sin enlace público por el momento.",
      close: "Cerrar panel",
    },
    items: [
      {
        id: "pomodoro-kanban",
        name: "PomodoroKanban",
        role: "Creador, diseño, desarrollo y pruebas",
        period: "Diciembre de 2026",
        category: "Aplicación web de productividad",
        imageSrc: "/projects/pomodoro-kanban.png",
        imageAlt:
          "Captura real de PomodoroKanban mostrando el tablero de tareas y el temporizador de enfoque",
        imageKindLabel: "Aplicación en vivo",
        imagePosition: "top",
        cardSummary:
          "Organiza tus tareas en columnas y enfócate en bloques de tiempo con un temporizador que no se atrasa al cambiar de pestaña.",
        highlightMetric: "Úsala en el navegador",
        summary:
          "Una herramienta directa que une un tablero de tareas con un reloj Pomodoro en el navegador, sin crear cuentas ni instalar nada.",
        context:
          "Muchas veces se tienen las tareas en una lista y el temporizador en otro lado. Además, varios relojes web pierden precisión cuando cambias de pestaña. Quise unir ambos en una experiencia rápida, accesible y que guarde todo en tu propio navegador.",
        contribution: [
          "Diseñé y programé la aplicación completa con React 19 y TypeScript para que sea fluida y fácil de mantener.",
          "Construí un reloj preciso que no se desincroniza aunque el navegador reduzca actividad en segundo plano.",
          "Agregué alertas con sonido sintetizado, aviso visual, modo claro y oscuro, y buena navegación por teclado.",
          "Añadí pruebas automáticas con Vitest y la publiqué gratis en GitHub Pages.",
        ],
        stack: [
          "React 19",
          "TypeScript",
          "Vite",
          "Vitest",
          "Web Audio",
          "Accesibilidad",
          "GitHub Pages",
        ],
        result:
          "Aplicación publicada y funcionando en vivo para organizar sesiones diarias de enfoque sin registros ni servidores externos.",
        privacyOrAccessNote:
          "Aplicación publicada en vivo en GitHub Pages con código fuente y especificaciones públicas en GitHub.",
        links: [
          {
            label: "Abrir aplicación en vivo",
            href: "https://emmanuelsegurou.github.io/pomodoro-kanban/",
            kind: "demo",
          },
          {
            label: "Ver código en GitHub",
            href: "https://github.com/emmanuelsegurou/pomodoro-kanban",
            kind: "repo",
          },
        ],
        lenses: ["general", "fullstack", "qa", "backend", "power-platform"],
      },
      {
        id: "blissens-flow",
        name: "Blissens Flow",
        role: "Coordinador del equipo y líder del servidor y datos",
        period: "Noviembre a diciembre de 2026",
        category: "Plataforma web para clínica odontológica",
        imageSrc: "/projects/blissens/01-hoy-toca-contactar.jpg",
        imageAlt:
          "Captura con datos sintéticos de la vista Hoy toca contactar en Blissens Flow",
        imageKindLabel: "Interfaz con datos sintéticos",
        imagePosition: "top",
        gallery: [
          {
            src: "/projects/blissens/01-hoy-toca-contactar.jpg",
            alt: "Vista Hoy toca contactar de Blissens Flow con datos sintéticos",
            label: "Hoy toca contactar",
            caption:
              "Cola diaria priorizada con regla 3-7-15, semáforo de urgencia, VIP y riesgo alto",
          },
          {
            src: "/projects/blissens/02-indicadores.jpg",
            alt: "Vista Indicadores de Blissens Flow con datos sintéticos",
            label: "Indicadores",
            caption:
              "Panel de KPIs: dinero por recuperar, tasa de recuperación, citas incumplidas y ocupación",
          },
          {
            src: "/projects/blissens/03-pacientes.jpg",
            alt: "Vista Pacientes de Blissens Flow con datos sintéticos",
            label: "Pacientes",
            caption:
              "Listado y seguimiento de expedientes por estado 3-7-15, filtros y valor estimado",
          },
          {
            src: "/projects/blissens/04-agenda-libre.jpg",
            alt: "Vista Agenda libre de Blissens Flow con datos sintéticos",
            label: "Agenda libre",
            caption:
              "Calendario semanal con cálculo automático de huecos libres y confirmación de citas",
          },
          {
            src: "/projects/blissens/05-campanas.jpg",
            alt: "Vista Campañas de Blissens Flow con datos sintéticos",
            label: "Campañas",
            caption:
              "Campañas de WhatsApp segmentadas con métricas de envío y respuesta",
          },
        ],
        cardSummary:
          "Convierte agendas exportadas en Excel en un panel claro que indica a qué pacientes contactar primero y qué cupos están libres.",
        highlightMetric: "Procesa agendas en un segundo",
        summary:
          "Plataforma creada en la hackatón del bootcamp Estud-IA para ayudar a una clínica a no perder seguimiento de sus pacientes.",
        context:
          "La clínica revisaba manualmente archivos de Excel cada día para saber a quién llamar, lo que hacía fácil olvidar seguimientos importantes o dejar espacios libres en la agenda sin aprovechar.",
        contribution: [
          "Coordiné al equipo durante la hackatón y lideré la creación del servidor en Python con FastAPI y la carga de archivos en Excel con Pandas.",
          "Logré que al subir una agenda nueva no se borren las llamadas ni notas ya registradas por el equipo.",
          "Programé las reglas de prioridad, riesgo y búsqueda de horarios libres, respaldadas por pruebas automáticas en Pytest.",
          "Conecté la pantalla principal en React 19 con el servidor y publiqué la plataforma en Vercel y Render.",
        ],
        stack: [
          "Python",
          "FastAPI",
          "Pandas",
          "SQLAlchemy",
          "Pytest",
          "React 19",
          "TypeScript",
          "PostgreSQL",
          "Tailwind CSS",
          "Vercel",
        ],
        result:
          "En cerca de un segundo procesa 885 citas y 255 pacientes de ejemplo, mostrando al instante las prioridades del día.",
        privacyOrAccessNote:
          "Las capturas y la demo pública usan únicamente datos sintéticos para proteger la privacidad clínica (la demo gratuita en Render puede tardar unos segundos en despertar). El repositorio del servidor permanece privado para resguardar casos de prueba clínicos.",
        links: [
          {
            label: "Abrir demo en vivo",
            href: "https://blissens-flow.vercel.app",
            kind: "demo",
          },
          {
            label: "Ver código frontend en GitHub",
            href: "https://github.com/emmanuelsegurou/blissens",
            kind: "repo",
          },
        ],
        lenses: ["general", "backend", "fullstack", "power-platform", "qa"],
      },
      {
        id: "runzone",
        name: "RunZone",
        role: "Creador, desarrollo completo",
        period: "2026",
        category: "Tienda en línea de tenis deportivos",
        imageSrc: "/projects/runzone.jpg",
        imageAlt:
          "Vista previa del catálogo oscuro de la tienda deportiva RunZone",
        imageKindLabel: "Vista previa de interfaz",
        imagePosition: "top",
        cardSummary:
          "Tienda deportiva completa con catálogo filtrable, carrito persistente, compras registradas y panel de administración.",
        highlightMetric: "Tienda deportiva completa",
        summary:
          "Un proyecto completo para practicar arquitectura limpia en un comercio real usando C# (.NET 9) y Angular 20.",
        context:
          "Quería construir una tienda en línea de principio a fin con una estructura ordenada que separara bien el acceso a datos, la seguridad y las pantallas de compra y administración.",
        contribution: [
          "Construí el servidor en C# (.NET 9) dividido en cuatro capas claras con Entity Framework Core y SQLite.",
          "Protegí el acceso con inicio de sesión seguro, contraseñas cifradas y manejo ordenado de errores.",
          "Creé la experiencia de compra en Angular 20 con filtros, carrito que recuerda los productos y panel para gestionar inventario.",
          "Documenté los diagramas de base de datos y las pruebas de los servicios para que cualquiera pueda revisarlo fácilmente.",
        ],
        stack: [
          "C# (.NET 9)",
          "Angular 20",
          "TypeScript",
          "SQLite",
          "Entity Framework",
          "Tailwind CSS",
          "Postman",
        ],
        result:
          "Tienda funcional documentada de punta a punta y disponible en GitHub para revisar su código y arquitectura.",
        links: [
          {
            label: "Ver código en GitHub",
            href: "https://github.com/emmanuelsegurou/ecommerce-tenis",
            kind: "repo",
          },
        ],
        lenses: ["general", "fullstack", "backend", "qa"],
      },
      {
        id: "docucloud",
        name: "DocuCloud",
        role: "Desarrollador fullstack en equipo",
        period: "2025 a 2026",
        category: "Proyecto de grado en el SENA",
        imageSrc: "/projects/docucloud.jpg",
        imageAlt:
          "Vista previa del panel principal de DocuCloud para organizar documentos en la nube",
        imageKindLabel: "Vista previa de interfaz",
        imagePosition: "top",
        cardSummary:
          "Espacio seguro en la nube para que pequeñas empresas guarden, clasifiquen y compartan sus documentos con historial y acceso con Google.",
        highlightMetric: "Proyecto de grado aprobado",
        summary:
          "Nuestra plataforma web de gestión documental presentada y aprobada como proyecto de grado en el SENA.",
        context:
          "Muchas pequeñas empresas terminan con documentos repartidos en correos, chats y computadores distintos. DocuCloud nació para centralizar todo en un lugar ordenado, seguro y fácil de consultar.",
        contribution: [
          "En el servidor con Java 21 y Spring Boot corregí un bloqueo en las sesiones, mejoré el inicio de sesión con Google y creé servicios para administración, historial y permisos compartidos.",
          "En la interfaz con Vue 3 y TypeScript trabajé en flujos reactivos, arrastrar y soltar archivos, acciones rápidas y funcionamiento como aplicación web instalable.",
          "Apoyé la integración con PostgreSQL, Docker y almacenamiento en la nube, además de los 13 entregables formales de análisis, diseño y manuales técnicos.",
        ],
        stack: [
          "Java 21",
          "Spring Boot",
          "Vue 3",
          "TypeScript",
          "PostgreSQL",
          "Docker",
          "Google OAuth2",
          "AWS S3",
        ],
        result:
          "Proyecto de grado aprobado con arquitectura completa, documentación formal y código colaborativo público.",
        privacyOrAccessNote:
          "Es un repositorio colaborativo del equipo donde puedes revisar mis aportes en servidor y pantalla.",
        links: [
          {
            label: "Ver código en GitHub",
            href: "https://github.com/emmanuelsegurou/DocuCloud-app",
            kind: "repo",
          },
        ],
        lenses: ["general", "fullstack", "backend", "qa"],
      },
      {
        id: "pdv-scheduler",
        name: "PDV Scheduler",
        role: "Creador, lógica y optimización",
        period: "2026",
        category: "Generador automático de horarios",
        imageSrc: "/projects/pdv-scheduler.png",
        imageAlt:
          "Captura real de la tabla de horarios semanales generada automáticamente por PDV Scheduler",
        imageKindLabel: "Captura real de pantalla",
        imagePosition: "top",
        cardSummary:
          "Calcula automáticamente horarios justos de apertura, intermedio y cierre respetando domingos y festivos oficiales de Colombia.",
        highlightMetric: "Horarios automáticos",
        summary:
          "Una aplicación sencilla en Python que resuelve en segundos un dolor de cabeza típico de los puntos de venta: cuadrar turnos sin errores ni favoritismos.",
        context:
          "Armar turnos a mano cada semana quita tiempo y suele dejar huecos de cobertura o rotaciones desiguales entre asesores.",
        contribution: [
          "Modelé las reglas del horario con Google OR-Tools para encontrar siempre una distribución equilibrada que cumpla todas las condiciones.",
          "Integré automáticamente los domingos y festivos oficiales de Colombia, rotación semanal y opción de turnos fijos.",
          "Creé una interfaz web clara en Flask con la tabla lista para revisar y compartir.",
        ],
        stack: [
          "Python",
          "Flask",
          "Pandas",
          "Google OR-Tools",
          "Calendario de Colombia",
        ],
        result:
          "Generación instantánea de cuadrantes completos sin choques de horario ni cálculo manual en Excel.",
        links: [
          {
            label: "Ver código en GitHub",
            href: "https://github.com/emmanuelsegurou/pdv_scheduler",
            kind: "repo",
          },
        ],
        lenses: ["general", "backend", "power-platform"],
      },
      {
        id: "libros-oriente",
        name: "Libros Oriente",
        role: "Desarrollador web independiente",
        period: "Diciembre de 2026",
        category: "Catálogo comercial en línea",
        isFreelance: true,
        imageSrc: "/projects/libros-oriente.png",
        imageAlt:
          "Captura real del sitio web en vivo de Libros Oriente con vista del Oriente Antioqueño",
        imageKindLabel: "Sitio en vivo",
        imagePosition: "top",
        cardSummary:
          "Catálogo ágil para una librería del Oriente Antioqueño donde el cliente arma su lista y envía el pedido directo por WhatsApp.",
        highlightMetric: "Pedidos por WhatsApp",
        summary:
          "Un sitio web pensado para cargar rápido desde cualquier celular y convertir visitas en conversaciones directas por WhatsApp.",
        context:
          "Una librería independiente sin local físico necesitaba mostrar su catálogo de forma atractiva y facilitar que sus clientes pidieran varios libros sin tener que explicar todo desde cero por chat.",
        contribution: [
          "Diseñé y programé el catálogo en Vue 3 y Vite priorizando carga rápida en redes móviles.",
          "Implementé la selección de libros que arma automáticamente el mensaje listo para enviar por WhatsApp.",
          "Comprobé la lógica principal con pruebas automáticas en Vitest y publiqué el sitio en Vercel.",
        ],
        stack: ["Vue 3", "Vite", "JavaScript", "Vitest", "Vercel"],
        result:
          "Sitio comercial en vivo y listo para recibir encargos reales desde El Peñol y el Oriente Antioqueño.",
        privacyOrAccessNote:
          "Puedes visitar la página en vivo en Vercel. El código fuente se mantiene privado.",
        links: [
          {
            label: "Abrir sitio en vivo",
            href: "https://libros-oriente.vercel.app/",
            kind: "demo",
          },
        ],
        lenses: ["general", "fullstack", "qa"],
      },
      {
        id: "candys-cream",
        name: "Candy's Cream Menú",
        role: "Desarrollador web independiente",
        period: "Abril de 2026",
        category: "Menú digital para celular",
        isFreelance: true,
        imageSrc: "/projects/candys-cream.png",
        imageAlt:
          "Captura real del menú digital interactivo de Candy's Cream para teléfonos móviles",
        imageKindLabel: "Sitio en vivo",
        imagePosition: "top",
        cardSummary:
          "Menú colorido y ligero pensado primero para el celular, evitando que los clientes tengan que descargar archivos PDF pesados.",
        highlightMetric: "Menú para celular",
        summary:
          "Una experiencia visual rápida para consultar conos, vasos y waffles en segundos desde cualquier teléfono.",
        context:
          "Los menús en PDF obligan a hacer zoom y tardan en abrir con datos móviles. La heladería necesitaba una versión clara, alegre y cómoda de leer en la mano.",
        contribution: [
          "Maqueté el menú completo desde cero con HTML5 y CSS3 sin librerías pesadas para que cargue al instante.",
          "Organicé los productos por categorías con ilustraciones ligeras y precios fáciles de leer.",
        ],
        stack: ["HTML5", "CSS3", "Diseño adaptable", "GitHub Pages"],
        result:
          "Menú publicado en vivo y funcionando de forma fluida desde cualquier celular.",
        links: [
          {
            label: "Abrir sitio en vivo",
            href: "https://emmanuelsegurou.github.io/candys-cream-menu/",
            kind: "demo",
          },
          {
            label: "Ver código en GitHub",
            href: "https://github.com/emmanuelsegurou/candys-cream-menu",
            kind: "repo",
          },
        ],
        lenses: ["general", "fullstack"],
      },
    ],
  },
  skills: {
    heading: "Tecnologías y herramientas",
    intro:
      "Todo lo que aparece aquí lo he usado en proyectos reales, en mi práctica en la Universidad EAFIT o en formación certificada.",
    categories: [
      {
        id: "backend-data",
        title: "Servidores y bases de datos",
        description:
          "La parte interna que procesa información, aplica las reglas del negocio y la guarda de forma segura.",
        items: [
          "Python (FastAPI, Flask, Pandas y OpenPyXL)",
          "Java 21 con Spring Boot",
          "C# (.NET 9, ASP.NET Core y Entity Framework Core)",
          "Bases de datos SQL (PostgreSQL, SQLite y MySQL)",
          "MongoDB (bases de datos no relacionales)",
          "Migraciones y limpieza de grandes volúmenes de datos",
          "Optimización de horarios con Google OR-Tools",
          "Inicio de sesión y permisos por usuario",
        ],
      },
      {
        id: "frontend-web",
        title: "Desarrollo web y pantallas",
        description:
          "Interfaces claras, rápidas y adaptables tanto a computadores como a teléfonos móviles.",
        items: [
          "TypeScript y JavaScript",
          "React 19 y Next.js",
          "Vue 3 y Vue Router",
          "Angular 20 y RxJS",
          "Tailwind CSS, HTML5 y CSS3",
          "Vite",
          "Aplicaciones web instalables y accesibilidad",
        ],
      },
      {
        id: "power-platform",
        title: "Microsoft Power Platform",
        description:
          "Herramientas para crear aplicaciones internas y automatizar tareas repetitivas en empresas.",
        items: [
          "Power Apps Canvas con vistas por rol",
          "Power Automate con procesamiento por lotes",
          "SharePoint Online y listas relacionadas",
          "Power Fx y Office Scripts para Excel",
          "Organización entre pruebas y producción",
          "Power Platform CLI y PowerShell",
          "Revisión y validación de reportes (DAX)",
        ],
      },
      {
        id: "qa-devops",
        title: "Calidad, pruebas y publicación",
        description:
          "Cómo compruebo que todo funcione bien y cómo llevo cada proyecto a internet.",
        items: [
          "Pruebas de pantalla completa con Playwright",
          "Pruebas automáticas con Pytest y Vitest",
          "Revisión de servicios con Postman",
          "Azure DevOps (repositorios, tareas y entregas)",
          "Git y GitHub",
          "Docker y Docker Compose",
          "Publicación en Vercel, Render, GitHub Pages y AWS S3",
        ],
      },
      {
        id: "ai-methods",
        title: "Inteligencia artificial y forma de trabajo",
        description:
          "Herramientas y hábitos que me ayudan a avanzar rápido sin sacrificar claridad.",
        items: [
          "Trabajo guiado por especificaciones claras",
          "Servidores MCP y habilidades personalizadas",
          "GitHub Copilot, Claude Code y Antigravity",
          "Trabajo colaborativo con Scrum",
          "Documentación clara, diagramas y apoyo a compañeros",
        ],
      },
    ],
  },
  education: {
    heading: "Estudios y certificaciones",
    intro:
      "Mi formación principal en desarrollo de software, acompañada de bootcamps y cursos enfocados en datos, servidores e inteligencia artificial.",
    degree: {
      id: "sena-adso",
      title: "Tecnólogo en Análisis y Desarrollo de Software",
      institution:
        "Servicio Nacional de Aprendizaje (SENA, Centro de Tecnología de la Manufactura Avanzada, Medellín)",
      period: "2024 – 2026",
      details:
        "3.984 horas en total (2.208 horas técnicas, 864 horas de práctica en la Universidad EAFIT, 384 horas de inglés y 144 horas en Control y Aseguramiento de Calidad). Promedio general de 4.5.",
    },
    complementaryHeading: "Formación complementaria",
    complementary: [
      {
        id: "estud-ia",
        title:
          "Bootcamp Estud-IA, Capa 2: Línea de Formación de Programación (90 horas)",
        institution: "Universidad EAFIT (Nodo EAFIT) y Alcaldía de Medellín",
        period: "Noviembre a diciembre de 2026",
        details:
          "Modalidad híbrida con 60 horas técnicas, 20 horas de inglés y 10 horas de habilidades blandas, culminando en el reto práctico donde lideré Blissens Flow.",
        highlight: true,
      },
      {
        id: "sena-nosql",
        title: "Implementación de Bases de Datos NoSQL (48 horas)",
        institution: "SENA (Regional Antioquia)",
        period: "2026",
        details:
          "Diseño y consulta de bases de datos no relacionales pensadas para aplicaciones web modernas.",
      },
      {
        id: "platzi-stack",
        title:
          "Ruta AI Software Engineer, FastAPI (19 horas), Python Avanzado (22 horas) e Introducción a MongoDB (13 horas)",
        institution: "Platzi (Licencia Estud-IA)",
        period: "2026",
        details:
          "Cursos certificados centrados en Python, creación de servidores web, bases de datos documentales y desarrollo apoyado por inteligencia artificial.",
      },
    ],
    languagesHeading: "Idiomas",
    languages: {
      spanishLabel: "Español",
      spanishLevel: "Nativo",
      englishLabel: "Inglés",
      englishLevel: "Intermedio (B1)",
      englishDetail:
        "Lectura técnica y documentación (548 horas acumuladas entre el SENA y Estud-IA)",
    },
  },
  contact: {
    heading: "Hablemos",
    intro:
      "Estoy disponible para oportunidades en desarrollo web, servidores y datos, Power Platform o calidad y pruebas desde Medellín o en modalidad remota.",
    copyEmailLabel: "Copiar correo",
    copiedEmailLabel: "Correo copiado",
    copyFailedLabel:
      "No se pudo copiar automáticamente; selecciona el correo",
    cvMatrixHeading: "Descarga mi hoja de vida según el cargo",
    cvMatrixIntro:
      "Tengo una versión de una página enfocada en cada especialidad para que encuentres rápido lo más relevante.",
    downloadLabel: "Descargar PDF",
    footerNote:
      "Hecho con Next.js, TypeScript y Tailwind CSS. Contenido revisado para cuidar la privacidad y confidencialidad de cada proyecto.",
  },
  commandPalette: {
    placeholder:
      "Busca un proyecto, cambia de enfoque o descarga una hoja de vida...",
    emptyState: "No encontré resultados para esa búsqueda.",
    closeHint: "Escape para cerrar",
    groups: {
      lenses: "Cambiar enfoque",
      sections: "Ir a una sección",
      projects: "Abrir un proyecto",
      cvs: "Descargar hoja de vida",
      actions: "Acciones rápidas",
    },
  },
};
