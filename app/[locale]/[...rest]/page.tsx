import { notFound } from "next/navigation";

/** Sends unmatched URLs under a locale to the localized 404 page. */
export default function UnmatchedPage() {
  notFound();
}
