import type { StaticImageData } from "next/image";

export type Locale = "en" | "es";

export type SectionId =
  | "experience"
  | "projects"
  | "open-source"
  | "ai-agents"
  | "skills"
  | "education"
  | "contact";

export interface Screenshot {
  src: StaticImageData;
  alt: string;
}

export interface FeaturedContribution {
  /** GitHub "owner/name", used to count its pull requests. */
  repo: string;
  name: string;
  role: string;
  body: string;
  highlights: string[];
  image: Screenshot;
  href: string;
}

export interface Project {
  name: string;
  body: string;
  stack: string[];
  status: string;
  inDevelopment?: boolean;
  /** null while the repository is not public. */
  href: string | null;
  linkLabel: string;
  image?: Screenshot;
}

export interface EducationEntry {
  title: string;
  org: string;
  status: string;
}

export interface SiteContent {
  jobTitle: string;
  meta: {
    title: string;
    description: string;
    keywords: string[];
    ogAlt: string;
  };
  nav: { label: string; home: string; items: Record<SectionId, string> };
  hero: {
    role: string;
    intro: string;
    availability: string;
    contactCta: string;
    cvCta: string;
    stats: { years: string; merged: string; open: string };
  };
  experience: {
    title: string;
    period: string;
    role: string;
    org: string;
    bullets: string[];
    stack: string[];
    earlier: { period: string; role: string; org: string }[];
  };
  projects: { title: string; items: Project[] };
  openSource: {
    title: string;
    intro: string;
    featured: FeaturedContribution[];
    viewPrs: string;
    imageCredit: string;
    merged: string;
    open: string;
    openNote: string;
    status: (merged: number, open: number) => string;
    verified: string;
  };
  aiAgents: {
    title: string;
    intro: string;
    usesLabel: string;
    uses: string;
    toolsLabel: string;
    tools: { name: string; href: string }[];
    responsibilityLabel: string;
    responsibility: string;
  };
  skills: { title: string; groups: { name: string; items: string[] }[] };
  education: {
    title: string;
    education: EducationEntry[];
    certificationsLabel: string;
    certifications: EducationEntry[];
    coursesLabel: string;
    courses: EducationEntry[];
    volunteeringLabel: string;
    volunteering: string;
    languagesLabel: string;
    languages: string;
    verifyNote: string;
  };
  contact: { title: string; lead: string; availability: string };
  footer: { rights: string; backToTop: string };
  notFound: { title: string; body: string; cta: string };
  skipToContent: string;
  switchLanguage: string;
}

export type ContributionStatus = "merged" | "open";

export interface Contribution {
  repo: string;
  number: number;
  status: ContributionStatus;
  url: string;
  impact: Record<Locale, string>;
}
