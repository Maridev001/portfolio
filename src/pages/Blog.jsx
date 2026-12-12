import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getAllPosts } from '../utils/blog';
import { setPageMeta } from '../utils/pageMeta';
import { useLanguage } from '../context/LanguageContext';

const LOCALES = { en: 'en-US', es: 'es-ES', ca: 'ca-ES' };

function formatDate(dateString, locale) {
    if (!dateString) return null;
    const date = new Date(dateString);
    if (Number.isNaN(date.getTime())) return dateString;
    const month = date.toLocaleDateString(locale, { month: 'short' }).toUpperCase();
    return { month, day: date.getDate() };
}

export default function Blog() {
    const { lang, t } = useLanguage();
    const posts = getAllPosts();

    useEffect(() => {
        return setPageMeta({
            title: 'Blog — Marianna Álvarez',
            description: t('blog-desc'),
            lang,
            routePath: '/blog',
        });
    }, [lang, t]);

    return (
        <div className="blog-page">
            <div className="blog-hero">
                <h1>Blog</h1>
            </div>
            <div className="blog-list">
                {posts.length === 0 && <p className="blog-empty">{t('blog-empty')}</p>}
                {posts.map((post) => {
                    const date = formatDate(post.date, LOCALES[lang]);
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
                <Link to={`/${lang}/`} className="blog-back">{t('back-home')}</Link>
            </div>
        </div>
    );
}
