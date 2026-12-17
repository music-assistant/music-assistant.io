---
name: create-blog-post
description: Use this if the user wants to convert a blog post from Google Docs markdown to the format used in the Music Assistant website, or wants to put a security, emergency, or other site-wide banner or alert on the website, or post live updates about an ongoing incident.
---

# Create Blog Post

Convert a draft markdown file into a properly formatted Music Assistant blog post.

If the user asks for a security, emergency, or other site-wide banner or alert, or for live updates on an incident, follow the [Site-wide banners and live updates](#site-wide-banners-and-live-updates) section instead.

## Usage

Place your draft blog post markdown file in the project root `create-blog-post/` directory (e.g., `/workspaces/music-assistant.io/create-blog-post/`), then run:

```shell
/create-blog-post
```

## What This Skill Does

Automates conversion of a draft markdown file with metadata into a production-ready Music Assistant blog post:

- Extracts metadata (blog title, author, publish date, tags, Social/OpenGraph fields)
- Removes "# Blog notes/preparations" section and lines with ☝️ emoji
- Converts `### **– Summary break / Read more –**` to `<!--more-->`
- Determines dynamic OG image text (title1/title2 headline split, category) in confirmation with you
- Processes hero image and any additional images
- Converts external links to HTML `<a>` tags with `target="_blank"`
- Formats content (removes bold from headings, fixes link references)
- Creates properly formatted blog post in `src/content/docs/blog/` with Astro/Starlight front matter

## Required Files in `create-blog-post/` Directory

1. **Draft markdown file** (any .md filename)
2. **`art.*`** - Hero/OG image (required, any common image format: `.webp`, `.png`, `.jpg`, `.jpeg`)
3. **`image2.*`, `image3.*`, etc.** - Additional images (optional, any common image format)

## Draft File Format

```markdown
# Metadata

**Blog title:** Your Blog Title

**Author:** Author Name

**Publish date:** DD-MM-YYYY

**Tags:** release, announcement

**Social/OpenGraph title** (Usually same as the blog title, visibility mostly limited to 50-60 characters)**:**
A short title.

**Social/OpenGraph description** (120-158 characters):
Influences SEO ranking. Include the main keyword, describe what readers will find, and give them a clear reason to click.

# Blog notes/preparations

☝️ Any lines with the pointer emoji can be removed during processing

# Blog content

![][image1]

Your intro paragraph here...

### **– Summary break / Read more –**

Rest of content...
```

**Notes:**

- The `![][image1]` reference should appear at the start of the "# Blog content" section. This will be replaced with the `art.webp` hero image.
- URL slug is optional and will be auto-generated from the blog title if not provided in metadata
- Lines beginning with ☝️ emoji are instructions and will be removed during processing
- The `### **– Summary break / Read more –**` marker will be converted to `<!--more-->`

## Output

Creates a production-ready blog post at:

- `src/content/docs/blog/YYYY/MM/DD/slug.md` - The formatted blog post
- `public/images/blog/YYYY/MM/DD/slug/art.webp` - OG/hero image (moved from `create-blog-post/`)
- `public/images/blog/YYYY/MM/DD/slug/image2.webp`, `image3.webp`, etc. - Additional images (converted to WebP)

## Conversion Process

### 1. Pre-process Draft

Before doing anything else, strip out embedded base64 image data from the draft file using a shell command. **Do not read the draft file before this step** — the base64 data can make the file extremely large.

Google Docs markdown exports include image references like `![][image1]` in the content body, with corresponding base64 definitions at the bottom of the file in the format:

```text
[image1]: <data:image/png;base64,iVBORw0KGgo... (potentially megabytes of data)>
```

Run this `sed` command via the Bash tool to strip them in-place:

```shell
sed -i '/^\[image[0-9]*\]: <data:/d' "create-blog-post/draft.md"
```

- This removes all lines matching the base64 image definition pattern
- The `![][image1]` references in the content body are preserved — they will be replaced with proper image paths later
- Only after this command completes should you read the draft file

### 2. Parse Metadata

- Extract blog title, author, publish date, tags (convert to YAML list), Social/OpenGraph title and description
- Auto-generate URL slug from blog title (lowercase, hyphens for spaces, remove special characters)
- Remove "# Blog notes/preparations" section and all content under it (up to "# Blog content")
- Remove all lines that start with ☝️ emoji (instruction lines)
- Convert `### **– Summary break / Read more –**` marker to `<!--more-->`

### 3. Determine Dynamic OG Image Text

The blog's OG image is rendered dynamically from meta tags rather than being flat art baked into `art.webp`, so it needs its own short headline and category text:

- **`og:image:alt`** — accessibility text for the OG image; use the Social/OpenGraph title or blog title
- **`og:image:title1`** — rendered in a **light** font weight, typically a short lead-in phrase (e.g. "What's new in")
- **`og:image:title2`** — rendered in a **bold** font weight, typically the main headline (e.g. "Music Assistant 2.9")
- Either line can be used alone, or both together — pick whichever combination best fits the desired look for this post
- **`og:image:category`** — a short display label for the image (e.g. "Announcements", "Release", "Community"). This is distinct from the YAML `tags` list used for the post itself
- **`og:image:author`** — reuse the `Author` value already captured from the draft metadata; no extra confirmation needed

Propose a title1/title2 split and a category label based on the blog title, Social/OpenGraph title, and content — then confirm both with the user before writing them into the front matter. These are freeform, creative text rather than values that can be mechanically derived, so do not guess silently.

The `og:image` and `twitter:image` meta tags do not point at `art.webp` directly — they point at the Open Home Foundation OG image generator, which fetches the post's own URL and renders an image from its `og:image:*` meta tags:

```text
https://assets.openhomefoundation.org/opengraph?url=https://www.music-assistant.io/blog/YYYY/MM/DD/slug
```

Build that URL from the post's own date/slug (same `YYYY/MM/DD/slug` used for the content and image paths). Use the same generator URL for the `cover.image` field too, so the archive/listing page shows the dynamic image as well. `art.webp` is still required for the inline hero image in the post body, but it is no longer the value of `og:image`/`twitter:image`/`cover.image`.

`assets.openhomefoundation.org` must be listed under `image.domains` in `astro.config.mjs` — Astro blocks remote images (including `cover.image`) from domains it doesn't recognize. This is already configured; only revisit it if the generator's domain ever changes.

### 4. Process Images

Before processing images, ensure the `cwebp` tool is installed. If not, install it:

```shell
# Check if cwebp is available, install if missing
which cwebp || sudo apt-get install -y webp
```

**Hero image (`art.*`):**

- Find the `art` image in `create-blog-post/` (any extension: `.webp`, `.png`, `.jpg`, `.jpeg`)
- If the source is already `.webp`, copy it to `public/images/blog/YYYY/MM/DD/slug/art.webp`
- If the source is any other format, convert to WebP: `cwebp -resize 1200 630 -q 85 input -o public/images/blog/YYYY/MM/DD/slug/art.webp`
- The OG image must be exactly 1200x630 pixels — the source image should already be this size, so use `-resize 1200 630` to ensure correctness
- Replace `![][image1]` reference in "# Blog content" section with: `<img src="/images/blog/YYYY/MM/DD/slug/art.webp" alt="Blog Title">`
- CRITICAL: Use double quotes for all HTML attributes (prevents breaking on apostrophes in alt text)
- Do NOT add inline styles (no `style` attribute) on image tags
- Alt text uses the Social/OpenGraph title or blog title
- No wrapper tags (no `<p>` tag)

**Additional images (if any):**

- Find `image2.*`, `image3.*`, etc. in `create-blog-post/` (any extension: `.webp`, `.png`, `.jpg`, `.jpeg`)
- Convert to WebP with a max width of 800px: `cwebp -resize 800 0 -q 85 input -o output.webp` (the `0` for height preserves the aspect ratio)
- If the source is already `.webp`, still re-encode it with the resize: `cwebp -resize 800 0 -q 85 input.webp -o output.webp`
- Output to `public/images/blog/YYYY/MM/DD/slug/image2.webp`, `image3.webp`, etc.
- Update references in content

### 5. Transform Links

**External links** (different domains/subdomains):

- Convert to: `<a href="URL" target="_blank" rel="noopener">text</a>`

**Internal links** (`www.music-assistant.io` and `music-assistant.io` only):

- Convert to relative path Markdown links: `[text](/path)` (strip the domain, always use relative paths)

### 6. Clean Content

- **Headings**: Remove bold formatting (`## **Title**` → `## Title`)
- **Heading levels**: If content starts with H1 (`#`), demote all headings one level (content should start at H2)
- **Subheadings**: Convert H3 (`###`) subheadings that appear directly under H2 section headings to **bold text** instead (e.g., `### Subtitle` → `**Subtitle**`)
- **Backticks**: Strip erroneous `\`` characters (preserve code blocks/inline code)
- **Text content**: Do not change the author's wording, phrasing, or writing style. The blog text should stay as-is. If you spot obvious typos or locale spelling issues (such as British English instead of American English), do not fix them silently — collect them and ask the user for confirmation before applying any changes.
- **Emojis**: Preserve all emojis that appear in the blog content. Do not strip them out.

### 7. Build Blog Post

- Create `src/content/docs/blog/YYYY/MM/DD/slug.md`
- Astro/Starlight front matter with:
  - `head` (OG image meta tags: `og:image`/`twitter:image` pointing at the OG image generator URL, plus the title1/title2/category/author values from step 3)
  - `title`
  - `description`
  - `cover` (OG image generator URL and alt — shown on the blog archive/listing page)
  - `excerpt`
  - `date` (ISO 8601 format: `YYYY-MM-DDT00:00:00.000Z`)
  - `authors` (YAML list — must match a key in `src/authors.mjs`)
  - `tags` (YAML list)
- Hero image (no wrapper)
- Intro paragraph
- `<!--more-->` tag after first paragraph
- Remaining content

### Front Matter Example

```yaml
---
head:
  - tag: meta
    attrs:
      property: "og:image"
      content: "https://assets.openhomefoundation.org/opengraph?url=https://www.music-assistant.io/blog/YYYY/MM/DD/slug"
  - tag: meta
    attrs:
      name: "twitter:image"
      content: "https://assets.openhomefoundation.org/opengraph?url=https://www.music-assistant.io/blog/YYYY/MM/DD/slug"
  - tag: meta
    attrs:
      property: og:image:alt
      content: "Social/OpenGraph title"
  - tag: meta
    attrs:
      property: "og:image:title1"
      content: "Light-weight lead-in line (optional)"
  - tag: meta
    attrs:
      property: "og:image:title2"
      content: "Bold headline"
  - tag: meta
    attrs:
      property: "og:image:author"
      content: "Author Name"
  - tag: meta
    attrs:
      property: "og:image:category"
      content: "Category Label"

title: "Blog Title"
description: "Social/OpenGraph description"
cover:
  image: "https://assets.openhomefoundation.org/opengraph?url=https://www.music-assistant.io/blog/YYYY/MM/DD/slug"
  alt: "Social/OpenGraph title"
excerpt: "First paragraph of blog content"
date: YYYY-MM-DDT00:00:00.000Z
authors:
  - authorname
tags:
  - release
  - announcement
---
```

## Example

1. Place in project root `create-blog-post/`:
   - `draft-release-update.md` - Your draft file
   - `art.webp` - OG/hero image (or `art.png`, `art.jpg`, etc.)
   - `image2.png`, `image3.png` - Additional images (any common image format)
2. Run `/create-blog-post`

This would create:

- `src/content/docs/blog/2026/01/13/release-update.md`
- `public/images/blog/2026/01/13/release-update/art.webp`
- `public/images/blog/2026/01/13/release-update/image2.webp`, `image3.webp` (if additional images exist)

## Important Notes

**Image references:**

- Draft: `![][image1]` (at start of "# Blog content" section) → Output: `art.webp` hero image (1200x630, OG image)
- Draft: `![][image2]` → Look for `image2.*` (any format), convert to `image2.webp` (max 800px wide)
- Draft: `![][image3]` → Look for `image3.*` (any format), convert to `image3.webp` (max 800px wide)
- Source images can be any common format (`.webp`, `.png`, `.jpg`, `.jpeg`) — all are converted/re-encoded to `.webp`

**Requirements:**

- Hero image reference should appear at the start of the "# Blog content" section
- `cwebp` tool is required — the skill will auto-install it via `sudo apt-get install -y webp` if not already present

**Content processing:**

- Remove "# Blog notes/preparations" section entirely
- Remove all lines starting with ☝️ emoji (instruction lines)
- Convert `### **– Summary break / Read more –**` to `<!--more-->`

**Output format:**

- Filename: `slug.md`
- Blog post path: `src/content/docs/blog/YYYY/MM/DD/slug.md`
- Image directory: `public/images/blog/YYYY/MM/DD/slug/`
- Tags in YAML list format (even single tag)

**Link handling:**

- `www.music-assistant.io` and `music-assistant.io` links must be converted to relative paths (e.g., `https://www.music-assistant.io/foo` → `/foo`)
- All other domains/subdomains → HTML `<a>` tags with `target="_blank" rel="noopener"`

## Site-wide banners and live updates

The banner across the top of every page is never added by editing the site's components. It's always turned on from a blog post, and it links to that post. If someone asks to put a security, emergency, or other important banner or alert on the website, tell them:

1. The banner comes from a blog post. They write a post explaining what's happening and what readers need to do, then add `sitewide_banner` to its frontmatter.
2. For an ongoing event, such as a security incident, the post can optionally be a live post. Readers then see a timeline of updates that the team adds as the event develops.

Then help them write or update the post. If they don't have a post yet, ask for the content, or offer to draft one for them to review. Don't publish a banner that links to a placeholder post.

The same frontmatter fields work on home-assistant.io and esphome.io.

### Turn on the banner

Add `sitewide_banner` to the post's frontmatter:

```yaml
sitewide_banner:
  type: security
  title: Critical security update
  message: Update to Music Assistant 2.10.16 or later now.
  until: 2026-12-17
```

- `type` (required): the banner's style. Only `security` is supported: HA Yellow with HA Black text, a warning icon, and a **More info** button. The build fails if the type is missing or unknown.
- `title` (optional): the bold text at the start of the banner. Defaults to the post title. Keep it short, such as "Critical security update", because post titles are usually too long for a banner.
- `message` (optional): one short sentence after the title that says what readers need to do. Use sentence case and end with a period.
- `until` (optional): the last day the banner is shown, as `YYYY-MM-DD` in UTC. For example, for a banner that stays up for a week from a post dated December 11, use `until: 2026-12-17`. Without it, the banner stays until someone removes `sitewide_banner` from the post.

`sitewide_banner: security` on its own also works, with the post title as the banner text.

How the banner works:

- The whole banner is one link to the post. On phones, it shows the full message over several lines rather than cutting it short.
- Only one banner is shown at a time. If several posts have `sitewide_banner`, the post with the newest date wins. Live updates don't change which post that is.
- The banner is set when the site is built. It appears or changes with the next deploy after the post is merged. A banner with `until` is left out of every build after that day, so it disappears with the first deploy after that day. If the banner must be gone at a set time, trigger a deploy then.
- Removing the banner is a separate step from resolving the event. After a security incident is resolved, people still need to update, so keep the banner up until most people have. Then remove `sitewide_banner` or set `until`.
- Each click on the banner sends a **Site Banner** event to Plausible, with a `link` property set to the post's URL.
- The code is in `src/data/site-banner.ts` and `src/components/SiteBanner.astro`.

### Make the post a live post (optional)

A live post is updated as an event develops. It suits security incidents and outages, where the team posts what they know and adds more as they learn it. Use it only when updates are expected. A one-off announcement is a normal post.

1. Add `live: true` and `status: ongoing` to the frontmatter.
2. Write the post as usual. The content outside the updates is the summary: what happened, who is affected, and what readers need to do. Keep it current as the event develops.
3. Wrap each update in a `live-update` block, with its time in UTC and an optional short title:

   ```md
   :::live-update{time="2026-12-11T14:30:00Z" title="Fix released"}
   Music Assistant **2.10.16** is out with the fix.
   :::
   ```

   Anything that works in a post works inside an update: formatting, lists, links, images, code blocks, and alerts such as `> [!NOTE]`.

4. When the event is over, set `status: resolved` and add a final update that says so.

How live posts work:

- The updates show as a timeline below the summary, under an **Updates** heading, newest first. They can be written in any order in the file.
- A **Live updates** pill shows above the title. A note above the timeline says the post will be updated as the event is ongoing. When the post is resolved, both change to say so.
- Each update has its own link, such as `#update-20261211-143000`, so people can share a specific update.
- The newest update sets the post's **Updated** time and moves the post up the blog list, where it shows the latest update's time and title. The post's URL and date never change.
- Times are always UTC. Write them as `YYYY-MM-DDTHH:MM:SSZ`. Each update needs its own time: the build stops if two updates in a post have the same time, or if a post has updates without `live: true`.
- The code is in `src/utils/live-updates.mjs`, with the pill, the **Updated** time and the timeline styles in `src/pages/blog/[...slug].astro`, and the blog card parts in `src/components/marketing/BlogCard.astro`.

### Example

A security post with a banner and live updates:

```md
---
title: "Critical security update in Music Assistant 2.10.16"
description: "Update Music Assistant to 2.10.16 now to fix a critical vulnerability."
date: 2026-12-11T00:00:00.000Z
authors:
  - marcel
tags:
  - security
live: true
status: ongoing
sitewide_banner:
  type: security
  title: Critical security update
  message: Update to Music Assistant 2.10.16 or later now.
  until: 2026-12-17
---

Please update Music Assistant to 2.10.16 now to fix a critical security vulnerability.

:::live-update{time="2026-12-11T09:00:00Z" title="Fix released"}
Music Assistant 2.10.16 is out with the fix.
:::
```

## Post-processing summary

After the blog post has been created, output a summary to the user covering:

**Metadata:**

- Title, author (and whether they were verified in `src/authors.mjs`), date, tags
- OG image title1/title2 split and category label, and confirmation that these were reviewed with the user

**Images:**

- Each source image, its original dimensions/format, and where it was output (with the conversion applied)

**Content transformations:**

- A bulleted list of every notable transformation applied, such as:
  - Sections/content removed (base64 data, blog template, notes, instruction lines)
  - Image references replaced
  - Summary break conversion
  - Link conversions (external to HTML, internal to relative markdown)
  - Quote/blockquote formatting
  - Heading changes (reformatted, promoted/demoted, bold removed, H3 → bold subheadings)
  - Escape character cleanup

**Proposed text changes (requires user approval):**

- If any typos or locale spelling issues were spotted (such as British to American English), list each one and ask the user whether to apply them. Do not apply these changes until the user confirms.
