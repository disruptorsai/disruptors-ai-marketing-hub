import React, { useState, useEffect, useMemo } from 'react';
import { usePageMeta, breadcrumb } from '@/hooks/usePageMeta';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, User, Loader2, Search, Filter, X, Tag } from 'lucide-react';
import DualCTABlock from "@/components/shared/DualCTABlock";
import FastVideo from "@/components/shared/FastVideo";
import GeometricSeparator from "@/components/shared/WavySeparator";
import { customClient } from '@/lib/custom-sdk';
import { blogPostHref, resolveBlogImage, withoutEmDash, formatBlogListingTitle, formatBlogListingExcerpt } from '@/lib/blog-public';

const PostCard = ({ post, isFeatured = false }) => {
  const formatDate = (dateString) => {
    if (!dateString) return 'No date';
    try {
      return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    } catch {
      return dateString;
    }
  };

  return (
    <motion.article
      className={`group overflow-hidden rounded-3xl border border-white/10 bg-[#121212] shadow-lg ${isFeatured ? 'col-span-1 md:col-span-2 lg:col-span-3 grid lg:grid-cols-2 gap-0' : 'flex flex-col'}`}
      whileHover={{ y: -5 }}
      transition={{ type: 'spring', stiffness: 300 }}
      aria-label={`Blog post: ${formatBlogListingTitle(post.title)}`}
    >
      <div className={`relative overflow-hidden ${isFeatured ? 'aspect-[16/9] w-full self-stretch lg:self-center' : 'aspect-[16/9] w-full'}`}>
          <img
            src={resolveBlogImage(post.image || post.cover_image_url, post.slug)}
            alt={formatBlogListingTitle(post.title)}
            className="w-full h-full object-cover object-center"
            loading="lazy"
            width={isFeatured ? "1600" : "800"}
            height={isFeatured ? "900" : "450"}
          />
          <div className="absolute inset-0 bg-black/30" aria-hidden="true"></div>
      </div>
      <div className="p-8 flex flex-col justify-between flex-grow">
          <div>
              {post.category && (
                <span className="inline-block px-3 py-1 bg-gradient-to-r from-yellow-400 to-amber-500 text-gray-900 text-xs font-bold uppercase tracking-wider rounded-full mb-3">
                  {post.category}
                </span>
              )}
              <h2 className={`mb-4 font-bold text-[#fafafa] ${isFeatured ? 'text-3xl' : 'text-xl'}`}>{formatBlogListingTitle(post.title)}</h2>
              <p className="mb-6 flex-grow leading-relaxed text-white/75">{formatBlogListingExcerpt(post.title, post.excerpt)}</p>
              {post.tags && post.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-4" aria-label="Post tags">
                  {post.tags.slice(0, 3).map((tag, i) => (
                    <span key={i} className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2 py-1 text-xs text-white/70">
                      <Tag className="w-3 h-3" aria-hidden="true" />
                      {tag}
                    </span>
                  ))}
                </div>
              )}
          </div>
          <div>
              <div className="mb-6 flex items-center text-xs text-white/60">
                  <div className="flex items-center mr-4">
                    <User className="w-3 h-3 mr-1.5" aria-hidden="true"/>
                    <span className="sr-only">Author: </span>
                    {post.author || 'Disruptors Team'}
                  </div>
                  <div className="flex items-center">
                    <Calendar className="w-3 h-3 mr-1.5" aria-hidden="true"/>
                    <time dateTime={post.publishDate || post.publish_date || post.date}>
                      {formatDate(post.publishDate || post.publish_date || post.date)}
                    </time>
                  </div>
              </div>
              <Link
                to={blogPostHref(post.slug)}
                className="-ml-2 flex items-center rounded-lg px-2 py-1 font-semibold text-[#BF953F] hover:text-[#FCF6BA] focus:outline-none focus:ring-2 focus:ring-[#BF953F] focus:ring-offset-2 focus:ring-offset-[#121212]"
                aria-label={`Read full article: ${formatBlogListingTitle(post.title)}`}
              >
                  Read the full article <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
          </div>
      </div>
    </motion.article>
  );
};


