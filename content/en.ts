import type { SiteContent } from "./types";
import claupetImage from "./images/claupet.webp";
import elsaImage from "./images/elsa.webp";
import marcaliaImage from "./images/marcalia.webp";

export const en: SiteContent = {
  jobTitle: "Software Engineer",
  meta: {
    title: "Eduardo Felipe Jurado — Software Engineer | .NET, Rust & Security",
    description:
      "Software Engineer in Panama. Enterprise software with C#, .NET, Rust and SQL Server, application security and AI agent-assisted development.",
    keywords: [
      "Eduardo Felipe Jurado",
      "Eduardo Jurado",
      "Software Engineer",
      ".NET developer",
      "C# developer",
      "Rust",
      "Tauri",
      "SQL Server",
      "application security",
      "AI agents",
      "Panama",
    ],
    ogAlt:
      "Eduardo Felipe Jurado — Software Engineer. .NET, C#, Rust and SQL Server, application security and AI agents",
  },
  nav: {
    label: "Main navigation",
    home: "home",
    items: {
      experience: "Experience",
      projects: "Projects",
      "open-source": "Open source",
      "ai-agents": "AI agents",
      skills: "Stack",
      education: "Education",
      contact: "Contact",
    },
  },
  hero: {
    role: "Software Engineer · .NET, C#, Rust, Tauri and SQL Server",
    intro:
      "I develop enterprise software, backend and full stack: I automate processes, integrate systems and treat security as part of development.",
    availability: "Open to backend, full-stack and security-focused roles",
    contactCta: "Email me",
    cvCta: "Download CV (PDF, Spanish)",
    stats: {
      years: "years in enterprise software",
      merged: "merged open-source PRs",
      open: "open PRs, not merged",
    },
  },
  experience: {
    title: "Experience",
    period: "April 2023 – present",
    role: "Software / IT Engineer",
    org: "Agro-industrial sector · Panama",
    bullets: [
      "Develop and maintain the sugar harvest weighing application, with Rust, Tauri and SQL Server.",
      "Built the sugarcane data recording system and the hauliers' payroll system, the latter in Microsoft Fabric.",
      "Develop enterprise applications in C#, ASP.NET and VB.NET, and integrate REST APIs with SQL Server, Azure SQL and Azure Storage.",
      "Develop mobile applications with .NET MAUI, Xamarin and Android (with NFC), and with AppSheet and Power Apps for over 100 users.",
      "Automate workflows with Power Automate and n8n, with a 40% efficiency improvement in the Power Automate ones, and build Power BI dashboards.",
      "Administer Windows and Linux servers, permissions, hardening and GLPI, and deploy with GitHub, Azure DevOps and Docker.",
    ],
    stack: ["Rust", "Tauri", "TypeScript", "C#", ".NET", "VB.NET", ".NET MAUI", "SQL Server", "Azure", "Power Platform", "Docker"],
    earlier: [
      {
        period: "2022 – present",
        role: "Software Developer and IT Support Consultant",
        org: "Independent · .NET, Power Platform, SAP Business One, networks and firewalls",
      },
      {
        period: "Dec 2022 – Mar 2023",
        role: "IT Support Intern",
        org: "Agro-industrial sector · Panama · more than 200 computers",
      },
    ],
  },
  projects: {
    title: "Projects",
    items: [
      {
        name: "Marcalia",
        body: "Attendance kiosk for Windows: employees scan their badge, the app shows their photo and saves the entry to SQL Server. It only reports success once the database confirms the record, and protects its settings with a PIN hashed with Argon2id.",
        stack: ["Rust", "Tauri 2", "TypeScript", "SQL Server"],
        status: "v0.1.0 · open source",
        href: "https://github.com/edu-lvc/marcalia",
        linkLabel: "View repository",
        image: {
          src: marcaliaImage,
          alt: "Marcalia in demo mode: a recorded entry for a fictional employee, with photo, code and time",
        },
      },
      {
        name: "SecureFlow",
        body: "Security tool for coding agents. It checks the repository for the controls an agent claims to have applied, with mappings to CWE and OWASP. It also audits pfSense configurations.",
        stack: ["Python", "ASP.NET Core", "GitHub Actions"],
        status: "v0.2.1 · released",
        href: "https://github.com/edu-lvc/SecureFlow",
        linkLabel: "View repository",
      },
      {
        name: "Panama Fuel Prices API",
        body: "A structured public API for Panama's official fuel prices, which are currently spread across sources that are hard to consume.",
        stack: ["REST API", "Data extraction", "Automation"],
        status: "In development",
        inDevelopment: true,
        href: null,
        linkLabel: "Repository not public yet",
      },
    ],
  },
  openSource: {
    title: "Open source",
    intro: "Contributions to third-party projects, with a link to every pull request.",
    featured: [
      {
        repo: "elsa-workflows/elsa-core",
        name: "Elsa Workflows",
        role: "Contributor · elsa-core",
        body: "Open-source workflow engine for .NET.",
        highlights: [
          "Tenant isolation across EF Core, HTTP caching, MassTransit, Hangfire and Quartz.",
          "Production startup blocked when the signing key is insecure.",
          "Fixes to MySQL migrations and CI publishing order.",
        ],
        image: {
          src: elsaImage,
          alt: "Elsa Studio: visual designer showing an order review workflow",
        },
        href: "https://github.com/elsa-workflows/elsa-core/pulls?q=is%3Apr+author%3Aedu-lvc",
      },
      {
        repo: "darrenarauz21/claupet",
        name: "Claupet",
        role: "Contributor with write access · project by Darren Araúz",
        body: "Desktop app for working with several coding agents.",
        highlights: [
          "Saving from several sessions without losing changes.",
          "Exported diagrams that render offline.",
          "Better contrast for placeholder text.",
        ],
        image: {
          src: claupetImage,
          alt: "Claupet Terminal: an agent session with the code changes it made",
        },
        href: "https://github.com/darrenarauz21/claupet/pulls?q=is%3Apr+author%3Aedu-lvc",
      },
    ],
    viewPrs: "View my pull requests",
    imageCredit: "Elsa and Claupet screenshots: official repositories, MIT license.",
    merged: "Merged",
    open: "Open",
    openNote: "Proposals under review, not integrated yet.",
    status: (merged, open) =>
      [merged > 0 && `${merged} merged`, open > 0 && `${open} open`]
        .filter(Boolean)
        .join(" · "),
    verified: "Verified on GitHub on",
  },
  aiAgents: {
    title: "Development with AI agents",
    intro: "One year developing with agents, within my 3+ years of experience.",
    usesLabel: "What I use them for",
    uses: "Planning, implementation, refactoring, migrations, testing, code review, debugging and open source.",
    toolsLabel: "Tools",
    tools: [
      { name: "Claude Code", href: "https://claude.com/product/claude-code" },
      { name: "OpenCode", href: "https://opencode.ai" },
      { name: "Orca", href: "https://www.onorca.dev" },
    ],
    responsibilityLabel: "My responsibility",
    responsibility:
      "I define the architecture, review the code before it is integrated and validate it with tests.",
  },
  skills: {
    title: "Stack",
    groups: [
      {
        name: "Development",
        items: ["C#", ".NET", "ASP.NET Core", "Entity Framework Core", "VB.NET", "Rust", "Tauri", "TypeScript", "JavaScript", "Python", "Java / Spring"],
      },
      {
        name: "Mobile",
        items: [".NET MAUI", "Xamarin", "Android SDK", "NFC"],
      },
      {
        name: "Architecture",
        items: ["REST APIs", "MVC / MVVM", "SOLID", "Multi-tenancy", "ADR"],
      },
      {
        name: "Data",
        items: ["SQL Server", "Azure SQL", "PostgreSQL", "MySQL / MariaDB", "SQLite", "Power BI", "Microsoft Fabric"],
      },
      {
        name: "Cloud & DevOps",
        items: ["Azure", "Azure DevOps", "AWS Amplify", "Docker", "Git / GitHub", "GitHub Actions", "CI/CD"],
      },
      {
        name: "Security",
        items: ["Secure development", "Threat modeling", "OWASP / CWE", "Hardening", "auditd", "Fortinet", "Wireshark"],
      },
      {
        name: "Infrastructure",
        items: ["Windows Server", "Linux", "Active Directory", "VMware", "pfSense", "Zabbix", "GLPI", "SAP Business One (support)"],
      },
      {
        name: "Automation",
        items: ["Power Automate", "Power Apps", "AppSheet", "n8n"],
      },
      {
        name: "Quality",
        items: ["Unit, integration and regression testing", "Code review", "Technical documentation"],
      },
    ],
  },
  education: {
    title: "Education",
    education: [
      { title: "B.Sc. in Cybersecurity", org: "Universidad Tecnológica de Panamá", status: "Final year · 2023 – 2027" },
      { title: "Back End Development (Java / Spring)", org: "Oracle Next Education", status: "2023" },
      { title: "Cybersecurity labs", org: "networks with pfSense and Active Directory, auditd, Blue Team Labs Online and TryHackMe", status: "Academic" },
    ],
    certificationsLabel: "Certifications",
    certifications: [
      { title: "Fortinet NSE 3", org: "Fortinet", status: "2026" },
      { title: "Fortinet NSE 2", org: "Fortinet", status: "2026" },
      { title: "OCI 2025 Certified Foundations Associate", org: "Oracle", status: "2025" },
      { title: "Certified Fundamentals in Cybersecurity", org: "Fortinet", status: "2024" },
      { title: "Oracle Cloud Data Management 2023 Certified Foundations Associate", org: "Oracle", status: "2023" },
    ],
    coursesLabel: "Courses",
    courses: [
      { title: "SOC Analyst Level 1 Bootcamp (v6)", org: "ComunidadDOJO", status: "2025" },
      { title: "SC-200 and AZ-204 preparation courses (not certifications)", org: "Microsoft Learn", status: "2025" },
      { title: "Ethical Hacker", org: "Cisco Networking Academy", status: "2024" },
      { title: "LFD121: Developing Secure Software", org: "The Linux Foundation", status: "2023" },
      { title: "Junior Cybersecurity Analyst Career Path", org: "Cisco Networking Academy", status: "2023" },
      { title: "Google IT Support Professional Certificate", org: "Coursera", status: "2022 – 2023" },
    ],
    volunteeringLabel: "Volunteering",
    volunteering: "Technology tutor, Glasswing International (Jan – Apr 2023)",
    languagesLabel: "Languages",
    languages: "Spanish (native) · English (technical)",
    verifyNote: "Credentials available on request.",
  },
  contact: {
    title: "Contact",
    lead: "I am interested in backend and full-stack .NET roles, and security-focused development.",
    availability: "Panama (GMT-5) · Available for remote work",
  },
  footer: {
    rights: "All rights reserved.",
    backToTop: "Back to top",
  },
  notFound: {
    title: "This route does not exist.",
    body: "The page may have moved, or the link may be incorrect.",
    cta: "Back to the portfolio",
  },
  skipToContent: "Skip to content",
  switchLanguage: "Ver en español",
};
