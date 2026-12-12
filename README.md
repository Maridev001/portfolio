# Marianna Álvarez — Portfolio

Source for [mariannaalvarez.com](https://mariannaalvarez.com), the personal site and portfolio of Marianna Álvarez, freelance Project Manager. It's a single-page React app with a Markdown blog, available in English, Spanish and Catalan.

## Tech stack

- [React 19](https://react.dev/) + [Vite 8](https://vite.dev/)
- [React Router 7](https://reactrouter.com/) for language-prefixed routes
- [marked](https://marked.js.org/) to render the Markdown blog posts
- [oxlint](https://oxc.rs/docs/guide/usage/linter) for linting
- [Web3Forms](https://web3forms.com/) for the contact form, with [hCaptcha](https://www.hcaptcha.com/) and a honeypot field against spam
- GitHub Pages for hosting, deployed by GitHub Actions

## Getting started

You need Node.js 20 or later.

```bash
npm install
npm run dev       # dev server at http://localhost:5173
```

| Script            | What it does                                                    |
| ----------------- | --------------------------------------------------------------- |
| `npm run dev`     | Starts the Vite dev server with hot reload                      |
| `npm run build`   | Regenerates `public/sitemap.xml`, then builds to `dist/`        |
| `npm run preview` | Serves the production build locally                             |
| `npm run sitemap` | Regenerates `public/sitemap.xml` only                           |
| `npm run lint`    | Runs oxlint                                                     |

## Project structure

```
├── index.html                 # HTML shell: SEO meta tags, JSON-LD, dark-mode bootstrap
├── public/                    # Static files copied as-is (images, favicons, CNAME, robots.txt)
│   ├── 404.html               # GitHub Pages SPA redirect (see "Routing")
│   └── sitemap.xml            # Generated, don't edit by hand
├── scripts/
│   └── generate-sitemap.mjs   # Builds sitemap.xml from routes and blog posts
├── src/
│   ├── main.jsx               # Entry point
│   ├── App.jsx                # Providers, routes and global modals
│   ├── index.css              # All styles
│   ├── components/            # Home page sections, header, footer, chatbot
│   │   └── modals/            # Project, service, certificate and PMI modals
│   ├── pages/                 # Home, Blog, BlogPost and legal pages
│   ├── context/               # Language, theme (light/dark) and modal state
│   ├── data/
│   │   ├── translations.js    # UI text for en / es / ca
│   │   ├── modalContent.js    # Content of the project and service modals
│   │   ├── chatFlow.js        # Scripted chatbot conversation tree
│   │   └── blog-posts/        # One Markdown file per blog post
│   ├── hooks/useFadeIn.js     # Scroll fade-in animation
│   └── utils/
│       ├── blog.js            # Loads and parses the Markdown posts
│       └── pageMeta.js        # Updates title, description, canonical and hreflang per page
└── .github/workflows/deploy.yml
```

## Common tasks

### Edit site text

All UI copy lives in [src/data/translations.js](src/data/translations.js), keyed by language (`en`, `es`, `ca`). Add or change a key in all three languages. Components read it with `t('key')` from `useLanguage()`; a missing key renders as the key name itself, which makes gaps easy to spot.

Project and service details shown in modals are in [src/data/modalContent.js](src/data/modalContent.js). The chatbot's questions and answers are in [src/data/chatFlow.js](src/data/chatFlow.js).

### Write a blog post

1. Create `src/data/blog-posts/<slug>.md`. The file name becomes the URL: `/<lang>/blog/<slug>`.
2. Start it with frontmatter:

   ```markdown
   ---
   title: "Post title"
   date: "2026-08-15"
   excerpt: "One or two sentences shown on the blog index."
   ---
   ```

3. Write the body in Markdown. Put images in `public/` and reference them with an absolute path, e.g. `![Alt text](/my-image.png)` (URL-encode spaces as `%20`).

Posts are sorted newest first by `date`. The sitemap picks up new posts on the next build. Posts aren't translated: the same file is shown under every language prefix.

### Add a page

1. Create the component in `src/pages/`.
2. Add a `<Route>` inside the `/:lang` route in [src/App.jsx](src/App.jsx).
3. Add the path to `staticRoutes` in [scripts/generate-sitemap.mjs](scripts/generate-sitemap.mjs).

## Routing and languages

Every URL starts with a language prefix: `/en`, `/es` or `/ca`. A path without one (e.g. `/blog`) redirects to the visitor's saved language from `localStorage`, then their browser language, then English. Switching language keeps the rest of the path.

GitHub Pages doesn't support client-side routing on its own, so [public/404.html](public/404.html) uses the [spa-github-pages](https://github.com/rafgraph/spa-github-pages) trick: it turns the path into a query string and redirects to `index.html`, where a small script in [index.html](index.html) restores the original URL before React loads.

## Contact details and spam

The email address is never written out in the source. [src/components/ProtectedEmail.jsx](src/components/ProtectedEmail.jsx) stores it in pieces and joins them in the browser, so scrapers that search the HTML or JS for addresses don't find it. Use `<ProtectedEmail />` wherever the address has to appear (it's on the legal pages only). The footer and chatbot point to the contact form instead.

## Deployment

Every push to `main` triggers [.github/workflows/deploy.yml](.github/workflows/deploy.yml), which runs `npm ci && npm run build` and publishes `dist/` to GitHub Pages. You can also run it by hand from the Actions tab. The custom domain is set by [public/CNAME](public/CNAME).

To check a build before pushing:

```bash
npm run build && npm run preview
```
