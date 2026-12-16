/**
 * The announcement bar pinned to the top of every page, on both the marketing
 * pages and the docs. Use it sparingly, for things every visitor needs to see,
 * such as a critical security update.
 *
 * Set `siteBanner` to `null` to remove the bar everywhere.
 */
export interface SiteBanner {
  /** Short bold lead, always shown. */
  title: string;
  /** Extra detail after the title. Wraps onto more lines on narrow screens. */
  message: string;
  /** Usually the blog post with the details. */
  href: string;
}

export const siteBanner: SiteBanner | null = {
  title: "Critical security update",
  message: "Update to Music Assistant 2.10.16 or later now.",
  href: "/blog/2026/12/11/critical-security-update-in-music-assistant-2-10-16/",
};
