import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import {
  mkdir,
  mkdtemp,
  readFile,
  readdir,
  rm,
  writeFile,
} from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The docs `main` branch documents the stable server, every other branch the
// next release.
const SERVER_BRANCH = process.env.BRANCH === "main" ? "stable" : "dev";
const SERVER_REPO = "https://github.com/music-assistant/server.git";
const PROVIDERS_DIR = "music_assistant/providers";
const DOCS_LINK =
  /^https?:\/\/(?:www\.)?music-assistant\.io\/([^#?]+?)\/?(?:[#?].*)?$/;
const DOCS_DIR = fileURLToPath(new URL("../src/content/docs/", import.meta.url));
const OUTPUT = fileURLToPath(
  new URL("../src/data/provider-maintainers.json", import.meta.url),
);

// Reads the manifests with git rather than the GitHub API: the API limits
// unauthenticated calls per address, and Netlify builds from shared addresses.
// The checkout holds nothing but the manifest of each provider.
async function readManifests() {
  const checkout = await mkdtemp(join(tmpdir(), "music-assistant-server-"));
  try {
    const git = (...args) => execFileSync("git", args, { stdio: "pipe" });
    git(
      "clone",
      "--quiet",
      "--depth=1",
      "--filter=blob:none",
      "--sparse",
      "--branch",
      SERVER_BRANCH,
      SERVER_REPO,
      checkout,
    );
    git(
      "-C",
      checkout,
      "sparse-checkout",
      "set",
      "--no-cone",
      `/${PROVIDERS_DIR}/*/manifest.json`,
    );
    const providers = await readdir(join(checkout, PROVIDERS_DIR));
    return await Promise.all(
      providers.map(async (provider) =>
        JSON.parse(
          await readFile(
            join(checkout, PROVIDERS_DIR, provider, "manifest.json"),
            "utf8",
          ),
        ),
      ),
    );
  } finally {
    await rm(checkout, { recursive: true, force: true });
  }
}

function pageExists(route) {
  return [".md", ".mdx", "/index.md", "/index.mdx"].some((suffix) =>
    existsSync(`${DOCS_DIR}${route}${suffix}`),
  );
}

async function main() {
  // Several providers can share one page, which then lists all their owners.
  // An unmaintained provider adds none: a page left without owners says that
  // it is looking for a maintainer.
  const maintainers = {};
  for (const manifest of await readManifests()) {
    const { domain, documentation, stage, codeowners = [] } = manifest;
    if (!domain || domain.startsWith("_") || domain === "test") continue;
    const route = DOCS_LINK.exec(documentation ?? "")?.[1];
    if (!route) continue;
    if (!pageExists(route)) {
      console.warn(
        `[provider-maintainers] ${domain} links to ${documentation}, which has no page`,
      );
      continue;
    }
    const owners = (maintainers[route] ??= []);
    if (stage === "unmaintained") continue;
    for (const handle of codeowners.map((owner) => owner.replace(/^@/, ""))) {
      if (!owners.some((o) => o.toLowerCase() === handle.toLowerCase()))
        owners.push(handle);
    }
  }

  await mkdir(dirname(OUTPUT), { recursive: true });
  await writeFile(OUTPUT, JSON.stringify(maintainers, null, 2) + "\n");
  console.log(
    `[provider-maintainers] wrote ${Object.keys(maintainers).length} pages from the ${SERVER_BRANCH} branch`,
  );
}

// The file is not committed, so a build starting from a fresh clone has
// nothing to fall back on and Astro cannot resolve the import. Write an empty
// object instead: pages then simply show no "Maintained by" line. An existing
// file is kept, so a local dev server carries on showing whatever it last
// fetched.
main().catch(async (e) => {
  console.warn(`[provider-maintainers] fetch failed. ${e}`);
  if (existsSync(OUTPUT)) {
    console.warn("[provider-maintainers] keeping the file already on disk");
    return;
  }
  await mkdir(dirname(OUTPUT), { recursive: true });
  await writeFile(OUTPUT, "{}\n");
  console.warn(
    "[provider-maintainers] wrote an empty file so the build can proceed",
  );
});
