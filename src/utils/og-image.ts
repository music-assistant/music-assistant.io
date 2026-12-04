// Blog posts point their preview image at the Open Home Foundation generator,
// which renders the image from the page named in its `url` parameter. Posts
// always name the production page, so on the beta site (Netlify builds the
// `beta` branch) we point the generator at the beta page instead. That way a
// beta preview shows the image the post would get once it is released.

const PRODUCTION_SITE = "https://www.music-assistant.io";
const BETA_SITE = "https://beta.music-assistant.io";
const GENERATOR = "https://assets.openhomefoundation.org/opengraph";

const isBeta = process.env.BRANCH === "beta";

export function ogImageUrl(src: string): string;
export function ogImageUrl(src: string | undefined): string | undefined;
export function ogImageUrl(src: string | undefined) {
  if (!isBeta) return src;
  return src?.replace(`${GENERATOR}?url=${PRODUCTION_SITE}`, `${GENERATOR}?url=${BETA_SITE}`);
}
