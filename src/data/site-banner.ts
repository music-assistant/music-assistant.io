import { getCollection } from "astro:content";

/**
 * The announcement bar pinned to the top of every page, on both the marketing
 * pages and the docs. Use it sparingly, for things every visitor needs to see,
 * such as a critical security update.
 *
 * A blog post turns the bar on with `sitewide_banner` in its frontmatter:
 *
 *   sitewide_banner:
 *     type: security
 *     title: Critical security update
 *     message: Update to Music Assistant 2.10.16 or later now.
 *     until: 2026-12-17
 *
 * `title` defaults to the post title, and `message` and `until` are optional.
 * `sitewide_banner: security` on its own also works. Only the newest post with
 * a banner is shown. A banner with `until` is left out of builds after that
 * day, and SiteBanner.astro also hides it in the browser from midnight UTC
 * after that day. The same field works on home-assistant.io and esphome.io.
 */
export interface SiteBanner {
  /** Short bold lead, always shown. */
  title: string;
  /** Extra detail after the title. Wraps onto more lines on narrow screens. */
  message?: string;
  /** The blog post that turned the banner on. */
  href: string;
  /** The last day the banner is shown, as YYYY-MM-DD in UTC. */
  until?: string;
}

export async function getSiteBanner(): Promise<SiteBanner | null> {
  const today = new Date().toISOString().slice(0, 10);
  const posts = await getCollection(
    "docs",
    (entry) =>
      entry.id.startsWith("blog/") &&
      Boolean(entry.data.sitewide_banner) &&
      !entry.data.draft,
  );

  const banners = posts
    .map((post) => {
      const banner = post.data.sitewide_banner!;
      const settings = typeof banner === "string" ? {} : banner;
      return {
        date: post.data.date?.getTime() ?? 0,
        title: settings.title ?? post.data.title,
        message: settings.message,
        href: `/${post.id}/`,
        until: settings.until?.toISOString().slice(0, 10),
      };
    })
    .filter((banner) => !banner.until || banner.until >= today)
    .sort((a, b) => b.date - a.date);

  if (!banners.length) return null;
  const { date: _date, ...banner } = banners[0];
  return banner;
}
