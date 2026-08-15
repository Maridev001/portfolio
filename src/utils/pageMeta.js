export const SITE_URL = 'https://mariannaalvarez.com';
const SUPPORTED_LANGS = ['en', 'es', 'ca'];
const DEFAULT_LANG = 'en';

const DEFAULTS = {
    title: 'Marianna Álvarez — Project Manager',
    description: 'Freelance Project Manager helping startups and small remote teams get organized. Clear workflows, better communication, sustainable systems. Based in Barcelona, available worldwide.',
    ogTitle: 'Marianna Álvarez — Freelance Project Manager',
    ogDescription: 'Helping startups and small remote teams get organized. Clear workflows, better communication, sustainable systems.',
};

function setMeta(name, content) {
    const el = document.querySelector(`meta[name="${name}"]`);
    if (el && content) el.setAttribute('content', content);
}

function setOgMeta(property, content) {
    const el = document.querySelector(`meta[property="${property}"]`);
    if (el && content) el.setAttribute('content', content);
}

function setCanonical(href) {
    const el = document.querySelector('link[rel="canonical"]');
    if (el) el.setAttribute('href', href);
}

function setHreflangLinks(routePath) {
    document.querySelectorAll('link[data-hreflang]').forEach((el) => el.remove());
    if (!routePath) return;

    const entries = [...SUPPORTED_LANGS.map((l) => [l, `${SITE_URL}/${l}${routePath}`]), ['x-default', `${SITE_URL}/${DEFAULT_LANG}${routePath}`]];
    entries.forEach(([hreflang, href]) => {
        const link = document.createElement('link');
        link.rel = 'alternate';
        link.hreflang = hreflang;
        link.href = href;
        link.setAttribute('data-hreflang', 'true');
        document.head.appendChild(link);
    });
}

// Sets per-page title, description, canonical, Open Graph and hreflang
// alternate tags — the index.html versions are static and otherwise
// describe every route (in every language) as the English homepage.
// `routePath` is the part after the /:lang segment, e.g. '/blog/my-post'.
// Returns a cleanup function to restore site-wide defaults on unmount.
export function setPageMeta({ title, description, lang, routePath = '' }) {
    const canonicalUrl = `${SITE_URL}/${lang}${routePath}`;

    document.title = title || DEFAULTS.title;
    setMeta('description', description || DEFAULTS.description);
    setOgMeta('og:title', title || DEFAULTS.ogTitle);
    setOgMeta('og:description', description || DEFAULTS.ogDescription);
    setOgMeta('og:url', canonicalUrl);
    setCanonical(canonicalUrl);
    setHreflangLinks(routePath);

    return function resetPageMeta() {
        document.title = DEFAULTS.title;
        setMeta('description', DEFAULTS.description);
        setOgMeta('og:title', DEFAULTS.ogTitle);
        setOgMeta('og:description', DEFAULTS.ogDescription);
        setOgMeta('og:url', `${SITE_URL}/${DEFAULT_LANG}`);
        setCanonical(`${SITE_URL}/${DEFAULT_LANG}`);
        setHreflangLinks(null);
    };
}
