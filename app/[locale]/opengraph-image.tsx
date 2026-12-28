import { ImageResponse } from "next/og";
import { getContributions } from "@/lib/github";
import { defaultLocale, getContent, isLocale, locales } from "@/lib/i18n";
import { countByStatus } from "@/lib/pull-requests";
import { site } from "@/lib/site";

const copy = {
  en: {
    label: "EJ / Portfolio",
    stack: ".NET · C# · Rust · SQL Server",
    focus: "Application security · AI agent-assisted development",
    merged: "merged PRs",
    years: "3+ years",
  },
  es: {
    label: "EJ / Portafolio",
    stack: ".NET · C# · Rust · SQL Server",
    focus: "Seguridad de aplicaciones · Desarrollo asistido por agentes de IA",
    merged: "PR fusionados",
    years: "3+ años",
  },
};

// Alt text is set per locale in lib/metadata.ts.
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
// Refresh the GitHub pull requests at most once an hour (see lib/github.ts).
export const revalidate = 3600;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: value } = await params;
  const locale = isLocale(value) ? value : defaultLocale;
  const t = copy[locale];
  const { merged } = countByStatus((await getContributions()).items);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#08090A",
          color: "#EDEEF0",
          padding: "64px 68px 56px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 18,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "#787D83",
          }}
        >
          <span>{t.label}</span>
          <span>{`${site.location[locale]} · GMT-5`}</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              width: 72,
              height: 4,
              backgroundColor: "#C9F26C",
              marginBottom: 34,
            }}
          />
          <div
            style={{
              display: "flex",
              fontSize: 88,
              letterSpacing: "-0.05em",
              lineHeight: 1,
            }}
          >
            {site.shortName}
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 22,
              fontSize: 25,
              color: "#A3A7AC",
            }}
          >
            {t.stack}
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 10,
              fontSize: 25,
              color: "#A3A7AC",
            }}
          >
            {t.focus}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid #26292C",
            paddingTop: 24,
            fontSize: 17,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: "#787D83",
          }}
        >
          <span>{getContent(locale).jobTitle}</span>
          <span>{`${merged} ${t.merged}`}</span>
          <span>{t.years}</span>
        </div>
      </div>
    ),
    size,
  );
}
