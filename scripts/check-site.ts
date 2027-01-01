// Checks every page, link and redirect against the December 2026 SEO audit and final copy document. Run with:
//   npx tsx scripts/check-site.ts                          the live site
//   npx tsx scripts/check-site.ts http://localhost:3000    another copy, such as `next start`
import http from "node:http";
import https from "node:https";
import nextConfig from "../next.config";

const live = "https://www.credence.africa";
const base = (process.argv[2] ?? live).replace(/\/$/, "");
const eventId = "724iOJS0Ml6DuXDids5r";

const problems: string[] = [];
const fail = (page: string, problem: string) => {
  problems.push(`${page}: ${problem}`);
};

type Answer = { status?: number; location?: string; html: string };
const get = (address: string, host?: string) =>
  new Promise<Answer>((resolve, reject) => {
    const client = address.startsWith("https:") ? https : http;
    client
      .get(address, { headers: { "user-agent": "credence-site-check", ...(host && { host }) } }, (res) => {
        let html = "";
        res.setEncoding("utf8");
        res.on("data", (part) => (html += part));
        res.on("end", () => resolve({ status: res.statusCode, location: res.headers.location, html }));
      })
      .on("error", reject);
  });

/** Eight at a time, so the check never looks like an attack. */
async function each<T>(items: T[], run: (item: T) => Promise<void>) {
  const queue = [...items];
  await Promise.all(Array.from({ length: 8 }, async () => { while (queue.length) await run(queue.shift()!); }));
}

/** The structured data each kind of page must carry. */
const markup = (path: string) =>
  path === "/" ? ["Organization", "WebSite"] : path.startsWith("/insights/") ? ["Article"] : path.startsWith("/services") ? ["Service", "BreadcrumbList"] : [];

const plain = (text = "") => text.replace(/&amp;/g, "&").replace(/&#x27;/g, "'").replace(/&quot;/g, '"').trim();
const hasId = (html: string, id: string) => html.includes(`id="${id}"`);
const pages = new Map<string, Answer>();
/** Answers are kept, so a page that many links share is fetched once. */
const page = async (path: string) => {
  if (!pages.has(path)) pages.set(path, await get(base + path));
  return pages.get(path)!;
};

async function main() {
  const listed = [...(await get(`${base}/sitemap.xml`)).html.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]));
  if (!listed.length) fail("/sitemap.xml", "lists no pages");
  const seen = { title: new Map<string, string>(), description: new Map<string, string>() };
  const links = new Map<string, string[]>();

  await each(listed, async ({ origin, pathname }) => {
    const { status, html } = await page(pathname);
    if (origin !== live) fail(pathname, `the sitemap lists it on ${origin}`);
    if (status !== 200) return fail(pathname, `answers ${status}`);
    const canonical = html.match(/<link rel="canonical" href="([^"]*)"/)?.[1];
    if (!canonical || new URL(canonical).href !== live + pathname) fail(pathname, `canonical is ${canonical}`);
    const found = {
      title: plain(html.match(/<title>([^<]*)<\/title>/)?.[1]),
      description: plain(html.match(/<meta name="description" content="([^"]*)"/)?.[1]),
    };
    for (const field of ["title", "description"] as const) {
      const other = seen[field].get(found[field]);
      if (!found[field]) fail(pathname, `has no ${field}`);
      else if (other) fail(pathname, `shares its ${field} with ${other}`);
      seen[field].set(found[field], pathname);
    }
    const h1 = html.match(/<h1[\s>]/g)?.length ?? 0;
    if (h1 !== 1) fail(pathname, `has ${h1} H1 headings`);
    for (const type of markup(pathname)) if (!html.includes(`"@type":"${type}"`)) fail(pathname, `has no ${type} data`);
    for (const [, question] of html.matchAll(/"@type":"Question","name":"([^"]+)"/g)) if (!question.endsWith("?")) fail(pathname, `asks "${question}" without a question mark`);
    const ruledOut = html.match(/credence (advisory|consult)\b|(advisory|consult)\.credence\.africa|more than justice|(investor|capital) advisory|influence legislation/i);
    if (ruledOut) fail(pathname, `says "${ruledOut[0]}"`);
    for (const [, href] of html.matchAll(/<a\b[^>]*?href="([^"]+)"/g)) {
      const link = new URL(plain(href), live + pathname);
      const target = link.pathname + link.hash;
      if (link.origin === live) links.set(target, [...(links.get(target) ?? []), pathname]);
    }
  });

  await each([...links], async ([href, pathnames]) => {
    const [path, id] = href.split("#");
    const others = new Set(pathnames).size - 1;
    const from = pathnames[0] + (others ? ` and ${others} more` : "");
    const { status, html } = await page(path);
    if (status !== 200) fail(from, `links to ${path}, which answers ${status}`);
    else if (id && !hasId(html, id)) fail(from, `links to ${href}, which has no such section`);
  });

  const rules = (await nextConfig.redirects!()) as { source: string; destination: string; has?: { type: string; key?: string; value: string }[] }[];
  await each(rules, async ({ source, destination, has }) => {
    const condition = has?.[0];
    const host = condition?.type === "host" ? condition.value : undefined;
    // A redirect keeps the query it was asked with.
    const query = condition?.type === "query" ? `?${condition.key}=${condition.value}` : "";
    const path = source.replace("/:id*", "/old-post").replace("/:path*", "/anything").replace(":id", eventId) + query;
    const from = (host ?? "") + path;
    const { status, location } = await (host && base === live ? get(`https://${host}${path}`) : get(base + path, host));
    const to = new URL(destination.replace(":id", eventId) + query, live);
    if (status !== 308 || new URL(location ?? "", live).href !== to.href) return fail(from, `answers ${status} to ${location}, not 308 to ${to.href}`);
    const end = to.origin === live ? await page(to.pathname) : await get(to.href);
    if (end.status !== 200) fail(from, `ends on ${to.href}, which answers ${end.status}`);
    else if (to.hash && !hasId(end.html, to.hash.slice(1))) fail(from, `ends on ${to.href}, which has no such section`);
  });

  console.log(`${base}: ${listed.length} pages, ${links.size} internal links and ${rules.length} redirects checked`);
  if (problems.length) {
    console.error(`${problems.length} problems\n- ${problems.sort().join("\n- ")}`);
    process.exit(1);
  }
  console.log("no problems found");
}

main();
