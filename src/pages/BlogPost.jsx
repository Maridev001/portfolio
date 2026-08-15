import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getPostBySlug, renderMarkdown } from '../utils/blog';
import { setPageMeta, SITE_URL } from '../utils/pageMeta';
import { useLanguage } from '../context/LanguageContext';

export default function BlogPost() {
    const { lang } = useLanguage();
    const { slug } = useParams();
    const post = getPostBySlug(slug);

    useEffect(() => {
        if (!post) return;

        const resetMeta = setPageMeta({
            title: `${post.title} — Marianna Álvarez`,
            description: post.excerpt,
            lang,
            routePath: `/blog/${post.slug}`,
        });

        const jsonLd = document.createElement('script');
        jsonLd.type = 'application/ld+json';
        jsonLd.text = JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BlogPosting',
            headline: post.title,
            description: post.excerpt,
            datePublished: post.date,
            author: { '@type': 'Person', name: 'Marianna Álvarez', url: SITE_URL },
            url: `${SITE_URL}/${lang}/blog/${post.slug}`,
        });
        document.head.appendChild(jsonLd);

        return () => {
            resetMeta();
            jsonLd.remove();
        };
    }, [post, lang]);

    if (!post) {
        return (
            <div className="blog-page">
                <div className="blog-body">
                    <p>Post not found.</p>
                    <Link to={`/${lang}/blog`} className="blog-back">← Back to blog</Link>
                </div>
            </div>
        );
    }

    return (
        <div className="blog-page">
            <div className="blog-hero">
                <h1>{post.title}</h1>
                {post.date && <p>{post.date}</p>}
            </div>
            <div className="blog-body">
                <div dangerouslySetInnerHTML={{ __html: renderMarkdown(post.content) }} />
                <div className="blog-cta">
                    <h3>Ready to bring more clarity to how you work?</h3>
                    <p>Let's talk about what's creating friction in your team.</p>
                    <a href="https://calendly.com/mariprofessional/" target="_blank" rel="noreferrer" className="cta-button">
                        Book a Video Call
                    </a>
                </div>
                <Link to={`/${lang}/blog`} className="blog-back">← Back to blog</Link>
            </div>
        </div>
    );
}
