import { relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

const DOCS_DIR = fileURLToPath(new URL("../content/docs/", import.meta.url));
const TEAM = "music-assistant";
const BECOME_A_MAINTAINER =
  "https://contributors.music-assistant.io/start/how-the-project-is-organized/#become-a-maintainer";

function text(value) {
  return { type: "text", value };
}

function link(href, label) {
  return {
    type: "element",
    tagName: "a",
    properties: { href, target: "_blank", rel: ["noopener", "noreferrer"] },
    children: [text(label)],
  };
}

function profile(handle, label = handle) {
  return link(`https://github.com/${handle}`, label);
}

// People first, then the team, joined as "a", "a and b" or "a, b and c".
function maintainedBy(owners) {
  const people = owners.filter((handle) => handle !== TEAM);
  const names = people.map((handle) => [profile(handle)]);
  if (people.length < owners.length)
    names.push([text("the "), profile(TEAM, "Music Assistant team")]);
  const line = [text("Maintained by ")];
  names.forEach((name, i) => {
    if (i > 0) line.push(text(i === names.length - 1 ? " and " : ", "));
    line.push(...name);
  });
  return line;
}

function containsH1(node) {
  return node.tagName === "h1" || (node.children ?? []).some(containsH1);
}

/**
 * Puts a "Maintained by" line under the title of every provider page, naming
 * the code owners from the provider's manifest in the server repository. A
 * page whose provider is unmaintained says that it is looking for a
 * maintainer instead. The title is the page's own `# Heading`, as
 * PageTitle.astro renders nothing visible outside the blog.
 *
 * @param {{ maintainers: Record<string, string[]> }} options GitHub handles
 *   keyed by page route, as written by scripts/fetch-provider-maintainers.mjs.
 */
export function rehypeProviderMaintainers({ maintainers }) {
  return (tree, file) => {
    if (!file.path) return;
    const route = relative(DOCS_DIR, file.path)
      .split(sep)
      .join("/")
      .replace(/\.mdx?$/, "")
      .replace(/\/index$/, "");
    const owners = maintainers[route];
    const titleIndex = tree.children.findIndex(containsH1);
    if (!owners || titleIndex === -1) return;

    tree.children.splice(titleIndex + 1, 0, {
      type: "element",
      tagName: "p",
      properties: { className: ["provider-maintainers"] },
      children: owners.length
        ? maintainedBy(owners)
        : [link(BECOME_A_MAINTAINER, "Looking for a maintainer")],
    });
  };
}
