'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Clock,
  Linkedin,
  MessageSquare,
  Send,
  User,
  X,
} from 'lucide-react';
import { BlogPost, COMPANY } from '@/data/company';
import { getAssetUrl } from '@/utils/assets';
import { StarWatermark } from '@/components/StarEmblem';
import { StaggeredText } from '@/components/design-system/KineticTypography';
import BlogsHeroScroll from '@/components/blogs/BlogsHeroScroll';

interface BlogComment {
  id: string;
  name: string;
  email: string;
  comment: string;
  createdAt: string;
}

const STORAGE_KEY = 'tech22blocks_blog_comments_v1';

export default function BlogsShowcase() {
  const { blogs } = COMPANY;
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeArticle, setActiveArticle] = useState<BlogPost | null>(null);
  const [commentBlog, setCommentBlog] = useState<BlogPost | null>(null);
  const [commentsBySlug, setCommentsBySlug] = useState<Record<string, BlogComment[]>>({});

  // Comment modal form state
  const [nameInput, setNameInput] = useState('');
  const [emailInput, setEmailInput] = useState('');
  const [commentInput, setCommentInput] = useState('');
  const [formError, setFormError] = useState('');
  const [formNotice, setFormNotice] = useState('');

  const categories = ['All', ...Array.from(new Set(blogs.map((b) => b.category)))];

  const filteredBlogs =
    selectedCategory === 'All'
      ? blogs
      : blogs.filter((b) => b.category === selectedCategory);

  // Load saved comments from browser localStorage
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        setCommentsBySlug(JSON.parse(raw));
      }
    } catch {
      // Ignore storage read issues in restricted contexts
    }
  }, []);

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

  // Escape key closes either open modal
  useEffect(() => {
    if (!activeArticle && !commentBlog) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveArticle(null);
        setCommentBlog(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeArticle, commentBlog]);

  const openCommentModal = (blog: BlogPost) => {
    setCommentBlog(blog);
    setFormError('');
    setFormNotice('');
  };

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentBlog) return;

    const trimmedName = nameInput.trim();
    const trimmedEmail = emailInput.trim();
    const trimmedComment = commentInput.trim();

    if (!trimmedName || !trimmedEmail || !trimmedComment) {
      setFormError('Please fill in your name, email ID, and comment.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setFormError('Please enter a valid email address.');
      return;
    }

    const newEntry: BlogComment = {
      id: `${Date.now()}`,
      name: trimmedName,
      email: trimmedEmail,
      comment: trimmedComment,
      createdAt: new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
    };

    const existing = commentsBySlug[commentBlog.slug] || [];
    const updated = {
      ...commentsBySlug,
      [commentBlog.slug]: [newEntry, ...existing],
    };

    setCommentsBySlug(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage write limits
    }

    setNameInput('');
    setEmailInput('');
    setCommentInput('');
    setFormError('');
    setFormNotice('Your comment has been posted.');
  };

  const activeIdx = activeArticle
    ? blogs.findIndex((b) => b.slug === activeArticle.slug)
    : -1;
  const prevArticle = activeIdx > 0 ? blogs[activeIdx - 1] : null;
  const nextArticle =
    activeIdx >= 0 && activeIdx < blogs.length - 1 ? blogs[activeIdx + 1] : null;

  return (
    <>
      {/* 1. Hero Banner With Interactive Rollable Historical Chronicle */}
      <section className="relative bg-[var(--surface)] text-[var(--text-primary)] pt-24 sm:pt-28 pb-14 sm:pb-20 lg:py-24 border-b border-[var(--border)] overflow-hidden transition-colors duration-200">
        <StarWatermark size={650} position="top-right" variant="blue" opacity={0.03} rotate={15} />
        <div
          aria-hidden="true"
          className="absolute top-1/4 left-1/4 w-[500px] h-[400px] bg-[var(--accent)]/[0.07] rounded-full blur-[140px] pointer-events-none transform-gpu"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Intro Column */}
            <div className="lg:col-span-6 space-y-5">
              <div>
                <span className="ms-lh-kicker">
                  <i aria-hidden="true" />
                  Engineering Essays &amp; Founder Perspectives
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.12] text-[var(--text-primary)] font-display">
                <StaggeredText text="Insights &" />{' '}
                <StaggeredText text="Perspectives" isShimmer />
              </h1>

              <p className="text-base sm:text-lg lg:text-xl text-[var(--text-muted)] font-normal leading-relaxed max-w-2xl">
                Candid founder reflections by Shivasai Adepu and technical architecture essays from the Tech22Blocks team on AI business models, product speed, and durable software design.
              </p>

              {/* Direct LinkedIn Profile & Company Feed Links */}
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href={`${COMPANY.linkedinUrl}/posts/`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-offset inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs font-mono font-bold uppercase tracking-wider text-white bg-[var(--accent)] hover:bg-[var(--accent-hover)] shadow-md transition-all"
                >
                  <Linkedin className="w-4 h-4" />
                  <span>Tech22Blocks LinkedIn</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>

                <a
                  href="https://www.linkedin.com/in/shivasaiadepu/recent-activity/all/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs font-mono font-semibold uppercase tracking-wider text-[var(--text-primary)] bg-[var(--surface-elevated)] hover:bg-[var(--canvas)] border border-[var(--border)] hover:border-[var(--accent)] transition-all"
                >
                  <User className="w-3.5 h-3.5 text-[var(--accent)]" />
                  <span>Shivasai Adepu Updates</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[var(--accent)]" />
                </a>
              </div>
            </div>

            {/* Right Creative Stage: Rollable Historical Chronicle Scroll */}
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

      {/* 2. Topic Filter Bar + Image-Top Blog Cards Grid (matching svss.co.in/blog/ layout) */}
      <section className="py-10 sm:py-12 lg:py-14 bg-[var(--canvas)] text-[var(--text-primary)] transition-colors duration-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
          {/* Header & Filter Pills */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
            <div>
              <span className="heading-focus-underline text-xs font-mono font-bold uppercase tracking-widest text-[var(--accent)]">
                Explore Articles
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-[var(--text-primary)] tracking-tight leading-[1.15] mt-2.5 font-display">
                <StaggeredText text="Latest" />{' '}
                <StaggeredText text="Engineering Articles" isShimmer />
              </h2>
            </div>

            <div
              className="flex flex-wrap gap-2 p-1.5 rounded-2xl bg-[var(--surface)] border border-[var(--border)] self-start lg:self-end"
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
                  className={`px-3.5 py-2 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-[var(--accent)] text-white shadow-md'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-elevated)]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Balanced 3-Column Image-Top Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {filteredBlogs.map((blog) => {
              const postComments = commentsBySlug[blog.slug] || [];

              return (
                <article
                  key={blog.slug}
                  id={blog.slug}
                  className="scroll-mt-24 group relative rounded-3xl bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--accent)]/60 shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    {/* Featured Card Image (top banner matching SVSS blog card rhythm) */}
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
                        className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-transparent"
                      />

                      <div className="absolute top-3 inset-x-3 flex items-center justify-between gap-2 z-10">
                        <span className="px-2.5 py-1 rounded-full bg-slate-950/80 backdrop-blur-md border border-white/15 text-[10px] font-mono font-bold uppercase tracking-wider text-sky-300">
                          {blog.category}
                        </span>
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-950/80 backdrop-blur-md border border-white/15 text-[10px] font-mono text-white">
                          <Clock className="w-3 h-3 text-sky-300" />
                          <span>{blog.readTime}</span>
                        </span>
                      </div>
                    </button>

                    {/* Summary & Excerpt Content Underneath Image */}
                    <div className="p-5 sm:p-6 space-y-3">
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

                      {/* Part / Excerpt of the blog underneath image */}
                      <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed line-clamp-3">
                        {blog.summary}
                      </p>
                    </div>
                  </div>

                  {/* Card Footer: Read More + Comment Icon Button */}
                  <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-3 border-t border-[var(--border)] flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setActiveArticle(blog)}
                      className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[var(--accent)] hover:underline cursor-pointer"
                    >
                      <span>Read More</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                    </button>

                    <button
                      type="button"
                      onClick={() => openCommentModal(blog)}
                      aria-label={`Comment on ${blog.title}`}
                      title="Leave a comment"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[var(--surface-elevated)] hover:bg-[var(--accent)] text-[var(--text-primary)] hover:text-white border border-[var(--border)] hover:border-[var(--accent)] text-xs font-mono font-semibold transition-all cursor-pointer"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>{postComments.length > 0 ? postComments.length : 'Comment'}</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Distraction-Free Full Article Reader Modal */}
      {activeArticle && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reader-title"
          onClick={() => setActiveArticle(null)}
        >
          <div
            className="relative w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-3xl bg-[var(--surface)] text-[var(--text-primary)] border border-[var(--border)] shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Cover Banner inside Reader */}
            <div className="relative h-48 sm:h-56 w-full bg-slate-950 border-b border-[var(--border)]">
              <Image
                src={getAssetUrl(activeArticle.image)}
                alt={activeArticle.title}
                fill
                sizes="768px"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/30 to-transparent" />
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                aria-label="Close article reader"
                className="absolute top-4 right-4 p-2.5 rounded-xl bg-slate-950/80 hover:bg-[var(--accent)] text-white border border-white/20 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 sm:p-9 space-y-6">
              <div className="space-y-2 border-b border-[var(--border)] pb-5">
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                  <span className="px-3 py-1 rounded-full bg-[var(--accent)]/10 text-[var(--accent)] font-bold border border-[var(--accent)]/30">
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
                    {activeArticle.author || 'Tech22Blocks Engineering Desk'}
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
                  <button
                    type="button"
                    onClick={() => {
                      const target = activeArticle;
                      setActiveArticle(null);
                      openCommentModal(target);
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[var(--surface-elevated)] hover:border-[var(--accent)] border border-[var(--border)] text-xs font-mono font-bold cursor-pointer"
                  >
                    <MessageSquare className="w-3.5 h-3.5 text-[var(--accent)]" />
                    <span>Write Comment</span>
                  </button>

                  <Link
                    href="/contact/"
                    className="btn-offset inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-mono font-bold uppercase tracking-wider bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white"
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

      {/* 4. Blog Comment Dialog (Name, Email ID & Comment) */}
      {commentBlog && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="comment-modal-title"
          onClick={() => setCommentBlog(null)}
        >
          <div
            className="relative w-full max-w-lg max-h-[88vh] overflow-y-auto rounded-3xl bg-[var(--surface)] text-[var(--text-primary)] border border-[var(--border)] shadow-2xl p-6 sm:p-7 space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 border-b border-[var(--border)] pb-4">
              <div>
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[var(--accent)]">
                  Reader Discussion
                </span>
                <h2
                  id="comment-modal-title"
                  className="text-lg sm:text-xl font-extrabold font-display leading-snug mt-0.5"
                >
                  {commentBlog.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setCommentBlog(null)}
                aria-label="Close comment dialog"
                className="p-2 rounded-xl bg-[var(--surface-elevated)] hover:bg-[var(--accent)] text-[var(--text-primary)] hover:text-white border border-[var(--border)] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCommentSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="blog-comment-name"
                  className="block text-xs font-mono font-bold uppercase tracking-wider text-[var(--text-primary)] mb-1.5"
                >
                  Name *
                </label>
                <input
                  id="blog-comment-name"
                  type="text"
                  required
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--canvas)] border border-[var(--border)] focus:border-[var(--accent)] text-sm text-[var(--text-primary)] outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="blog-comment-email"
                  className="block text-xs font-mono font-bold uppercase tracking-wider text-[var(--text-primary)] mb-1.5"
                >
                  Email ID *
                </label>
                <input
                  id="blog-comment-email"
                  type="email"
                  required
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--canvas)] border border-[var(--border)] focus:border-[var(--accent)] text-sm text-[var(--text-primary)] outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="blog-comment-body"
                  className="block text-xs font-mono font-bold uppercase tracking-wider text-[var(--text-primary)] mb-1.5"
                >
                  Comment *
                </label>
                <textarea
                  id="blog-comment-body"
                  rows={3}
                  required
                  value={commentInput}
                  onChange={(e) => setCommentInput(e.target.value)}
                  placeholder="Share your thoughts on this article..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--canvas)] border border-[var(--border)] focus:border-[var(--accent)] text-sm text-[var(--text-primary)] outline-none resize-none"
                />
              </div>

              {formError && (
                <p className="text-xs font-mono text-rose-500">{formError}</p>
              )}
              {formNotice && (
                <p className="text-xs font-mono text-emerald-500">{formNotice}</p>
              )}

              <button
                type="submit"
                className="btn-offset w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-xs font-mono font-bold uppercase tracking-wider text-white bg-[var(--accent)] hover:bg-[var(--accent-hover)] transition-all cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Post Comment</span>
              </button>
            </form>

            {/* Posted Comments List */}
            {(commentsBySlug[commentBlog.slug] || []).length > 0 && (
              <div className="pt-4 border-t border-[var(--border)] space-y-3">
                <div className="text-xs font-mono font-bold uppercase tracking-wider text-[var(--text-muted)]">
                  Comments ({commentsBySlug[commentBlog.slug].length})
                </div>
                <div className="space-y-2.5">
                  {commentsBySlug[commentBlog.slug].map((item) => (
                    <div
                      key={item.id}
                      className="p-3.5 rounded-2xl bg-[var(--canvas)] border border-[var(--border)] space-y-1"
                    >
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-bold text-[var(--text-primary)]">
                          {item.name}
                        </span>
                        <span className="text-[10px] font-mono text-[var(--text-muted)]">
                          {item.createdAt}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                        {item.comment}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
