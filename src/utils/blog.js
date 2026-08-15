import { marked } from 'marked';

const rawPosts = import.meta.glob('../data/blog-posts/*.md', { query: '?raw', import: 'default', eager: true });

function parseFrontmatter(raw) {
    const match = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
    if (!match) return { data: {}, content: raw };

    const [, frontmatter, content] = match;
    const data = {};
    frontmatter.split('\n').forEach((line) => {
        const separatorIndex = line.indexOf(':');
        if (separatorIndex === -1) return;
        const key = line.slice(0, separatorIndex).trim();
        const value = line.slice(separatorIndex + 1).trim().replace(/^["']|["']$/g, '');
        data[key] = value;
    });

    return { data, content: content.trim() };
}

const posts = Object.entries(rawPosts)
    .map(([path, raw]) => {
        const slug = path.split('/').pop().replace('.md', '');
        const { data, content } = parseFrontmatter(raw);
        return { slug, title: data.title || slug, date: data.date || '', excerpt: data.excerpt || '', content };
    })
    .sort((a, b) => new Date(b.date) - new Date(a.date));

export function getAllPosts() {
    return posts;
}

export function getPostBySlug(slug) {
    return posts.find((post) => post.slug === slug);
}

export function renderMarkdown(markdown) {
    return marked.parse(markdown);
}
