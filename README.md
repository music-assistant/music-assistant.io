# music-assistant.io

Documentation site for Music Assistant built with Astro Starlight.

**🔗 Live Site**: https://music-assistant.io

**🔗 Beta Site**: https://beta.music-assistant.io

## Contributing

Opening a pull request? See **[CONTRIBUTING.md](CONTRIBUTING.md)** first: it says which branch to
use and what a new music source or player needs beyond the page. New to editing these docs?
[Write documentation](https://contributors.music-assistant.io/without-code/write-docs/) on the
contributors site walks you through it.

## Quick Start

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Build for production
pnpm build

# Preview production build
pnpm preview
```

## Development

- **Framework**: [Astro](https://astro.build/) with [Starlight](https://starlight.astro.build/)
- **Node Version**: 22+
- **Dev Server**: http://localhost:4321

## Project Structure

```
/
├── src/
│   ├── content/docs/      # Markdown documentation files
│   ├── styles/            # Custom CSS (branding)
│   ├── components/        # Custom Astro components
│   ├── pages/             # Homepage, getting started, and blog routes
│   ├── layouts/           # Shared marketing page layout
│   └── assets/            # Logo files
├── public/
│   ├── assets/            # Static images
│   ├── videos/            # Video files
│   ├── callback/          # OAuth callback endpoint
│   └── cast-receiver/     # Google Cast receiver
├── astro.config.mjs       # Astro configuration
└── dist/                  # Build output
```

The homepage, `/get-started/` and the blog use `MarketingLayout.astro`. The
look is minimal and dark-first in the Open Home Foundation family (near-black,
off-white and the logo blue as the one accent), with a music-scene feel from
Inter throughout, mono track captions (IBM Plex Mono)
and a little print grain. Colour comes from album art, as in the app:
`Cover.astro` renders mesh-gradient stand-in covers from the genre palettes
in `src/data/marketing.ts`, used for the genre shelf, plugin and setlist
thumbnails and the closing section. Light mode follows the system setting or the header
toggle. `src/styles/marketing.css` holds the tokens and base styles; sections
pick a tone (`base`, `alt` or `inverse`) with `Section.astro`, and every
component carries its own scoped styles. Screenshots come in dark and light
pairs and switch with the theme.

- `src/components/home/`: one component per homepage section
- `src/components/get-started/`: the installation stepper
- `src/components/marketing/`: header, footer and blog card
- `src/components/marketing/ui/`: small building blocks (`Section`, `Button`,
  `Icon` for lucide icons, `AppWindow` for screenshots, `SectionHeading`,
  `CodeBlock`, …)
- `src/data/marketing.ts`: the lists of sources, speakers, plugins and people
  shown on the homepage
- `src/scripts/marketing.ts`: menu, scroll reveal, install tabs and copy buttons

The documentation overview is at `/documentation/`, and all other documentation
URLs remain unchanged.

The blog pages render the existing `src/content/docs/blog/` collection at its
original URLs. Starlight Blog still provides RSS, tag/author pages, and crosspost
redirects. The release badge uses the same build-time release data as the docs.
A stable server release rebuilds `main` and `beta` through Netlify build hooks
(`.github/workflows/rebuild-on-release.yml`), so the badge follows it.

---

[![A project from the Open Home Foundation](https://www.openhomefoundation.org/badges/ohf-project.png)](https://www.openhomefoundation.org/)
