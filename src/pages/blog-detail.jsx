import React, { useState, useEffect } from 'react';
import { customClient } from '@/lib/custom-sdk';
import { motion } from 'framer-motion';
import { Calendar, Clock, User, ArrowLeft } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw';
import usePageMeta, { truncateDescription } from '@/hooks/usePageMeta';
import { useParams } from 'react-router-dom';
import { resolveBlogImage, resolveBlogImageAbsolute, resolveBlogImageSize, rewriteBlogContentLinks, relatedBlogPosts, BLOG_SEO_OVERRIDES, normalizeBlogHeadings, blogTitleOverride } from '@/lib/blog-public';
import { Link } from 'react-router-dom';
import RelatedLinksGrid from '@/components/shared/RelatedLinksGrid';
import ResponsivePicture from '@/components/shared/ResponsivePicture';

const ORG_ID = 'https://disruptorsmedia.com/#organization';

function readBlogBootstrap(slug) {
    if (typeof window === 'undefined' || !slug || !window.__BLOG_POST_BOOTSTRAP__) return null;
    try {
        const data = JSON.parse(window.__BLOG_POST_BOOTSTRAP__);
        return data?.slug === slug ? data : null;
    } catch {
        return null;
    }
}

export default function BlogDetail() {
    const { slug: routeSlug } = useParams();
    const boot = readBlogBootstrap(routeSlug);
    const [post, setPost] = useState(boot);
    const [loading, setLoading] = useState(!boot);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchPost = async () => {
            // Prefer the clean path param (/blog/:slug); fall back to legacy ?slug= for old links.
            const slug = routeSlug || new URLSearchParams(window.location.search).get('slug');

            if (!slug) {
                setError("No post slug provided in URL.");
                setLoading(false);
                return;
            }

            try {
                const posts = await customClient.entities.Post.filter({
                    slug: slug,
                    is_published: true
                });
                if (posts && posts.length > 0) {
                    setPost(posts[0]);
                } else if (!boot) {
                    setError("Post not found.");
                }
            } catch (err) {
                if (!boot) setError("Failed to fetch post.");
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchPost();
    }, [routeSlug]);

    useEffect(() => {
        if (!post) return undefined;
        let el = document.getElementById('blog-post-bootstrap');
        if (!el) {
            el = document.createElement('script');
            el.id = 'blog-post-bootstrap';
            el.type = 'application/json';
            document.getElementById('root')?.appendChild(el);
        }
        el.textContent = JSON.stringify(post).replace(/</g, '\\u003c');
        return undefined;
    }, [post]);

    // Per-post SEO/GEO metadata + BlogPosting JSON-LD. Called unconditionally (before the
    // loading/error early-returns) so hook order stays stable; emits nothing until `post` loads.
    // Many posts open with a markdown "# Title" line that repeats the page's H1. Drop it so the
    // page has a single H1 and the derived description doesn't start with the title.
    const content = post
        ? normalizeBlogHeadings(rewriteBlogContentLinks(String(post.content || '').replace(/^\s*#\s+[^\n]*(\n+|$)/, '')))
        : '';
    // The blog pipeline fills seo_description/excerpt with the first ~160 characters of the post,
    // which usually repeat the title (38 of 50 posts on 2026-12-03) or start with a "By Disruptors
    // Media · date · N min read" byline. Use a stored description only when it was written by
    // hand; otherwise build one from the post's first real paragraph. Every source is truncated
    // at a word boundary.
    const isAutoDescription = (s) => {
        const text = String(s || '').trim().toLowerCase();
        const title = String(post?.title || '').trim().toLowerCase();
        return !text || /^by disruptors media\b/.test(text) || (title && text.startsWith(title.slice(0, 30)));
    };
    const titleStart = String(post?.title || '').trim().toLowerCase().slice(0, 30);
    const bodyText = content
        .split('\n')
        .map((line) => line.trim())
        .filter((line) => {
            if (!line || /^#{1,6}\s/.test(line) || /^[-*_]{3,}$/.test(line)) return false;
            // Bylines and repeated titles are often wrapped in markdown (*By …*, **Title?**).
            const plain = line.replace(/^[*_>\s]+/, '').toLowerCase();
            return !plain.startsWith('by disruptors media') && !(titleStart && plain.startsWith(titleStart));
        })
        .join(' ')
        .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
        .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
        .replace(/[#*_`>~]/g, '');
    const seoOverride = post ? BLOG_SEO_OVERRIDES[post.slug] : null;
    const metaDescription = seoOverride?.description
        || (post
            ? truncateDescription(
                [post.meta_description, post.seo_description, post.excerpt].find((s) => !isAutoDescription(s)) || bodyText
              )
            : '');
    // Keep the <title> within 60 characters: drop the brand suffix when it would overflow.
    const baseTitle = post ? (post.seo_title || post.meta_title || post.title) : '';
    const brandedTitle = `${baseTitle} | Disruptors Media`;
    const pageTitle = (post && blogTitleOverride(post.slug)) || seoOverride?.title || (brandedTitle.length <= 60 ? brandedTitle : baseTitle);
    const heroSize = resolveBlogImageSize(post?.featured_image, post?.slug || routeSlug);
    // custom-sdk renames created_at/updated_at to created_date/updated_date in returned records.
    const publishedAt = post ? (post.published_at || post.created_date || post.created_at) : undefined;
    const modifiedAt = post ? (post.updated_date || post.updated_at || publishedAt) : undefined;
    // Canonical is always the clean path-based URL, regardless of how the page was reached.
    const postPath = post ? `/blog/${post.slug}` : '/blog';
    const postUrl = `https://disruptorsmedia.com${postPath}`;
    usePageMeta(post ? {
        title: pageTitle,
        description: metaDescription,
        path: postPath,
        ogImage: resolveBlogImageAbsolute(post.featured_image, post.slug),
        type: 'article',
        article: {
            publishedTime: publishedAt,
            modifiedTime: modifiedAt,
            section: post.category,
        },
        jsonLd: {
            '@context': 'https://schema.org',
            '@type': 'BlogPosting',
            headline: post.title,
            ...(metaDescription ? { description: metaDescription } : {}),
            image: resolveBlogImageAbsolute(post.featured_image, post.slug),
            datePublished: publishedAt,
            dateModified: modifiedAt,
            author: post.author_name
                ? { '@type': 'Person', name: post.author_name }
                : { '@type': 'Organization', '@id': ORG_ID, name: 'Disruptors Media' },
            publisher: { '@id': ORG_ID },
            ...(post.category ? { articleSection: post.category } : {}),
            ...(Array.isArray(post.tags) && post.tags.length ? { keywords: post.tags.join(', ') } : {}),
            url: postUrl,
            mainEntityOfPage: postUrl,
        },
    } : {});

    if (loading) {
        return (
            <div className="min-h-screen bg-[#080a0d] text-[#fafafa]" aria-busy="true" aria-live="polite">
                <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">
                    <div className="mx-auto max-w-4xl px-6 py-20">
                        <div className="mb-8 h-6 w-32 rounded bg-white/10" />
                        <div className="mb-8 h-28 rounded bg-white/10 md:h-36" />
                        <div className="h-6 w-64 rounded bg-white/10" />
                    </div>
                </div>
                <div className="mx-auto -mt-20 max-w-5xl px-6">
                    <div
                        className="rounded-2xl bg-black shadow-2xl"
                        style={{ aspectRatio: `${heroSize.width} / ${heroSize.height}` }}
                    />
                </div>
                <p className="sr-only">Loading article</p>
            </div>
        );
    }

    if (error || !post) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-[#080a0d]">
                <div className="text-lg text-red-400">{error || "Post not found"}</div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#080a0d] text-[#fafafa]">
            {/* Hero Section */}
            <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">
                <div className="max-w-4xl mx-auto px-6 py-20">
                    {/* Back Button */}
                    <a
                        href="/blog"
                        className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-8"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Back to Blog
                    </a>

                    {/* Category Badge */}
                    {post.category && (
                        <div className="mb-6">
                            <span className="inline-block px-4 py-1.5 bg-blue-600 text-white text-sm font-semibold rounded-full">
                                {post.category}
                            </span>
                        </div>
                    )}

                    {/* Title */}
                    <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-8">
                        {post.title}
                    </h1>

                    {/* Meta Info */}
                    <div className="flex flex-wrap items-center gap-6 text-gray-300">
                        <div className="flex items-center gap-2">
                            <User className="w-5 h-5" />
                            <span>{post.author_name || 'Disruptors Team'}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Calendar className="w-5 h-5" />
                            <span>
                                {new Date(publishedAt).toLocaleDateString('en-US', {
                                    month: 'long',
                                    day: 'numeric',
                                    year: 'numeric'
                                })}
                            </span>
                        </div>
                        {post.read_time && (
                            <div className="flex items-center gap-2">
                                <Clock className="w-5 h-5" />
                                <span>{post.read_time}</span>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Featured Image */}
            <div className="max-w-5xl mx-auto -mt-20 px-6">
                <div
                    className="rounded-2xl overflow-hidden shadow-2xl bg-black"
                    style={{ aspectRatio: `${heroSize.width} / ${heroSize.height}` }}
                >
                    <ResponsivePicture
                        src={resolveBlogImage(post.featured_image, post.slug)}
                        alt={post.title}
                        width={heroSize.width}
                        height={heroSize.height}
                        loading="eager"
                        fetchPriority="high"
                        decoding="async"
                        sizes="(max-width: 768px) 100vw, 960px"
                        className="h-full w-full object-cover"
                    />
                </div>
            </div>

            {/* Article Content */}
            <article className="blog-article-dark max-w-3xl mx-auto px-6 py-20">
                <div className="prose prose-lg prose-invert max-w-none">
                    <style>{`
                        .prose {
                            color: rgba(250,250,250,0.78);
                        }

                        /* Headings */
                        .prose h1 {
                            font-size: 2.5rem;
                            font-weight: 800;
                            color: #fafafa;
                            margin-top: 3rem;
                            margin-bottom: 1.5rem;
                            line-height: 1.2;
                        }

                        .prose h2 {
                            font-size: 2rem;
                            font-weight: 700;
                            color: #fafafa;
                            margin-top: 4rem;
                            margin-bottom: 1.5rem;
                            line-height: 1.3;
                            padding-bottom: 0.5rem;
                            border-bottom: 2px solid rgba(191,149,63,0.35);
                        }

                        .prose h3 {
                            font-size: 1.5rem;
                            font-weight: 700;
                            color: #fafafa;
                            margin-top: 3rem;
                            margin-bottom: 1rem;
                            line-height: 1.4;
                        }

                        .prose h4 {
                            font-size: 1.25rem;
                            font-weight: 600;
                            color: #fafafa;
                            margin-top: 2rem;
                            margin-bottom: 1rem;
                        }

                        /* Paragraphs */
                        .prose p {
                            font-size: 1.125rem;
                            line-height: 1.9;
                            color: rgba(250,250,250,0.78);
                            margin-bottom: 2rem;
                        }

                        .prose p:first-of-type {
                            font-size: 1.25rem;
                            line-height: 1.8;
                        }

                        /* Links */
                        .prose a {
                            color: #BF953F;
                            text-decoration: none;
                            font-weight: 500;
                            border-bottom: 2px solid transparent;
                            transition: border-color 0.2s;
                        }

                        .prose a:hover {
                            border-bottom-color: #BF953F;
                        }

                        /* Lists */
                        .prose ul,
                        .prose ol {
                            margin: 2rem 0;
                            padding-left: 1.5rem;
                        }

                        .prose li {
                            font-size: 1.125rem;
                            line-height: 1.9;
                            margin: 1rem 0;
                            color: rgba(250,250,250,0.78);
                        }

                        .prose ul li {
                            list-style-type: disc;
                        }

                        .prose ol li {
                            list-style-type: decimal;
                        }

                        .prose li::marker {
                            color: #BF953F;
                            font-weight: 600;
                        }

                        /* Blockquotes */
                        .prose blockquote {
                            border-left: 4px solid #BF953F;
                            padding: 1.5rem 2rem;
                            margin: 3rem 0;
                            background: rgba(255,255,255,0.04);
                            border-radius: 0 0.5rem 0.5rem 0;
                            font-style: italic;
                            color: rgba(250,250,250,0.8);
                            font-size: 1.125rem;
                        }

                        /* Code */
                        .prose code {
                            background: #f3f4f6;
                            padding: 0.2rem 0.5rem;
                            border-radius: 0.25rem;
                            font-family: 'Courier New', monospace;
                            font-size: 0.95em;
                            color: #be123c;
                        }

                        .prose pre {
                            background: #1f2937;
                            color: #f3f4f6;
                            padding: 1.5rem;
                            border-radius: 0.75rem;
                            overflow-x: auto;
                            margin: 2.5rem 0;
                            line-height: 1.7;
                        }

                        .prose pre code {
                            background: transparent;
                            padding: 0;
                            color: inherit;
                            font-size: 0.95rem;
                        }

                        /* Images */
                        .prose img {
                            border-radius: 0.75rem;
                            margin: 3rem 0;
                            box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
                        }

                        /* Strong and Em */
                        .prose strong {
                            color: #fafafa;
                            font-weight: 700;
                        }

                        .prose em {
                            font-style: italic;
                            color: rgba(250,250,250,0.7);
                        }

                        /* Tables */
                        .prose table {
                            width: 100%;
                            border-collapse: collapse;
                            margin: 2.5rem 0;
                            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
                            border-radius: 0.5rem;
                            overflow: hidden;
                        }

                        .prose th {
                            background: rgba(255,255,255,0.08);
                            padding: 1rem;
                            text-align: left;
                            font-weight: 600;
                            color: #fafafa;
                            border-bottom: 2px solid rgba(191,149,63,0.35);
                        }

                        .prose td {
                            padding: 1rem;
                            color: #fafafa;
                            border-bottom: 1px solid rgba(255,255,255,0.1);
                        }

                        .prose tr:last-child td {
                            border-bottom: none;
                        }

                        .prose tr:hover {
                            background: rgba(255,255,255,0.04);
                        }

                        /* Horizontal Rule */
                        .prose hr {
                            border: none;
                            height: 1px;
                            background: linear-gradient(to right, transparent, #d1d5db, transparent);
                            margin: 4rem 0;
                        }
                    `}</style>

                    {/* Body headings are remapped so the page title stays the only H1 and the first body level is H2. */}
                    <ReactMarkdown
                        remarkPlugins={[remarkGfm]}
                        rehypePlugins={[rehypeRaw]}
                        components={{
                            h1: 'h2',
                            img: ({ node, ...props }) => (
                                <img
                                    {...props}
                                    loading={props.loading || 'lazy'}
                                    decoding={props.decoding || 'async'}
                                />
                            ),
                            table: ({ node, ...props }) => (
                                <div className="my-8 overflow-x-auto">
                                    <table {...props} />
                                </div>
                            ),
                        }}
                    >
                        {content}
                    </ReactMarkdown>
                </div>

                {/* Tags */}
                {post.tags && post.tags.length > 0 && (
                    <div className="mt-16 border-t border-white/10 pt-8">
                        <div className="flex flex-wrap gap-3">
                            {post.tags.map((tag, i) => (
                                <span
                                    key={i}
                                    className="rounded-full bg-white/10 px-4 py-2 text-sm font-medium text-white/75"
                                >
                                    #{tag}
                                </span>
                            ))}
                        </div>
                    </div>
                )}

                {relatedBlogPosts(post.slug).length > 0 && (
                    <div className="mt-16">
                        <RelatedLinksGrid
                            id="related-articles"
                            title="Related articles"
                            items={relatedBlogPosts(post.slug).map((item) => ({
                                to: item.href,
                                label: item.label,
                                desc: item.desc,
                                kind: 'Article',
                            }))}
                            contained={false}
                        />
                    </div>
                )}

                {/* Share Buttons */}
                <div className="mt-12 border-t border-white/10 pt-8">
                    <h3 className="mb-4 text-lg font-semibold text-[#fafafa]">Share this article</h3>
                    <div className="flex gap-4">
                        <a
                            href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(postUrl)}&text=${encodeURIComponent(post.title)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-lg bg-[#BF953F] px-6 py-3 font-medium text-[#0b0b0c] transition-colors hover:bg-[#d4ab55]"
                        >
                            Share on X
                        </a>
                        <a
                            href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(postUrl)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-lg bg-[#1e40af] px-6 py-3 font-medium text-white transition-colors hover:bg-[#1d4ed8]"
                        >
                            Share on LinkedIn
                        </a>
                    </div>
                </div>
            </article>
        </div>
    );
}
