// Link check for the built site.
//
//   node .github/scripts/check-links.mjs [distDir]
//
// - Internal links (/apps, /widgets/x.json, #anchors on other pages are
//   ignored) must resolve to a file in the build output.
// - Links to docs.jellyglance.com and jellyglance.com, and the targets of the
//   meta-refresh redirect pages in public/, must answer with a 2xx after
//   redirects.
// Other external links are not fetched, so third-party outages can't fail a PR.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, resolve } from "node:path";

const dist = resolve(process.argv[2] || ".vitepress/dist");
const CHECKED_HOSTS = new Set(["docs.jellyglance.com", "jellyglance.com"]);
const TIMEOUT_MS = 15000;
const CONCURRENCY = 8;

if (!existsSync(dist)) {
  console.error(`Build output not found at ${dist}. Run npm run build first.`);
  process.exit(1);
}

function htmlFiles(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return htmlFiles(path);
    return name.endsWith(".html") ? [path] : [];
  });
}

function decode(value) {
  // &amp; last, so "&amp;quot;" decodes to "&quot;" and not to a quote.
  return value.replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, "&");
}

function linksIn(html) {
  const links = [];
  for (const match of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) links.push(decode(match[1]));
  for (const match of html.matchAll(/http-equiv="refresh"\s+content="[^"]*url=([^"]+)"/gi)) links.push(decode(match[1]));
  return links;
}

function internalTarget(pathname) {
  const clean = decodeURIComponent(pathname).replace(/\/+$/, "");
  const candidates = clean === "" ? ["index.html"] : [clean, `${clean}.html`, `${clean}/index.html`];
  return candidates.map((candidate) => join(dist, candidate)).find((path) => existsSync(path) && statSync(path).isFile());
}

const broken = [];
const external = new Map();

for (const file of htmlFiles(dist)) {
  const page = `/${relative(dist, file)}`;
  // VitePress inlines hashed assets and its own router links; only real hrefs matter here.
  for (const raw of linksIn(readFileSync(file, "utf8"))) {
    if (/^(mailto:|tel:|javascript:|data:|#)/i.test(raw)) continue;
    let url;
    try {
      url = new URL(raw, `https://jellyglance.com${page}`);
    } catch {
      broken.push(`${page}: unparseable link ${raw}`);
      continue;
    }
    const isRelative = !/^[a-z][a-z0-9+.-]*:/i.test(raw) && !raw.startsWith("//");
    if (isRelative || url.hostname === "jellyglance.com") {
      if (isRelative && !internalTarget(url.pathname)) broken.push(`${page}: ${raw} is not in the build output`);
      else if (!isRelative) external.set(url.href.replace(/#.*$/, ""), page);
      continue;
    }
    if (CHECKED_HOSTS.has(url.hostname)) external.set(url.href.replace(/#.*$/, ""), page);
  }
}

async function check(url) {
  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      const response = await fetch(url, {
        redirect: "follow",
        headers: { "User-Agent": "JellyGlance-link-check" },
        signal: AbortSignal.timeout(TIMEOUT_MS)
      });
      if (response.ok) return null;
      if (attempt === 2 || response.status < 500) return `HTTP ${response.status}`;
    } catch (error) {
      if (attempt === 2) return error.message;
    }
  }
  return null;
}

const queue = [...external.entries()];
async function worker() {
  while (queue.length) {
    const [url, page] = queue.shift();
    const problem = await check(url);
    if (problem) broken.push(`${page}: ${url} (${problem})`);
  }
}
await Promise.all(Array.from({ length: CONCURRENCY }, worker));

console.log(`Checked internal links in ${htmlFiles(dist).length} pages and ${external.size} docs/site URLs.`);
if (broken.length) {
  console.error(`\n${broken.length} broken link(s):`);
  for (const line of [...new Set(broken)].sort()) console.error(`  - ${line}`);
  process.exit(1);
}
console.log("No broken links.");
