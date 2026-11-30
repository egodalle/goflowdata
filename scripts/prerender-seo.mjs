// Post-build step: writes one HTML file per route with its own <title>, meta tags,
// canonical URL and a plain-text version of the page inside #root, so search engines,
// link previews and AI assistants can read the site without running JavaScript.
// React replaces the #root content as soon as the app loads.
// Also writes dist/sitemap.xml.

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const { siteUrl, routes } = JSON.parse(readFileSync(join(root, 'src/seo/routes.json'), 'utf8'));
const template = readFileSync(join(dist, 'index.html'), 'utf8');

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const nav = [
  ['/', 'Home'],
  ['/health-check', 'Free data health check'],
  ['/pricing', 'Pricing'],
  ['/services', 'Services'],
  ['/projects', 'Case studies'],
  ['/blog', 'Blog'],
  ['/about', 'About'],
  ['/contact', 'Contact'],
];

function setTag(html, pattern, replacement, label) {
  if (!pattern.test(html)) throw new Error(`prerender-seo: could not find ${label} in dist/index.html`);
  return html.replace(pattern, replacement);
}

function render(route) {
  const url = `${siteUrl}${route.path === '/' ? '' : route.path}`;
  let html = template;
  html = setTag(html, /<title>[\s\S]*?<\/title>/, `<title>${esc(route.title)}</title>`, '<title>');
  html = setTag(html, /<meta name="description" content="[^"]*"\s*\/?>/, `<meta name="description" content="${esc(route.description)}" />`, 'meta description');
  html = setTag(html, /<meta property="og:title" content="[^"]*"\s*\/?>/, `<meta property="og:title" content="${esc(route.title)}" />`, 'og:title');
  html = setTag(html, /<meta property="og:description" content="[^"]*"\s*\/?>/, `<meta property="og:description" content="${esc(route.description)}" />`, 'og:description');
  html = setTag(html, /<meta property="og:url" content="[^"]*"\s*\/?>/, `<meta property="og:url" content="${url}" />`, 'og:url');
  html = setTag(html, /<link rel="canonical" href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${url}" />`, 'canonical');

  const body = [
    `<header><nav>${nav.map(([href, label]) => `<a href="${href}">${esc(label)}</a>`).join(' · ')}</nav></header>`,
    `<main><h1>${esc(route.h1)}</h1>`,
    ...route.body.map((p) => `<p>${esc(p)}</p>`),
    `<p><a href="/health-check">Get a free e-commerce data health check</a> · <a href="mailto:edgodalle@goflowdata.com">edgodalle@goflowdata.com</a></p></main>`,
    `<footer><p>© GoFlow Data</p></footer>`,
  ].join('');
  const prerendered = `<div id="root"><div style="max-width:760px;margin:0 auto;padding:120px 24px;font-family:system-ui,sans-serif;line-height:1.6">${body}</div></div>`;
  return setTag(html, /<div id="root"><\/div>/, prerendered, '<div id="root"></div>');
}

for (const route of routes) {
  const html = render(route);
  // "/" -> dist/index.html; "/pricing" -> dist/pricing.html and dist/pricing/index.html
  // (covers static hosts with and without "clean URL" handling).
  if (route.path === '/') {
    writeFileSync(join(dist, 'index.html'), html);
  } else {
    const rel = route.path.replace(/^\//, '');
    mkdirSync(dirname(join(dist, rel)), { recursive: true });
    writeFileSync(join(dist, `${rel}.html`), html);
    mkdirSync(join(dist, rel), { recursive: true });
    writeFileSync(join(dist, rel, 'index.html'), html);
  }
}

// Keep a clean copy of the app shell for client-side-only routes (SPA fallback).
writeFileSync(join(dist, '200.html'), template);

const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map(
    (r) =>
      `  <url><loc>${siteUrl}${r.path === '/' ? '/' : r.path}</loc><lastmod>${today}</lastmod><priority>${
        r.path === '/' ? '1.0' : r.path === '/health-check' || r.path === '/pricing' ? '0.9' : '0.7'
      }</priority></url>`,
  )
  .join('\n')}
</urlset>
`;
writeFileSync(join(dist, 'sitemap.xml'), sitemap);

console.log(`prerender-seo: wrote ${routes.length} pages and sitemap.xml`);
