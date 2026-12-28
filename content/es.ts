import type { SiteContent } from "./types";
import claupetImage from "./images/claupet.webp";
import elsaImage from "./images/elsa.webp";
import marcaliaImage from "./images/marcalia.webp";

export const es: SiteContent = {
  jobTitle: "Ingeniero de Software",
  meta: {
    title: "Eduardo Felipe Jurado — Ingeniero de Software | .NET, Rust y Seguridad",
    description:
      "Ingeniero de Software en Panamá. Software empresarial con C#, .NET, Rust y SQL Server, seguridad de aplicaciones y desarrollo asistido por agentes de IA.",
    keywords: [
      "Eduardo Felipe Jurado",
      "Eduardo Jurado",
      "Ingeniero de Software",
      "desarrollador .NET",
      "desarrollador C#",
      "Rust",
      "Tauri",
      "SQL Server",
      "seguridad de aplicaciones",
      "agentes de IA",
      "Panamá",
    ],
    ogAlt:
      "Eduardo Felipe Jurado — Ingeniero de Software. .NET, C#, Rust y SQL Server, seguridad de aplicaciones y agentes de IA",
  },
  nav: {
    label: "Navegación principal",
    home: "inicio",
    items: {
      experience: "Experiencia",
      projects: "Proyectos",
      "open-source": "Open source",
      "ai-agents": "Agentes IA",
      skills: "Stack",
      education: "Formación",
      contact: "Contacto",
    },
  },
  hero: {
    role: "Ingeniero de Software · .NET, C#, Rust, Tauri y SQL Server",
    intro:
      "Desarrollo software empresarial, backend y full stack: automatizo procesos, integro sistemas y trato la seguridad como parte del desarrollo.",
    availability: "Disponible para roles de backend, full stack y seguridad",
    contactCta: "Escríbeme",
    cvCta: "Descargar CV (PDF)",
    stats: {
      years: "años en software empresarial",
      merged: "PR fusionados en open source",
      open: "PR abiertos, sin fusionar",
    },
  },
  experience: {
    title: "Experiencia",
    period: "Abril de 2023 – presente",
    role: "Ingeniero de Software / TI",
    org: "Sector agroindustrial · Panamá",
    bullets: [
      "Desarrollo y mantengo la aplicación de pesaje de la zafra, con Rust, Tauri y SQL Server.",
      "Construí el sistema de registro de datos de la caña de azúcar y el de planillas de los transportistas, este en Microsoft Fabric.",
      "Desarrollo aplicaciones empresariales en C#, ASP.NET y VB.NET, e integro APIs REST con SQL Server, Azure SQL y Azure Storage.",
      "Desarrollo aplicaciones móviles con .NET MAUI, Xamarin y Android (con NFC), y con AppSheet y Power Apps para más de 100 usuarios.",
      "Automatizo flujos con Power Automate y n8n, con una mejora de eficiencia del 40 % en los de Power Automate, y creo tableros en Power BI.",
      "Administro servidores Windows y Linux, permisos, hardening y GLPI, y despliego con GitHub, Azure DevOps y Docker.",
    ],
    stack: ["Rust", "Tauri", "TypeScript", "C#", ".NET", "VB.NET", ".NET MAUI", "SQL Server", "Azure", "Power Platform", "Docker"],
    earlier: [
      {
        period: "2022 – presente",
        role: "Desarrollador de software y consultor de soporte TI",
        org: "Independiente · .NET, Power Platform, SAP Business One, redes y firewalls",
      },
      {
        period: "Dic. 2022 – mar. 2023",
        role: "Practicante de soporte TI",
        org: "Sector agroindustrial · Panamá · más de 200 computadoras",
      },
    ],
  },
  projects: {
    title: "Proyectos",
    items: [
      {
        name: "Marcalia",
        body: "Reloj de marcaciones para Windows: el empleado pasa su carné por el lector, la app muestra su foto y guarda la marcación en SQL Server. Solo indica éxito cuando la base confirma el registro, y protege la configuración con un PIN guardado como hash Argon2id.",
        stack: ["Rust", "Tauri 2", "TypeScript", "SQL Server"],
        status: "v0.1.0 · código abierto",
        href: "https://github.com/edu-lvc/marcalia",
        linkLabel: "Ver repositorio",
        image: {
          src: marcaliaImage,
          alt: "Marcalia en modo demostración: marcación registrada de un empleado ficticio, con foto, código y hora",
        },
      },
      {
        name: "SecureFlow",
        body: "Herramienta de seguridad para agentes de código. Comprueba en el repositorio si los controles que el agente dice haber aplicado existen de verdad, con mapeo a CWE y OWASP. También audita configuraciones de pfSense.",
        stack: ["Python", "ASP.NET Core", "GitHub Actions"],
        status: "v0.2.1 · publicada",
        href: "https://github.com/edu-lvc/SecureFlow",
        linkLabel: "Ver repositorio",
      },
      {
        name: "Panama Fuel Prices API",
        body: "API pública y estructurada con los precios oficiales de combustible en Panamá, hoy repartidos en fuentes difíciles de consumir.",
        stack: ["API REST", "Extracción de datos", "Automatización"],
        status: "En desarrollo",
        inDevelopment: true,
        href: null,
        linkLabel: "Repositorio aún no público",
      },
    ],
  },
  openSource: {
    title: "Open source",
    intro: "Contribuciones a proyectos de terceros, con enlace a cada pull request.",
    featured: [
      {
        repo: "elsa-workflows/elsa-core",
        name: "Elsa Workflows",
        role: "Contribuidor · elsa-core",
        body: "Motor de workflows open source para .NET.",
        highlights: [
          "Aislamiento entre tenants en EF Core, caché HTTP, MassTransit, Hangfire y Quartz.",
          "Bloqueo del arranque en producción con una clave de firma insegura.",
          "Corrección de migraciones MySQL y del orden de publicación en CI.",
        ],
        image: {
          src: elsaImage,
          alt: "Elsa Studio: diseñador visual con un workflow de revisión de pedidos",
        },
        href: "https://github.com/elsa-workflows/elsa-core/pulls?q=is%3Apr+author%3Aedu-lvc",
      },
      {
        repo: "darrenarauz21/claupet",
        name: "Claupet",
        role: "Contribuidor con permiso de escritura · proyecto de Darren Araúz",
        body: "App de escritorio para trabajar con varios agentes de código.",
        highlights: [
          "Guardado desde varias sesiones sin perder cambios.",
          "Exportación de diagramas que se dibujan sin internet.",
          "Mejor contraste en el texto de ayuda.",
        ],
        image: {
          src: claupetImage,
          alt: "Claupet Terminal: sesión de un agente con los cambios que hizo en el código",
        },
        href: "https://github.com/darrenarauz21/claupet/pulls?q=is%3Apr+author%3Aedu-lvc",
      },
    ],
    viewPrs: "Ver mis pull requests",
    imageCredit: "Capturas de Elsa y Claupet: repositorios oficiales, licencia MIT.",
    merged: "Fusionados",
    open: "Abiertos",
    openNote: "Propuestas en revisión, todavía no integradas.",
    status: (merged, open) =>
      [
        merged > 0 && `${merged} ${merged === 1 ? "fusionado" : "fusionados"}`,
        open > 0 && `${open} ${open === 1 ? "abierto" : "abiertos"}`,
      ]
        .filter(Boolean)
        .join(" · "),
    verified: "Verificado en GitHub el",
  },
  aiAgents: {
    title: "Desarrollo con agentes de IA",
    intro:
      "Un año desarrollando con agentes, dentro de mis más de 3 años de experiencia.",
    usesLabel: "Para qué los uso",
    uses: "Planificación, implementación, refactorización, migraciones, pruebas, revisión de código, diagnóstico de errores y open source.",
    toolsLabel: "Herramientas",
    tools: [
      { name: "Claude Code", href: "https://claude.com/product/claude-code" },
      { name: "OpenCode", href: "https://opencode.ai" },
      { name: "Orca", href: "https://www.onorca.dev" },
    ],
    responsibilityLabel: "Mi responsabilidad",
    responsibility:
      "Defino la arquitectura, reviso el código antes de integrarlo y lo valido con pruebas.",
  },
  skills: {
    title: "Stack",
    groups: [
      {
        name: "Desarrollo",
        items: ["C#", ".NET", "ASP.NET Core", "Entity Framework Core", "VB.NET", "Rust", "Tauri", "TypeScript", "JavaScript", "Python", "Java / Spring"],
      },
      {
        name: "Móvil",
        items: [".NET MAUI", "Xamarin", "Android SDK", "NFC"],
      },
      {
        name: "Arquitectura",
        items: ["APIs REST", "MVC / MVVM", "SOLID", "Multi-tenancy", "ADR"],
      },
      {
        name: "Datos",
        items: ["SQL Server", "Azure SQL", "PostgreSQL", "MySQL / MariaDB", "SQLite", "Power BI", "Microsoft Fabric"],
      },
      {
        name: "Cloud y DevOps",
        items: ["Azure", "Azure DevOps", "AWS Amplify", "Docker", "Git / GitHub", "GitHub Actions", "CI/CD"],
      },
      {
        name: "Seguridad",
        items: ["Desarrollo seguro", "Threat modeling", "OWASP / CWE", "Hardening", "auditd", "Fortinet", "Wireshark"],
      },
      {
        name: "Infraestructura",
        items: ["Windows Server", "Linux", "Active Directory", "VMware", "pfSense", "Zabbix", "GLPI", "SAP Business One (soporte)"],
      },
      {
        name: "Automatización",
        items: ["Power Automate", "Power Apps", "AppSheet", "n8n"],
      },
      {
        name: "Calidad",
        items: ["Pruebas unitarias, de integración y de regresión", "Revisión de código", "Documentación técnica"],
      },
    ],
  },
  education: {
    title: "Formación",
    education: [
      { title: "Licenciatura en Ciberseguridad", org: "Universidad Tecnológica de Panamá", status: "Último año · 2023 – 2027" },
      { title: "Desarrollo Back End (Java / Spring)", org: "Oracle Next Education", status: "2023" },
      { title: "Laboratorios de ciberseguridad", org: "redes con pfSense y Active Directory, auditd, Blue Team Labs Online y TryHackMe", status: "Académico" },
    ],
    certificationsLabel: "Certificaciones",
    certifications: [
      { title: "Fortinet NSE 3", org: "Fortinet", status: "2026" },
      { title: "Fortinet NSE 2", org: "Fortinet", status: "2026" },
      { title: "OCI 2025 Certified Foundations Associate", org: "Oracle", status: "2025" },
      { title: "Certified Fundamentals in Cybersecurity", org: "Fortinet", status: "2024" },
      { title: "Oracle Cloud Data Management 2023 Certified Foundations Associate", org: "Oracle", status: "2023" },
    ],
    coursesLabel: "Cursos",
    courses: [
      { title: "SOC Analyst Level 1 Bootcamp (v6)", org: "ComunidadDOJO", status: "2025" },
      { title: "Cursos preparatorios SC-200 y AZ-204 (no son certificaciones)", org: "Microsoft Learn", status: "2025" },
      { title: "Ethical Hacker", org: "Cisco Networking Academy", status: "2024" },
      { title: "LFD121: Developing Secure Software", org: "The Linux Foundation", status: "2023" },
      { title: "Junior Cybersecurity Analyst Career Path", org: "Cisco Networking Academy", status: "2023" },
      { title: "Google IT Support Professional Certificate", org: "Coursera", status: "2022 – 2023" },
    ],
    volunteeringLabel: "Voluntariado",
    volunteering: "Tutor de Tecnología, Glasswing International (ene. – abr. 2023)",
    languagesLabel: "Idiomas",
    languages: "Español (nativo) · Inglés (técnico)",
    verifyNote: "Credenciales disponibles a solicitud.",
  },
  contact: {
    title: "Contacto",
    lead: "Me interesan roles de backend y full stack con .NET, y desarrollo enfocado en seguridad.",
    availability: "Panamá (GMT-5) · Disponible para trabajo remoto",
  },
  footer: {
    rights: "Todos los derechos reservados.",
    backToTop: "Volver arriba",
  },
  notFound: {
    title: "Esta ruta no existe.",
    body: "La página pudo haberse movido o el enlace es incorrecto.",
    cta: "Volver al portafolio",
  },
  skipToContent: "Saltar al contenido",
  switchLanguage: "View in English",
};