export default function Blog() {
  const [posts, setPosts] = useState([]);
  usePageMeta({
    title: 'Blog: AI Marketing, SEO & Growth | Disruptors Media',
    description: 'Insights on AI-powered marketing, SEO and GEO, lead generation, and growth from the Disruptors Media team.',
    path: '/blog',
    jsonLd: [
      breadcrumb('Blog', '/blog'),
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Disruptors Media Blog',
        url: 'https://disruptorsmedia.com/blog',
        ...(posts.length
          ? {
              mainEntity: {
                '@type': 'ItemList',
                itemListElement: posts.slice(0, 20).map((post, index) => ({
                  '@type': 'ListItem',
                  position: index + 1,
                  url: `https://disruptorsmedia.com${blogPostHref(post.slug)}`,
                  name: withoutEmDash(post.title),
                })),
              },
            }
          : {}),
      },
    ],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedTag, setSelectedTag] = useState('all');

  useEffect(() => {
    const fetchBlogPosts = async () => {
      try {
        setLoading(true);
        // Prefer the build-time listing so the prerendered /blog HTML includes post links.
        // Fall back to Supabase when the listing file is absent (local vite without a full build).
        let allPosts = [];
        try {
          const listing = await fetch('/blog-index.json');
          if (listing.ok) allPosts = await listing.json();
        } catch {
          allPosts = [];
        }
        if (!Array.isArray(allPosts) || allPosts.length === 0) {
          allPosts = await customClient.entities.Post.filter({
            is_published: true
          });
        }

        // Sort by publish date (newest first)
        const sortedPosts = (allPosts || []).sort((a, b) => {
          const dateA = new Date(a.published_at || a.created_at || 0);
          const dateB = new Date(b.published_at || b.created_at || 0);
          return dateB - dateA;
        });

        // Map to expected format
        const mappedPosts = sortedPosts.map(post => ({
          id: post.id,
          title: post.title,
          slug: post.slug,
          excerpt: post.excerpt,
          category: post.category,
          author: post.author_id ? `User ${post.author_id.substring(0, 8)}` : 'Disruptors Team',
          publishDate: post.publishDate || post.published_at || post.created_at,
          image: post.featured_image || post.image,
          content: post.content,
          tags: post.tags
        }));

        setPosts(mappedPosts);
        console.log(`✅ Loaded ${mappedPosts.length} published blog posts from Supabase`);
      } catch (err) {
        console.error('❌ Error fetching blog posts:', err);
        setError('Failed to load blog posts. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchBlogPosts();

    // Real-time subscription for instant updates when posts are published
    import('@/lib/supabase-client').then(({ supabase }) => {
      const subscription = supabase
        .channel('public_blog_updates')
        .on('postgres_changes', {
          event: '*',
          schema: 'public',
          table: 'posts',
          filter: 'is_published=eq.true'
        }, () => {
          console.log('🔄 Blog post updated, refreshing...');
          fetchBlogPosts();
        })
        .subscribe();

      return () => {
        subscription.unsubscribe();
      };
    });
  }, []);

  // Extract unique categories and tags from posts
  const categories = useMemo(() => {
    const cats = new Set(posts.map(p => p.category).filter(Boolean));
    return ['all', ...Array.from(cats)];
  }, [posts]);

  const tags = useMemo(() => {
    const tagSet = new Set();
    posts.forEach(p => {
      if (p.tags && Array.isArray(p.tags)) {
        p.tags.forEach(tag => tagSet.add(tag));
      }
    });
    return ['all', ...Array.from(tagSet)];
  }, [posts]);

  // Filtered posts based on search, category, and tag
  const filteredPosts = useMemo(() => {
    return posts.filter(post => {
      const matchesSearch = searchQuery === '' ||
        post.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.excerpt?.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCategory = selectedCategory === 'all' ||
        post.category === selectedCategory;

      const matchesTag = selectedTag === 'all' ||
        (post.tags && post.tags.includes(selectedTag));

      return matchesSearch && matchesCategory && matchesTag;
    });
  }, [posts, searchQuery, selectedCategory, selectedTag]);

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedTag('all');
  };

  return (
    <div>
      {/* Enhanced Hero Section */}
      <header className="bg-transparent py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-medium leading-tight tracking-tight text-black">
                The Disruptors Blog
              </h1>
              <p className="text-xl sm:text-2xl leading-relaxed text-black">
                Notes on the marketing and AI systems we build for service businesses. What works, what doesn't, and how to tell the difference.
              </p>
            </motion.div>

            {/* Video Content - Larger */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="rounded-3xl overflow-hidden shadow-2xl aspect-video">
                <FastVideo
                  src="/site-videos/blog/hero-michelangelo-painting.mp4"
                  preset="hero"
                  autoplay={true}
                  muted={true}
                  loop={true}
                  playsInline={true}
                  preload="metadata"
                  fetchpriority="high"
                  lazy={false}
                  className="w-full h-full object-cover"
                  aria-label="Content creation and blogging"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </header>

      {/* Search and Filter Section */}
      <section className="border-y border-white/10 bg-[#080a0d] py-8 text-[#fafafa]" aria-label="Blog search and filters">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Search Bar */}
          <div className="mb-6">
            <label htmlFor="blog-search" className="sr-only">Search blog posts</label>
            <div className="relative">
              <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-white/45" aria-hidden="true" />
              <input
                id="blog-search"
                type="search"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-xl border-2 border-white/15 bg-white/[0.04] py-3 pl-12 pr-4 text-[#fafafa] outline-none transition-all placeholder:text-white/45 focus:border-[#BF953F] focus:ring-2 focus:ring-[#BF953F]/20"
                aria-label="Search blog posts by title or content"
              />
            </div>
          </div>

          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
            <div className="flex flex-wrap gap-3 items-center">
              <Filter className="h-5 w-5 text-white/60" aria-hidden="true" />
              <span className="text-sm font-semibold text-white/75">Filter by:</span>

              {/* Category Filter */}
              <div>
                <label htmlFor="category-filter" className="sr-only">Filter by category</label>
                <select
                  id="category-filter"
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="cursor-pointer rounded-lg border-2 border-white/15 bg-[#121212] px-4 py-2 text-sm font-medium text-white/80 outline-none transition-colors hover:border-[#BF953F]/50 focus:border-[#BF953F] focus:ring-2 focus:ring-[#BF953F]/20"
                  aria-label="Filter posts by category"
                >
                  {categories.map(cat => (
                    <option key={cat} value={cat}>
                      {cat === 'all' ? 'All Categories' : cat}
                    </option>
                  ))}
                </select>
              </div>

              {/* Tag Filter */}
              <div>
                <label htmlFor="tag-filter" className="sr-only">Filter by tag</label>
                <select
                  id="tag-filter"
                  value={selectedTag}
                  onChange={(e) => setSelectedTag(e.target.value)}
                  className="cursor-pointer rounded-lg border-2 border-white/15 bg-[#121212] px-4 py-2 text-sm font-medium text-white/80 outline-none transition-colors hover:border-[#BF953F]/50 focus:border-[#BF953F] focus:ring-2 focus:ring-[#BF953F]/20"
                  aria-label="Filter posts by tag"
                >
                  {tags.map(tag => (
                    <option key={tag} value={tag}>
                      {tag === 'all' ? 'All Tags' : tag}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Clear Filters Button */}
            {(searchQuery || selectedCategory !== 'all' || selectedTag !== 'all') && (
              <motion.button
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                onClick={clearFilters}
                className="flex items-center gap-2 rounded-lg bg-white/10 px-4 py-2 text-sm font-medium text-white/80 transition-colors hover:bg-white/15 focus:outline-none focus:ring-2 focus:ring-[#BF953F]"
                aria-label="Clear all filters"
              >
                <X className="w-4 h-4" aria-hidden="true" />
                Clear Filters
              </motion.button>
            )}
          </div>

          {/* Results Count */}
          <div className="mt-4 text-sm text-white/65" role="status" aria-live="polite">
            Showing <span className="font-bold text-[#fafafa]">{filteredPosts.length}</span> of <span className="font-bold text-[#fafafa]">{posts.length}</span> articles
          </div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="bg-[#080a0d] pb-24 sm:pb-32" aria-label="Blog posts">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {loading ? (
              <div className="flex justify-center items-center py-20" role="status" aria-live="polite">
                <Loader2 className="h-8 w-8 animate-spin text-[#BF953F]" aria-hidden="true" />
                <span className="ml-3 text-white/70">Loading blog posts...</span>
              </div>
            ) : error ? (
              <div className="text-center py-20" role="alert">
                <p className="mb-4 text-red-400">{error}</p>
              </div>
            ) : filteredPosts.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-lg text-white/70">
                  {posts.length === 0
                    ? 'No blog posts available yet. Check back soon!'
                    : 'No posts match your search criteria. Try adjusting your filters.'}
                </p>
                {posts.length > 0 && (
                  <button
                    onClick={clearFilters}
                    className="mt-4 rounded-[3px] bg-[#BF953F] px-6 py-2 font-semibold text-[#0b0b0c] transition-colors hover:bg-[#AA771C] focus:outline-none focus:ring-2 focus:ring-[#BF953F] focus:ring-offset-2 focus:ring-offset-[#080a0d]"
                  >
                    Clear Filters
                  </button>
                )}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredPosts.map((post, index) => (
                  <PostCard key={post.id || post.slug} post={post} isFeatured={index === 0} />
                ))}
              </div>
            )}
        </div>
      </section>

    </div>
  );
}