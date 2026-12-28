import type { Locale } from "@/content/types";
import { getContributions } from "@/lib/github";
import { getContent } from "@/lib/i18n";
import { countByStatus } from "@/lib/pull-requests";
import { site } from "@/lib/site";
import { Nav } from "./Nav";
import { Hero } from "./Hero";
import { Experience } from "./Experience";
import { Skills } from "./Skills";
import { OpenSource } from "./OpenSource";
import { Projects } from "./Projects";
import { AiAgents } from "./AiAgents";
import { Education } from "./Education";
import { Contact } from "./Contact";
import { Footer } from "./Footer";

function JsonLd({ locale }: { locale: Locale }) {
  const content = getContent(locale);

  const schema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    alternateName: site.shortName,
    jobTitle: content.jobTitle,
    description: content.meta.description,
    url: `${site.url}/${locale}`,
    mainEntityOfPage: `${site.url}/${locale}`,
    email: `mailto:${site.email}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "David",
      addressRegion: "Chiriquí",
      addressCountry: "PA",
    },
    sameAs: [site.github, site.linkedin],
    knowsAbout: [
      "C#",
      ".NET",
      "ASP.NET Core",
      "SQL Server",
      "Rust",
      "Tauri",
      "Backend development",
      "Full-stack development",
      "Application security",
      "Systems integration",
      "AI agent-assisted development",
      "Open source",
    ],
    alumniOf: [
      {
        "@type": "CollegeOrUniversity",
        name: "Universidad Tecnológica de Panamá",
      },
      {
        "@type": "EducationalOrganization",
        name: "Oracle Next Education",
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
      }}
    />
  );
}

export async function SitePage({ locale }: { locale: Locale }) {
  const content = getContent(locale);
  const contributions = await getContributions();

  return (
    <>
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-paper focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-ink"
      >
        {content.skipToContent}
      </a>

      <Nav locale={locale} content={content} />

      <main id="content">
        <Hero content={content} counts={countByStatus(contributions.items)} />
        <Experience content={content} />
        <Projects content={content} />
        <OpenSource
          locale={locale}
          content={content}
          contributions={contributions}
        />
        <AiAgents content={content} />
        <Skills content={content} />
        <Education content={content} />
        <Contact content={content} />
      </main>

      <Footer content={content} />
      <JsonLd locale={locale} />
    </>
  );
}
