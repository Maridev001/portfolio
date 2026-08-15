import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getAllPosts } from '../utils/blog';
import { setPageMeta } from '../utils/pageMeta';
import { useLanguage } from '../context/LanguageContext';

function formatDate(dateString) {
    if (!dateString) return null;
    const date = new Date(dateString);
    if (Number.isNaN(date.getTime())) return dateString;
    const month = date.toLocaleDateString('en-US', { month: 'short' }).toUpperCase();
    return { month, day: date.getDate() };
}

export default function Blog() {
    const { lang } = useLanguage();
    const posts = getAllPosts();

    useEffect(() => {
        return setPageMeta({
            title: 'Blog — Marianna Álvarez',
            description: 'Notes on project management, operations, and building workflows that hold up as startups grow.',
            lang,
            routePath: '/blog',
        });
    }, [lang]);

    return (
        <div className="blog-page">
            <div className="blog-hero">
                <h1>Blog</h1>
            </div>
            <div className="blog-list">
                {posts.length === 0 && <p className="blog-empty">No posts yet.</p>}
                {posts.map((post) => {
                    const date = formatDate(post.date);
                    return (
                        <Link to={`/${lang}/blog/${post.slug}`} key={post.slug} className="blog-card">
                            {date && (
                                <div className="blog-card-date">
                                    <span>{date.month}</span>
                                    <strong>{date.day}</strong>
                                </div>
                            )}
                            <div className="blog-card-body">
                                <h2>{post.title}</h2>
                                {post.excerpt && <p>{post.excerpt}</p>}
                            </div>
                        </Link>
                    );
                })}
                <Link to={`/${lang}/`} className="blog-back">← Back to home</Link>
            </div>
        </div>
    );
}
