import assert from "node:assert/strict";
import { test } from "node:test";
import type { Contribution } from "../content/types";
import { countByStatus, toContributions, type SearchItem } from "./pull-requests.ts";

function pr(repo: string, number: number, extra: Partial<SearchItem> = {}): SearchItem {
  return {
    repository_url: `https://api.github.com/repos/${repo}`,
    number,
    title: `Title ${number}`,
    state: "open",
    html_url: `https://github.com/${repo}/pull/${number}`,
    pull_request: { merged_at: null },
    ...extra,
  };
}

const merged = { state: "closed", pull_request: { merged_at: "2026-12-27T00:00:00Z" } };

const curated: Contribution[] = [
  {
    repo: "a/b",
    number: 1,
    status: "open",
    url: "https://github.com/a/b/pull/1",
    impact: { en: "Curated", es: "Curada" },
  },
];

test("an open pull request moves to merged and keeps its description", () => {
  const [item] = toContributions([pr("a/b", 1, merged)], curated, "me");
  assert.equal(item?.status, "merged");
  assert.deepEqual(item?.impact, { en: "Curated", es: "Curada" });
});

test("a new pull request shows its GitHub title", () => {
  const [item] = toContributions([pr("a/b", 2)], curated, "me");
  assert.equal(item?.status, "open");
  assert.deepEqual(item?.impact, { en: "Title 2", es: "Title 2" });
});

test("closed, draft and own-repository pull requests are left out", () => {
  const items = [
    pr("a/b", 3, { state: "closed" }),
    pr("a/b", 4, { draft: true }),
    pr("Me/project", 5, merged),
  ];
  assert.deepEqual(toContributions(items, curated, "me"), []);
});

test("counts are split by status and repository", () => {
  const items = toContributions(
    [pr("a/b", 1, merged), pr("a/b", 2), pr("c/d", 3, merged)],
    curated,
    "me",
  );
  assert.deepEqual(countByStatus(items), { merged: 2, open: 1 });
  assert.deepEqual(countByStatus(items, "a/b"), { merged: 1, open: 1 });
});
