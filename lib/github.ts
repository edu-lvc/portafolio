import type { Contribution } from "@/content/types";
import { contributions as curated } from "@/content/contributions";
import { toContributions, type SearchItem } from "@/lib/pull-requests";
import { site } from "@/lib/site";

export interface ContributionData {
  items: Contribution[];
  /** When GitHub returned this data. */
  verifiedAt: string;
}

const PER_PAGE = 100;
const MAX_PAGES = 10; // GitHub search returns at most 1,000 results.

async function fetchContributions(): Promise<ContributionData> {
  const found: SearchItem[] = [];
  let verifiedAt = "";

  for (let page = 1; page <= MAX_PAGES; page++) {
    // Anonymous on purpose: without a token only public data can be returned.
    const query = new URLSearchParams({
      q: `type:pr author:${site.githubUser} is:public`,
      sort: "created",
      order: "desc",
      per_page: String(PER_PAGE),
      page: String(page),
    });
    const response = await fetch(
      `https://api.github.com/search/issues?${query}`,
      {
        headers: {
          Accept: "application/vnd.github+json",
          "User-Agent": "portfolio-site",
        },
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(7000),
      },
    );
    if (!response.ok) throw new Error(`GitHub responded ${response.status}`);

    const data = (await response.json()) as {
      total_count: number;
      incomplete_results: boolean;
      items: SearchItem[];
    };
    if (data.incomplete_results || !data.items?.length) {
      throw new Error("GitHub returned incomplete search results");
    }

    found.push(...data.items);
    verifiedAt ||= new Date(
      response.headers.get("date") ?? Date.now(),
    ).toISOString();
    if (found.length >= data.total_count) break;
  }

  return {
    items: toContributions(found, curated, site.githubUser),
    verifiedAt,
  };
}

/**
 * Public pull requests, refreshed from GitHub at most once an hour.
 *
 * If GitHub fails while a published page is being refreshed, the error is
 * rethrown: Next.js then keeps serving the last good page and retries. During
 * a build or in development there may be no previous page, so the list in
 * content/contributions.ts is used, with its own date.
 */
export async function getContributions(): Promise<ContributionData> {
  try {
    return await fetchContributions();
  } catch (error) {
    const building = process.env.NEXT_PHASE === "phase-production-build";
    if (!building && process.env.NODE_ENV === "production") throw error;

    console.warn("GitHub is unavailable, using the saved list:", error);
    return { items: curated, verifiedAt: site.verifiedOn };
  }
}
