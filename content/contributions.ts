import type { Contribution } from "./types";

/**
 * Descriptions for pull requests by edu-lvc, plus their last verified status.
 *
 * The site reads the live list and status from GitHub (lib/github.ts). This
 * file provides the wording, and is the fallback if GitHub fails during a build.
 * Write in the present tense, so the text stays right once the PR is merged.
 * Status last verified on 2026-12-27.
 */
export const contributions: Contribution[] = [
  {
    repo: "elsa-workflows/elsa-core",
    number: 9547,
    status: "merged",
    url: "https://github.com/elsa-workflows/elsa-core/pull/9547",
    impact: {
      en: "React Studio's save-as action now reads “Save a copy…” with a copy icon, instead of looking like an upload.",
      es: "La acción de guardar como de React Studio ahora dice «Save a copy…» con un icono de copia, en lugar de parecer una subida.",
    },
  },
  {
    repo: "elsa-workflows/elsa-core",
    number: 9546,
    status: "merged",
    url: "https://github.com/elsa-workflows/elsa-core/pull/9546",
    impact: {
      en: "Lets lookups by ID find every registered tenant while the initial activation is still running.",
      es: "Permite encontrar por ID cualquier tenant registrado mientras la activación inicial sigue en curso.",
    },
  },
  {
    repo: "elsa-workflows/elsa-core",
    number: 9545,
    status: "merged",
    url: "https://github.com/elsa-workflows/elsa-core/pull/9545",
    impact: {
      en: "Evicting one tenant's HTTP workflow cache no longer invalidates other tenants' entries; shared workflows still refresh for all.",
      es: "Vaciar la caché de workflows HTTP de un tenant ya no invalida la de los demás; los workflows compartidos se siguen actualizando para todos.",
    },
  },
  {
    repo: "elsa-workflows/elsa-core",
    number: 9533,
    status: "open",
    url: "https://github.com/elsa-workflows/elsa-core/pull/9533",
    impact: {
      en: "Gives every activity a unique name when several are pasted at once, including repeated pastes.",
      es: "Da un nombre único a cada actividad al pegar varias a la vez, también al repetir el pegado.",
    },
  },
  {
    repo: "elsa-workflows/elsa-core",
    number: 9272,
    status: "merged",
    url: "https://github.com/elsa-workflows/elsa-core/pull/9272",
    impact: {
      en: "Package ordering is deterministic on Windows, where case-insensitive globbing broke the package ID-set test.",
      es: "El orden de los paquetes es determinista en Windows, donde el globbing case-insensitive rompía el test del conjunto de IDs.",
    },
  },
  {
    repo: "elsa-workflows/elsa-core",
    number: 9248,
    status: "merged",
    url: "https://github.com/elsa-workflows/elsa-core/pull/9248",
    impact: {
      en: "Studio's WASM package is published and verified before the React package, with a gate that enforces the order.",
      es: "El paquete WASM de Studio se publica y verifica antes que el paquete React, con una comprobación que exige ese orden.",
    },
  },
  {
    repo: "elsa-workflows/elsa-core",
    number: 9239,
    status: "merged",
    url: "https://github.com/elsa-workflows/elsa-core/pull/9239",
    impact: {
      en: "An ADR defining how tenant-agnostic definitions fan out triggers, instance ownership, timers, cron and recovery.",
      es: "Un ADR que define cómo las definiciones agnósticas de tenant reparten triggers, propiedad de instancias, timers, cron y recuperación.",
    },
  },
  {
    repo: "elsa-workflows/elsa-core",
    number: 9210,
    status: "merged",
    url: "https://github.com/elsa-workflows/elsa-core/pull/9210",
    impact: {
      en: "EF Core now stamps the ambient tenant and rejects explicit tenant IDs that would cross tenant boundaries.",
      es: "EF Core ahora asigna el tenant ambiente y rechaza IDs explícitos que cruzarían los límites entre tenants.",
    },
  },
  {
    repo: "elsa-workflows/elsa-core",
    number: 9209,
    status: "open",
    url: "https://github.com/elsa-workflows/elsa-core/pull/9209",
    impact: {
      en: "Returns HTTP 401 instead of 200 for invalid credentials, and stops anonymous Studio login from triggering a token refresh.",
      es: "Devuelve HTTP 401 en lugar de 200 con credenciales inválidas y evita que el login anónimo de Studio dispare una renovación de token.",
    },
  },
  {
    repo: "elsa-workflows/elsa-core",
    number: 9205,
    status: "merged",
    url: "https://github.com/elsa-workflows/elsa-core/pull/9205",
    impact: {
      en: "One tenant-ID access path across MassTransit, Hangfire and Quartz, keeping previously scheduled jobs backward compatible.",
      es: "Una sola vía de acceso al tenant ID en MassTransit, Hangfire y Quartz, manteniendo compatibles los jobs ya programados.",
    },
  },
  {
    repo: "elsa-workflows/elsa-core",
    number: 9204,
    status: "merged",
    url: "https://github.com/elsa-workflows/elsa-core/pull/9204",
    impact: {
      en: "Production servers fail fast at startup instead of booting with the insecure placeholder Identity signing key.",
      es: "Los servidores de producción fallan al arrancar en lugar de iniciar con la clave de firma de Identity de ejemplo.",
    },
  },
  {
    repo: "elsa-workflows/elsa-core",
    number: 9177,
    status: "merged",
    url: "https://github.com/elsa-workflows/elsa-core/pull/9177",
    impact: {
      en: "MySQL migrations no longer run unsupported SIGNAL statements through prepared statements, and retries are safe.",
      es: "Las migraciones de MySQL ya no ejecutan SIGNAL mediante sentencias preparadas, y los reintentos son seguros.",
    },
  },
  {
    repo: "elsa-workflows/elsa-core",
    number: 9157,
    status: "merged",
    url: "https://github.com/elsa-workflows/elsa-core/pull/9157",
    impact: {
      en: "Nested generic activity types are described without throwing when the type name has no backtick.",
      es: "Los tipos de actividad genéricos anidados se describen sin lanzar excepción cuando el nombre no incluye backtick.",
    },
  },
  {
    repo: "dotnet/aspnetcore",
    number: 70109,
    status: "open",
    url: "https://github.com/dotnet/aspnetcore/pull/70109",
    impact: {
      en: "Creates user-jwts key files with owner-only (0600) permissions on Unix and normalizes them when keys are reset.",
      es: "Crea los archivos de clave de user-jwts con permisos solo para el propietario (0600) en Unix y los normaliza al reiniciar claves.",
    },
  },
  {
    repo: "glpi-project/glpi",
    number: 26151,
    status: "open",
    url: "https://github.com/glpi-project/glpi/pull/26151",
    impact: {
      en: "Makes planning iCal export links use the authenticated user's personal token instead of token=null.",
      es: "Hace que los enlaces de exportación iCal de la planificación usen el token personal del usuario autenticado en lugar de token=null.",
    },
  },
  {
    repo: "darrenarauz21/claupet",
    number: 284,
    status: "open",
    url: "https://github.com/darrenarauz21/claupet/pull/284",
    impact: {
      en: "Lets the Terminal's file view be resized by its edges and remembers the chosen size.",
      es: "Permite cambiar el tamaño de la vista de archivos de la Terminal desde sus bordes y recuerda el elegido.",
    },
  },
  {
    repo: "darrenarauz21/claupet",
    number: 261,
    status: "merged",
    url: "https://github.com/darrenarauz21/claupet/pull/261",
    impact: {
      en: "Raises the contrast of input placeholder text with one shared style instead of per-section copies.",
      es: "Sube el contraste del texto de ayuda de los campos con un solo estilo común, en lugar de copias por sección.",
    },
  },
  {
    repo: "darrenarauz21/claupet",
    number: 260,
    status: "merged",
    url: "https://github.com/darrenarauz21/claupet/pull/260",
    impact: {
      en: "Embeds the app's own Mermaid in exported HTML and PDF, so diagrams render offline.",
      es: "Incluye el Mermaid de la app en el HTML y el PDF exportados, para que los diagramas se dibujen sin conexión.",
    },
  },
  {
    repo: "darrenarauz21/claupet",
    number: 259,
    status: "merged",
    url: "https://github.com/darrenarauz21/claupet/pull/259",
    impact: {
      en: "Adds a cross-process lock and atomic file replacement, so concurrent sessions stop losing plan updates.",
      es: "Añade un candado entre procesos y reemplazo atómico de archivos, para que varias sesiones no pierdan cambios en los planes.",
    },
  },
  {
    repo: "007UnknownUsername77/D-NvrVisorHD",
    number: 3,
    status: "merged",
    url: "https://github.com/007UnknownUsername77/D-NvrVisorHD/pull/3",
    impact: {
      en: "Camera labels, film cards and recording panels, with a wide-screen layout for export, timeline and clip lists.",
      es: "Etiquetas de cámara, film cards y paneles de grabación, con un layout para pantallas anchas en exportación, timeline y clips.",
    },
  },
  {
    repo: "007UnknownUsername77/D-NvrVisorHD",
    number: 2,
    status: "merged",
    url: "https://github.com/007UnknownUsername77/D-NvrVisorHD/pull/2",
    impact: {
      en: "Enterprise security-center redesign: five themes, a responsive desktop sidebar and a reworked live workspace.",
      es: "Rediseño con identidad enterprise security center: cinco temas, sidebar responsive y un workspace de visualización renovado.",
    },
  },
];
