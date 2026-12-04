'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Clock,
  Linkedin,
  Sparkles,
  User,
  X,
} from 'lucide-react';
import { BlogPost, COMPANY } from '@/data/company';
import { getAssetUrl } from '@/utils/assets';
import { StarWatermark } from '@/components/StarEmblem';
import { StaggeredText } from '@/components/design-system/KineticTypography';
import BlogsHeroScroll from '@/components/blogs/BlogsHeroScroll';

export default function BlogsShowcase() {
  const { blogs } = COMPANY;
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeArticle, setActiveArticle] = useState<BlogPost | null>(null);

  const categories = ['All', ...Array.from(new Set(blogs.map((b) => b.category)))];

  const featuredBlog = blogs.find((b) => b.featured) ?? blogs[0];

  const filteredBlogs =
    selectedCategory === 'All'
      ? blogs.filter((b) => b.slug !== featuredBlog.slug)
      : blogs.filter((b) => b.category === selectedCategory);

  const gridColsClass =
    filteredBlogs.length === 4
      ? 'grid-cols-1 md:grid-cols-2'
      : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3';

  // Support URL hash deep-links (/blogs/#slug)
  useEffect(() => {
    const syncHash = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash) {
        const match = blogs.find((b) => b.slug === hash);
        if (match) setActiveArticle(match);
      }
    };
    syncHash();
    window.addEventListener('hashchange', syncHash);
    return () => window.removeEventListener('hashchange', syncHash);
  }, [blogs]);

  // Escape key closes open article modal
  useEffect(() => {
    if (!activeArticle) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveArticle(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeArticle]);

  const activeIdx = activeArticle
    ? blogs.findIndex((b) => b.slug === activeArticle.slug)
    : -1;
  const prevArticle = activeIdx > 0 ? blogs[activeIdx - 1] : null;
  const nextArticle =
    activeIdx >= 0 && activeIdx < blogs.length - 1 ? blogs[activeIdx + 1] : null;

  return (
    <>
      {/* 1. Hero Banner With Interactive Rollable Historical Chronicle */}
      <section className="relative bg-[var(--surface)] text-[var(--text-primary)] pt-24 pb-8 sm:pt-28 sm:pb-20 lg:py-24 border-b border-[var(--border)] overflow-hidden transition-colors duration-200">
        <StarWatermark size={650} position="top-right" variant="blue" opacity={0.03} rotate={15} />
        <div
          aria-hidden="true"
          className="hidden sm:block absolute top-1/4 left-1/4 w-[500px] h-[400px] bg-[var(--accent)]/[0.07] rounded-full blur-[140px] pointer-events-none transform-gpu"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 lg:gap-12 items-center">
            {/* Left Intro Column */}
            <div className="lg:col-span-6 space-y-4 sm:space-y-5">
              <div>
                <span className="ms-lh-kicker">
                  <i aria-hidden="true" />
                  Founder Essays &amp; Insights
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.12] text-[var(--text-primary)] font-display">
                <StaggeredText text="Insights &" />{' '}
                <StaggeredText text="Perspectives" isShimmer />
              </h1>

              <p className="text-sm sm:text-lg lg:text-xl text-[var(--text-muted)] font-normal leading-relaxed max-w-2xl">
                Candid essays written directly by Tech22Blocks Founder &amp; CEO Shivasai Adepu on building 22 practical products, human-led AI systems, and competing on long-term quality.
              </p>

              {/* Direct Founder Medium & LinkedIn Links */}
              <div className="pt-1 sm:pt-2 flex flex-wrap items-center gap-2 sm:gap-3">
                <a
                  href="https://shivasai8.medium.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-offset inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 rounded-xl text-[11px] sm:text-xs font-mono font-bold uppercase tracking-wider text-white bg-[#007FA2] hover:bg-[#0A6E8F] dark:bg-[#0A85B1] dark:hover:bg-[#0EA5E9] shadow-md transition-all"
                >
                  <BookOpen className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  <span>Founder on Medium</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>

                <a
                  href={`${COMPANY.linkedinUrl}/posts/`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 rounded-xl text-[11px] sm:text-xs font-mono font-semibold uppercase tracking-wider text-[var(--text-primary)] bg-[var(--surface-elevated)] hover:bg-[var(--canvas)] border border-[var(--border)] hover:border-[var(--accent)] transition-all"
                >
                  <Linkedin className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[var(--accent)]" />
                  <span>Tech22Blocks LinkedIn</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[var(--accent)]" />
                </a>

                <a
                  href="https://www.linkedin.com/in/shivasaiadepu/recent-activity/all/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-xl text-[11px] sm:text-xs font-mono font-semibold uppercase tracking-wider text-[var(--text-primary)] bg-[var(--surface-elevated)] hover:bg-[var(--canvas)] border border-[var(--border)] hover:border-[var(--accent)] transition-all"
                >
                  <User className="w-3.5 h-3.5 text-[var(--accent)]" />
                  <span>Shivasai Adepu</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[var(--accent)]" />
                </a>
              </div>
            </div>

            {/* Right Creative Stage: Brand-Themed Rollable Chronicle Scroll */}
            <div className="lg:col-span-6">
              <BlogsHeroScroll
                onReadArticle={(slug) => {
                  const found = blogs.find((b) => b.slug === slug);
                  if (found) setActiveArticle(found);
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Topic Filter Bar + Main Highlight + Founder Blog Cards Grid */}
      <section className="py-8 sm:py-12 lg:py-14 bg-[var(--canvas)] text-[var(--text-primary)] transition-colors duration-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-10">
          {/* Header & Filter Pills */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-5">
            <div>
              <span className="heading-focus-underline text-xs font-mono font-bold uppercase tracking-widest text-[var(--accent)]">
                Founder Writings
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-[var(--text-primary)] tracking-tight leading-[1.15] mt-2 sm:mt-2.5 font-display">
                <StaggeredText text="Latest" />{' '}
                <StaggeredText text="Founder Articles" isShimmer />
              </h2>
            </div>

            <div
              className="flex flex-wrap gap-1.5 sm:gap-2 p-1 sm:p-1.5 rounded-xl sm:rounded-2xl bg-[var(--surface)] border border-[var(--border)] self-start lg:self-end"
              role="tablist"
              aria-label="Filter blog articles by topic"
            >
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-lg sm:rounded-xl text-[11px] sm:text-xs font-mono font-bold transition-all cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-[#007FA2] dark:bg-[#0A85B1] text-white shadow-md'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-elevated)]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Highlighted Flagship Story ("Goal Towards Digital Competition with Tech22Blocks") */}
          {selectedCategory === 'All' && featuredBlog && (
            <article
              id={featuredBlog.slug}
              className="scroll-mt-24 group relative rounded-2xl sm:rounded-3xl bg-[var(--surface)] border-2 border-[#007FA2]/45 dark:border-[#38BDF8]/40 shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 transition-all duration-300 hover:border-[#007FA2] dark:hover:border-[#38BDF8]"
            >
              {/* Left Portrait Frame (Unobstructed Face + Official Tech22Blocks Branding) */}
              <button
                type="button"
                onClick={() => setActiveArticle(featuredBlog)}
                aria-label={`Read highlighted essay: ${featuredBlog.title}`}
                className="lg:col-span-5 relative aspect-[16/10] sm:aspect-[16/11] lg:aspect-auto lg:min-h-[380px] w-full bg-white dark:bg-[#0F172A] overflow-hidden block border-b lg:border-b-0 lg:border-r border-[var(--border)] cursor-pointer text-left"
              >
                <Image
                  src={getAssetUrl(featuredBlog.image)}
                  alt={featuredBlog.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </button>

              {/* Right Editorial Narrative Column */}
              <div className="lg:col-span-7 p-4 sm:p-8 lg:p-10 flex flex-col justify-between gap-4 sm:gap-6">
                <div className="space-y-3 sm:space-y-4">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#007FA2] dark:bg-[#0A85B1] text-white text-[11px] font-mono font-bold uppercase tracking-wider shadow-sm">
                      <Sparkles className="w-3 h-3" />
                      <span>Main Highlight &bull; Founder Vision</span>
                    </span>
                    <span className="px-3 py-1 rounded-full bg-[#007FA2]/10 dark:bg-[#38BDF8]/10 border border-[#007FA2]/25 dark:border-[#38BDF8]/25 text-[11px] font-mono font-bold text-[#007FA2] dark:text-[#38BDF8]">
                      {featuredBlog.category}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono text-[var(--text-muted)]">
                    {featuredBlog.date && (
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-[var(--accent)]" />
                        <span>{featuredBlog.date}</span>
                      </span>
                    )}
                    <span>&bull;</span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[var(--accent)]" />
                      <span>{featuredBlog.readTime}</span>
                    </span>
                    {featuredBlog.author && (
                      <>
                        <span>&bull;</span>
                        <span className="font-semibold text-[var(--text-primary)]">
                          {featuredBlog.author}
                        </span>
                      </>
                    )}
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors font-display tracking-tight leading-snug">
                    <button
                      type="button"
                      onClick={() => setActiveArticle(featuredBlog)}
                      className="text-left cursor-pointer"
                    >
                      {featuredBlog.title}
                    </button>
                  </h3>

                  <p className="text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
                    {featuredBlog.summary}
                  </p>

                  <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed line-clamp-2">
                    {featuredBlog.content[0]}
                  </p>

                  <div className="flex flex-wrap gap-2 pt-1">
                    {['22 Technology Products', 'VoiSage AI Initiative', 'Quality Over Low-Cost'].map(
                      (tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-lg bg-[var(--canvas)] border border-[var(--border)] text-[11px] font-mono text-[var(--text-primary)]"
                        >
                          {tag}
                        </span>
                      )
                    )}
                  </div>
                </div>

                <div className="pt-4 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveArticle(featuredBlog)}
                    className="btn-offset inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-mono font-bold uppercase tracking-wider text-white bg-[#007FA2] hover:bg-[#0A6E8F] dark:bg-[#0A85B1] dark:hover:bg-[#0EA5E9] shadow-md transition-all cursor-pointer"
                  >
                    <span>Read Highlighted Essay</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  {featuredBlog.mediumUrl && (
                    <a
                      href={featuredBlog.mediumUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-mono font-semibold text-[var(--text-primary)] bg-[var(--surface-elevated)] hover:border-[var(--accent)] border border-[var(--border)] transition-all"
                    >
                      <span>Read on Medium</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[var(--accent)]" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          )}

          {/* Balanced Cards Grid (Zero Overlap Badges On Artwork) */}
          <div className={`grid ${gridColsClass} gap-4 sm:gap-7`}>
            {filteredBlogs.map((blog) => (
              <article
                key={blog.slug}
                id={blog.slug}
                className={`scroll-mt-24 group relative rounded-2xl sm:rounded-3xl bg-[var(--surface)] border shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col justify-between ${
                  blog.featured
                    ? 'border-2 border-[#007FA2]/60 dark:border-[#38BDF8]/50'
                    : 'border-[var(--border)] hover:border-[var(--accent)]/60'
                }`}
              >
                <div>
                  {/* Unobstructed Blog Cover Artwork */}
                  <button
                    type="button"
                    onClick={() => setActiveArticle(blog)}
                    aria-label={`Read ${blog.title}`}
                    className="relative aspect-[16/10] w-full bg-slate-950 overflow-hidden block border-b border-[var(--border)] cursor-pointer text-left"
                  >
                    <Image
                      src={getAssetUrl(blog.image)}
                      alt={blog.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className={`object-cover ${
                        blog.imageFocus === 'top' ? 'object-top' : 'object-center'
                      } transition-transform duration-500 group-hover:scale-105`}
                    />
                  </button>

                  {/* Category, Read Time & Excerpt Content Underneath Image */}
                  <div className="p-4 sm:p-6 space-y-2.5 sm:space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        {blog.featured && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#007FA2] text-white text-[10px] font-mono font-bold uppercase tracking-wider">
                            <Sparkles className="w-2.5 h-2.5" />
                            <span>Highlight</span>
                          </span>
                        )}
                        <span className="px-2.5 py-0.5 rounded-full bg-[#007FA2]/10 dark:bg-[#38BDF8]/10 border border-[#007FA2]/25 dark:border-[#38BDF8]/25 text-[10px] font-mono font-bold uppercase tracking-wider text-[#007FA2] dark:text-[#38BDF8]">
                          {blog.category}
                        </span>
                      </div>
                      <span className="inline-flex items-center gap-1 text-[11px] font-mono text-[var(--text-muted)]">
                        <Clock className="w-3 h-3 text-[var(--accent)]" />
                        <span>{blog.readTime}</span>
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-[var(--text-muted)]">
                      {blog.date && (
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="w-3 h-3 text-[var(--accent)]" />
                          <span>{blog.date}</span>
                        </span>
                      )}
                      {blog.author && (
                        <>
                          <span>&bull;</span>
                          <span className="truncate font-semibold text-[var(--text-primary)]">
                            {blog.author}
                          </span>
                        </>
                      )}
                    </div>

                    <h3 className="text-lg sm:text-xl font-extrabold text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors font-display tracking-tight leading-snug">
                      <button
                        type="button"
                        onClick={() => setActiveArticle(blog)}
                        className="text-left cursor-pointer"
                      >
                        {blog.title}
                      </button>
                    </h3>

                    {/* Summary Excerpt underneath Title */}
                    <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed line-clamp-3">
                      {blog.summary}
                    </p>
                  </div>
                </div>

                {/* Card Footer: Read More + Medium Link */}
                <div className="px-4 sm:px-6 pb-4 sm:pb-6 pt-3 border-t border-[var(--border)] flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveArticle(blog)}
                    className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[var(--accent)] hover:underline cursor-pointer"
                  >
                    <span>Read Full Essay</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                  </button>

                  {blog.mediumUrl && (
                    <a
                      href={blog.mediumUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] font-mono font-semibold text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors"
                    >
                      <span>Medium</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Distraction-Free Full Article Reader Modal */}
      {activeArticle && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-2.5 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reader-title"
          onClick={() => setActiveArticle(null)}
        >
          <div
            className="relative w-full max-w-3xl max-h-[90dvh] overflow-y-auto rounded-2xl sm:rounded-3xl bg-[var(--surface)] text-[var(--text-primary)] border border-[var(--border)] shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Cover Banner inside Reader */}
            <div className="relative h-40 sm:h-64 w-full bg-slate-950 border-b border-[var(--border)]">
              <Image
                src={getAssetUrl(activeArticle.image)}
                alt={activeArticle.title}
                fill
                sizes="768px"
                className={`object-cover ${
                  activeArticle.imageFocus === 'top' ? 'object-top' : 'object-center'
                }`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-transparent" />
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                aria-label="Close article reader"
                className="absolute top-3 right-3 sm:top-4 sm:right-4 p-2 sm:p-2.5 rounded-xl bg-slate-950/80 hover:bg-[#007FA2] text-white border border-white/20 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 sm:p-9 space-y-4 sm:space-y-6">
              <div className="space-y-2 border-b border-[var(--border)] pb-5">
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                  {activeArticle.featured && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#007FA2] text-white font-bold">
                      <Sparkles className="w-3 h-3" />
                      <span>Main Highlight</span>
                    </span>
                  )}
                  <span className="px-3 py-1 rounded-full bg-[#007FA2]/10 dark:bg-[#38BDF8]/10 text-[#007FA2] dark:text-[#38BDF8] font-bold border border-[#007FA2]/30 dark:border-[#38BDF8]/30">
                    {activeArticle.category}
                  </span>
                  <span className="text-[var(--text-muted)]">{activeArticle.readTime}</span>
                  {activeArticle.date && (
                    <>
                      <span>&bull;</span>
                      <span className="text-[var(--text-muted)]">{activeArticle.date}</span>
                    </>
                  )}
                </div>

                <h2
                  id="reader-title"
                  className="text-xl sm:text-3xl font-extrabold font-display tracking-tight leading-snug text-[var(--text-primary)]"
                >
                  {activeArticle.title}
                </h2>

                <div className="text-xs font-mono text-[var(--text-muted)]">
                  By{' '}
                  <strong className="text-[var(--text-primary)]">
                    {activeArticle.author || 'Shivasai Adepu'}
                  </strong>
                  {activeArticle.authorRole ? ` — ${activeArticle.authorRole}` : ''}
                </div>
              </div>

              <div className="p-4 sm:p-5 rounded-2xl bg-[var(--canvas)] border border-[var(--border)] text-sm sm:text-base font-medium text-[var(--text-primary)] leading-relaxed">
                {activeArticle.summary}
              </div>

              <div className="space-y-4 text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
                {activeArticle.content.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>

              <div className="pt-5 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  {prevArticle && (
                    <button
                      type="button"
                      onClick={() => setActiveArticle(prevArticle)}
                      className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-[var(--surface-elevated)] hover:border-[var(--accent)] border border-[var(--border)] text-xs font-mono font-bold cursor-pointer"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" />
                      <span>Previous</span>
                    </button>
                  )}
                  {nextArticle && (
                    <button
                      type="button"
                      onClick={() => setActiveArticle(nextArticle)}
                      className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-[var(--surface-elevated)] hover:border-[var(--accent)] border border-[var(--border)] text-xs font-mono font-bold cursor-pointer"
                    >
                      <span>Next</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  {activeArticle.mediumUrl && (
                    <a
                      href={activeArticle.mediumUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[var(--surface-elevated)] hover:border-[var(--accent)] border border-[var(--border)] text-xs font-mono font-bold text-[var(--text-primary)]"
                    >
                      <span>Read on Medium</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[var(--accent)]" />
                    </a>
                  )}
                  <Link
                    href="/contact/"
                    className="btn-offset inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-mono font-bold uppercase tracking-wider bg-[#007FA2] hover:bg-[#0A6E8F] dark:bg-[#0A85B1] dark:hover:bg-[#0EA5E9] text-white"
                  >
                    <span>Discuss Topic</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
