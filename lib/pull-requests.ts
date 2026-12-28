import type { Contribution } from "../content/types";

/** Fields used from GitHub's search/issues response. */
export interface SearchItem {
  repository_url: string;
  number: number;
  title: string;
  state: string;
  html_url: string;
  draft?: boolean;
  pull_request?: { merged_at: string | null };
}

const API_REPOS = "https://api.github.com/repos/";

/**
 * Turns GitHub search results into the list shown on the site.
 * Leaves out the owner's own repositories, drafts and pull requests closed
 * without merging. Descriptions come from the curated list; a pull request
 * without one shows its GitHub title.
 */
export function toContributions(
  items: SearchItem[],
  curated: Contribution[],
  owner: string,
): Contribution[] {
  const impactByUrl = new Map(curated.map((c) => [c.url, c.impact]));

  return items.flatMap((item) => {
    const repo = item.repository_url.replace(API_REPOS, "");
    if (repo.toLowerCase().startsWith(`${owner.toLowerCase()}/`)) return [];

    const merged = Boolean(item.pull_request?.merged_at);
    if (!merged && (item.state !== "open" || item.draft)) return [];

    return {
      repo,
      number: item.number,
      status: merged ? ("merged" as const) : ("open" as const),
      url: item.html_url,
      impact: impactByUrl.get(item.html_url) ?? {
        en: item.title,
        es: item.title,
      },
    };
  });
}

export function countByStatus(items: Contribution[], repo?: string) {
  const selected = repo ? items.filter((c) => c.repo === repo) : items;
  return {
    merged: selected.filter((c) => c.status === "merged").length,
    open: selected.filter((c) => c.status === "open").length,
  };
}
