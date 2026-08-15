import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const SITE_URL = 'https://mariannaalvarez.com';
const LANGS = ['en', 'es', 'ca'];
const DEFAULT_LANG = 'en';
const postsDir = join(__dirname, '..', 'src', 'data', 'blog-posts');

function frontmatterDate(raw) {
    const match = raw.match(/^---\n([\s\S]*?)\n---/);
    if (!match) return null;
    const dateLine = match[1].split('\n').find((line) => line.trim().startsWith('date:'));
    if (!dateLine) return null;
    return dateLine.split(':').slice(1).join(':').trim().replace(/^["']|["']$/g, '');
}

const staticRoutes = [
    { path: '/', priority: '1.0' },
    { path: '/blog', priority: '0.8' },
    { path: '/privacy-policy', priority: '0.3' },
    { path: '/legal-notice', priority: '0.3' },
    { path: '/cookie-policy', priority: '0.3' },
];

const postRoutes = readdirSync(postsDir)
    .filter((file) => file.endsWith('.md'))
    .map((file) => {
        const slug = file.replace(/\.md$/, '');
        const raw = readFileSync(join(postsDir, file), 'utf-8');
        return { path: `/blog/${slug}`, lastmod: frontmatterDate(raw), priority: '0.6' };
    });

const routes = [...staticRoutes, ...postRoutes];

function alternatesBlock(routePath) {
    return LANGS.map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${SITE_URL}/${l}${routePath}" />`)
        .concat(`    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE_URL}/${DEFAULT_LANG}${routePath}" />`)
        .join('\n');
}

const urls = routes.flatMap((route) =>
    LANGS.map((lang) => `  <url>
    <loc>${SITE_URL}/${lang}${route.path}</loc>${route.lastmod ? `\n    <lastmod>${route.lastmod}</lastmod>` : ''}
    <priority>${route.priority}</priority>
${alternatesBlock(route.path)}
  </url>`)
);

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`;

writeFileSync(join(__dirname, '..', 'public', 'sitemap.xml'), xml);
console.log(`sitemap.xml generated with ${urls.length} URLs (${routes.length} routes × ${LANGS.length} languages)`);
