// Build-time prerender for the Canal marketing site.
// Runs after `vite build`. It renders each public page to static HTML so search
// engines and AI crawlers can read the page text without running JavaScript,
// and gives each page its own canonical URL, title and description.
// index.html itself is not edited: every head change happens here, on the built files.
import { build } from "vite";
import react from "@vitejs/plugin-react";
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const SITE = "https://www.getcanal.app";
const root = resolve(dirname(new URL(import.meta.url).pathname), "..");
const dist = join(root, "dist");
const ssrDir = join(root, ".prerender-ssr");

const HOME_TITLE = "Canal — Your AI. Your rules.";
const HOME_DESC =
  "Give the AI assistant you already use its own phone number and email. Canal screens out spam and strangers, sorts people into groups with your rules, and passes along what matters.";

// path, output file, title, description, canonical path
const PAGES = [
  { path: "/", out: "index.html", title: HOME_TITLE, desc: HOME_DESC, canonical: "/" },
  { path: "/test-your-ai", out: "test-your-ai/index.html", title: "Test your AI with Canal — Canal", desc: "Before you sign up, check that your AI app can connect to Canal. The test uses the same sign-in steps as a real connection, with a test server that has no messages or accounts in it.", canonical: "/test-your-ai" },
  { path: "/sms-terms", out: "sms-terms/index.html", title: "Canal SMS Terms", desc: "Canal SMS Terms.", canonical: "/sms-terms" },
  { path: "/privacy", out: "privacy/index.html", title: "Canal Privacy Policy", desc: "Canal Privacy Policy.", canonical: "/privacy" },
  { path: "/terms", out: "terms/index.html", title: "Canal Terms of Service", desc: "Canal Terms of Service.", canonical: "/terms" },
  { path: "/10dlc", out: "10dlc/index.html", title: "What is 10DLC? — Canal", desc: "What is 10DLC?", canonical: "/10dlc" },
  { path: "/what-is-10dlc", out: "what-is-10dlc/index.html", title: "What is 10DLC? — Canal", desc: "What is 10DLC?", canonical: "/10dlc" },
];

// Structured data for the homepage. Prices match the homepage beta pricing section.
const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE}/#organization`,
      name: "Canal",
      legalName: "Watch1Do1 LLC",
      url: `${SITE}/`,
      email: "support@getcanal.app",
      logo: `${SITE}/icon-512.png`,
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${SITE}/#software`,
      name: "Canal",
      url: `${SITE}/`,
      description: HOME_DESC,
      applicationCategory: "CommunicationApplication",
      operatingSystem: "Web",
      publisher: { "@id": `${SITE}/#organization` },
      offers: {
        "@type": "Offer",
        name: "Private beta",
        price: "10",
        priceCurrency: "USD",
        description: "$10 for 3 months, plus 3 invites that earn you future discounts, and you pick your number and email.",
        url: `${SITE}/#pricing`,
      },
    },
  ],
};

const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function mustReplace(html, re, replacement, label) {
  if (!re.test(html)) throw new Error(`prerender: could not find ${label} in built index.html`);
  return html.replace(re, replacement);
}

function pageHtml(template, page, body) {
  const url = SITE + (page.canonical === "/" ? "/" : page.canonical);
  let html = template;
  html = mustReplace(html, /<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${url}" />`, "canonical");
  html = mustReplace(html, /<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${url}" />`, "og:url");
  html = html.replace(/(<meta (?:property="og:image"|name="twitter:image") content=")https:\/\/getcanal\.app\//g, `$1${SITE}/`);
  if (page.title !== HOME_TITLE) {
    html = mustReplace(html, /<title>[^<]*<\/title>/, `<title>${esc(page.title)}</title>`, "title");
    html = html.replace(/(<meta (?:property="og:title"|name="twitter:title") content=")[^"]*(")/g, `$1${esc(page.title)}$2`);
  }
  if (page.desc !== HOME_DESC) {
    html = mustReplace(html, /<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${esc(page.desc)}" />`, "description");
    html = html.replace(/(<meta (?:property="og:description"|name="twitter:description") content=")[^"]*(")/g, `$1${esc(page.desc)}$2`);
  }
  if (page.path === "/") {
    const json = JSON.stringify(JSON_LD, null, 2).replace(/</g, "\\u003c");
    html = mustReplace(html, /<\/head>/, `<script type="application/ld+json">\n${json}\n</script>\n</head>`, "</head>");
  }
  html = mustReplace(html, /<div id="root"><\/div>/, `<div id="root">${body}</div>`, "root div");
  return html;
}

async function main() {
  await build({
    root,
    configFile: false,
    logLevel: "warn",
    plugins: [react()],
    build: { ssr: join(root, "src/App.tsx"), outDir: ssrDir, emptyOutDir: true, copyPublicDir: false },
  });
  const mod = await import(pathToFileURL(join(ssrDir, "App.js")).href);
  const { renderToString } = await import("react-dom/server");
  const React = (await import("react")).default;
  const App = mod.default;
  const template = readFileSync(join(dist, "index.html"), "utf8");
  if (!template.includes('<div id="root"></div>')) throw new Error("prerender: dist/index.html has no empty root div");

  for (const page of PAGES) {
    // The app picks its page from window.location.pathname; give it this page's path.
    globalThis.window = globalThis;
    globalThis.location = new URL(SITE + page.path);
    const body = renderToString(React.createElement(React.StrictMode, null, React.createElement(App)));
    if (!body || body.length < 200) throw new Error(`prerender: empty render for ${page.path}`);
    const out = join(dist, page.out);
    mkdirSync(dirname(out), { recursive: true });
    writeFileSync(out, pageHtml(template, page, body));
    console.log(`prerendered ${page.path} -> dist/${page.out} (${body.length} chars)`);
  }
  rmSync(ssrDir, { recursive: true, force: true });
}

main().catch((e) => { console.error(e); process.exit(1); });
