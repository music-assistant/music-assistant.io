// Blog posts point their preview image at the Open Home Foundation generator,
// which renders the image from the page named in its `url` parameter. Posts
// always name the production page, so on the beta site (Netlify builds the
// `beta` branch) we point the generator at the beta page instead. That way a
// beta preview shows the image the post would get once it is released.
//
// Netlify deploy previews work the same way: the generator can only render
// what is online, and a post that is not live yet only exists on the preview,
// so there the generator is pointed at the preview's own URL.

const PRODUCTION_SITE = "https://www.music-assistant.io";
const BETA_SITE = "https://beta.music-assistant.io";
const GENERATOR = "https://assets.openhomefoundation.org/opengraph";

const isBeta = process.env.BRANCH === "beta";

// Set by Netlify on deploy previews, for example
// https://deploy-preview-123--ohf-music-assistant.netlify.app
const previewSite =
  process.env.CONTEXT === "deploy-preview"
    ? process.env.DEPLOY_PRIME_URL?.replace(/\/+$/, "")
    : undefined;

const targetSite = previewSite || (isBeta ? BETA_SITE : undefined);

export function ogImageUrl(src: string): string;
export function ogImageUrl(src: string | undefined): string | undefined;
export function ogImageUrl(src: string | undefined) {
  if (!targetSite) return src;
  return src?.replace(`${GENERATOR}?url=${PRODUCTION_SITE}`, `${GENERATOR}?url=${targetSite}`);
}
