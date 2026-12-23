/*
 * Gera uma página HTML própria para cada endereço do site (home, blog, artigos e páginas de serviço),
 * com título, descrição, canonical, Open Graph e dados estruturados certos para o Google,
 * e um sitemap.xml completo. Roda no fim do "npm run build" (Netlify), em cima da pasta dist/.
 * O React continua carregando normalmente por cima de cada página.
 */
import fs from 'fs';
import path from 'path';
import { getSeoDataForPath, renderPageHtml } from './src/server/seoRenderer';
import { BLOG_ARTICLES, SERVICE_LANDINGS } from './src/data/blogArticles';

const DOMAIN = 'https://nutricaoveterinariathais.com.br';
const DIST = path.resolve(process.cwd(), 'dist');
const TODAY = new Date().toISOString().slice(0, 10);

const esc = (s: string) =>
  String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

/* Markdown simples -> HTML, só para o conteúdo que o Google lê antes do JavaScript */
function mdToHtml(md: string): string {
  const inline = (t: string) =>
    esc(t)
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_m, txt, href) => `<a href="${href}">${txt}</a>`);
  const out: string[] = [];
  let list: string[] = [];
  const flush = () => {
    if (list.length) {
      out.push('<ul>' + list.map((li) => `<li>${inline(li)}</li>`).join('') + '</ul>');
      list = [];
    }
  };
  for (const raw of (md || '').split('\n')) {
    const line = raw.trim();
    if (!line) { flush(); continue; }
    const h = line.match(/^(#{2,4})\s+(.*)$/);
    if (h) { flush(); const n = Math.min(h[1].length, 3); out.push(`<h${n}>${inline(h[2])}</h${n}>`); continue; }
    const li = line.match(/^[-*]\s+(.*)$/) || line.match(/^\d+\.\s+(.*)$/);
    if (li) { list.push(li[1]); continue; }
    flush();
    out.push(`<p>${inline(line.replace(/^>\s*/, ''))}</p>`);
  }
  flush();
  return out.join('\n');
}

const navLinks = () =>
  '<nav aria-label="Páginas do site"><ul>' +
  [
    ['/', 'Nutricionista veterinária online para cães e gatos'],
    ['/blog', 'Blog de nutrição pet'],
    ...Object.entries(SERVICE_LANDINGS).map(([slug, l]) => [`/${slug}`, l.headline || l.title]),
  ]
    .map(([href, txt]) => `<li><a href="${href}">${esc(txt)}</a></li>`)
    .join('') +
  '</ul></nav>';

function bodyFor(route: string): string {
  const seo = getSeoDataForPath(route);
  const parts: string[] = [`<h1>${esc(seo.h1)}</h1>`, `<p>${esc(seo.description)}</p>`];

  if (route.startsWith('/blog/')) {
    const a = BLOG_ARTICLES.find((x) => `/blog/${x.slug}` === route);
    if (a) parts.push(`<p>${esc(a.summary)}</p>`, `<article>${mdToHtml(a.contentMarkdown)}</article>`);
  } else if (route === '/blog') {
    parts.push(
      '<ul>' +
        BLOG_ARTICLES.map(
          (a) => `<li><a href="/blog/${a.slug}">${esc(a.title)}</a> — ${esc(a.summary)}</li>`
        ).join('') +
        '</ul>'
    );
  } else if (route !== '/') {
    const l = SERVICE_LANDINGS[route.slice(1)];
    if (l) {
      if (l.benefits?.length) parts.push('<ul>' + l.benefits.map((b) => `<li>${esc(b)}</li>`).join('') + '</ul>');
      if (l.detailedText) parts.push(mdToHtml(l.detailedText));
      if (l.faqs?.length)
        parts.push(l.faqs.map((f) => `<h2>${esc(f.question)}</h2><p>${esc(f.answer)}</p>`).join(''));
    }
  }
  parts.push(
    '<p><a href="https://api.whatsapp.com/send?phone=5511916539562">Falar com a Dra. Thais Vieira no WhatsApp</a> · Dra. Thais Vieira, médica veterinária CRMV-SP 55784 · Atendimento online para todo o Brasil.</p>',
    navLinks()
  );
  return `<main id="seo-conteudo">${parts.join('\n')}</main>`;
}

function stripTemplate(html: string): string {
  return html
    .replace(/\s*<link rel="canonical"[^>]*>/g, '')
    .replace(/\s*<meta property="og:[^"]*"[^>]*>/g, '')
    .replace(/\s*<meta name="twitter:[^"]*"[^>]*>/g, '')
    .replace(/\s*<script type="application\/ld\+json">[\s\S]*?<\/script>/g, '');
}

function main() {
  const templatePath = path.join(DIST, 'index.html');
  const template = stripTemplate(fs.readFileSync(templatePath, 'utf-8'));

  const routes = Array.from(
    new Set([
      '/',
      '/blog',
      ...BLOG_ARTICLES.map((a) => `/blog/${a.slug}`),
      ...Object.keys(SERVICE_LANDINGS).map((slug) => `/${slug}`),
    ])
  );

  for (const route of routes) {
    let html = renderPageHtml(route, template);
    html = html.replace('<div id="root"></div>', `<div id="root">${bodyFor(route)}</div>`);
    html = html.replace('</head>', '  <style>#seo-conteudo{max-width:760px;margin:0 auto;padding:110px 20px 40px;font-family:system-ui,sans-serif;color:#4A1525;line-height:1.55}#seo-conteudo a{color:#8A2E45}</style>\n  </head>');
    if (route === '/') {
      fs.writeFileSync(path.join(DIST, 'index.html'), html);
    } else {
      // /blog/x.html e /blog/x/index.html: o Netlify serve /blog/x sem redirecionar
      const outDir = path.join(DIST, route.slice(1));
      fs.mkdirSync(outDir, { recursive: true });
      fs.writeFileSync(path.join(outDir, 'index.html'), html);
      fs.writeFileSync(path.join(DIST, route.slice(1) + '.html'), html);
    }
  }

  const prio = (r: string) => (r === '/' ? '1.0' : r === '/blog' ? '0.8' : r.startsWith('/blog/') ? '0.7' : '0.9');
  const xml =
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    routes
      .map(
        (r) =>
          `  <url>\n    <loc>${DOMAIN}${r === '/' ? '/' : r}</loc>\n    <lastmod>${TODAY}</lastmod>\n    <changefreq>${
            r.startsWith('/blog/') ? 'monthly' : 'weekly'
          }</changefreq>\n    <priority>${prio(r)}</priority>\n  </url>`
      )
      .join('\n') +
    '\n</urlset>\n';
  fs.writeFileSync(path.join(DIST, 'sitemap.xml'), xml);
  console.log(`prerender: ${routes.length} páginas + sitemap.xml`);
}

main();
