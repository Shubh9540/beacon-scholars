import Image from 'next/image';
import Link from 'next/link';
import { FiArrowLeft, FiArrowRight, FiCalendar, FiCheckCircle, FiClock, FiUser } from 'react-icons/fi';
import { PageBanner } from '@/components/common/PageBanner';
import { BlogPageData, BlogPost } from '@/types/templates.types';

interface BlogDetailContentProps {
  post?: BlogPost;
  pageData?: BlogPageData;
}

export function BlogDetailContent({ post, pageData }: BlogDetailContentProps) {
  if (!pageData) return null;

  if (!post) {
    return (
      <main className="min-h-screen w-full bg-[var(--color-bg-main)] overflow-x-clip">
        <PageBanner data={pageData.banner} />
        <section className="w-full py-12">
          <div className="max-w-[1280px] mx-auto px-4 lg:px-8 text-center space-y-4">
            <h2 className="font-[family-name:var(--font-display-site)] text-2xl sm:text-3xl font-bold text-[var(--color-heading)]">
              {pageData.notFoundTitle}
            </h2>
            <p className="text-sm sm:text-base text-[var(--color-text-muted)]">
              {pageData.notFoundSubtitle}
            </p>
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 rounded-lg bg-[var(--color-primary)] px-6 py-3 text-sm font-semibold text-white"
            >
              <FiArrowLeft className="w-4 h-4" />
              <span>{pageData.backToBlogLabel}</span>
            </Link>
          </div>
        </section>
      </main>
    );
  }

  const relatedPosts = pageData.posts.filter((item) => item.id !== post.id);
  const splitIdx = Math.ceil(post.content.length / 2);
  const firstHalf = post.content.slice(0, splitIdx);
  const secondHalf = post.content.slice(splitIdx);

  return (
    <main className="min-h-screen w-full bg-[var(--color-bg-main)] overflow-x-clip">
      <PageBanner
        data={{
          eyebrow: post.category,
          title: post.title,
          titleAccent: '',
          subtitle: post.excerpt,
          paths: [
            ...pageData.banner.paths,
            { id: `bl-${post.id}`, label: post.category },
          ],
        }}
      />

      <article className="w-full py-10 lg:py-14">
        <div className="max-w-[1280px] mx-auto px-4 lg:px-8 space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[var(--color-border)]">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-primary)] hover:underline"
            >
              <FiArrowLeft className="w-4 h-4" />
              <span>{pageData.backToBlogLabel}</span>
            </Link>

            <div className="flex flex-wrap items-center gap-5 text-xs sm:text-sm text-[var(--color-text-muted)]">
              <span className="inline-flex items-center gap-1.5 font-medium text-[var(--color-heading)]">
                <FiUser className="w-4 h-4 text-[var(--color-primary)]" />
                {pageData.byLabel} {post.author}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <FiCalendar className="w-4 h-4 text-[var(--color-primary)]" />
                {post.date}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <FiClock className="w-4 h-4 text-[var(--color-primary)]" />
                {post.readTime}
              </span>
            </div>
          </div>

          <div className="relative w-full h-64 sm:h-80 lg:h-[420px] rounded-2xl overflow-hidden border border-[var(--color-border)] shadow-md">
            <Image
              src={post.image}
              alt={post.alt}
              fill
              priority
              unoptimized
              className="object-cover object-center"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 rounded-2xl bg-[var(--color-card)] border border-[var(--color-border)] p-6 sm:p-8 lg:p-10 shadow-sm space-y-5 text-base sm:text-[17px] text-[var(--color-text)] leading-relaxed">
              {firstHalf.map((para, idx) => (
                <p key={`${post.id}-p1-${idx}`}>{para}</p>
              ))}

              {post.pullQuote && (
                <blockquote className="my-6 rounded-r-xl border-l-4 border-[var(--color-accent)] bg-[var(--color-bg-soft)] p-5 sm:p-6 font-[family-name:var(--font-display-site)] text-lg sm:text-xl italic text-[var(--color-heading)] leading-snug">
                  “{post.pullQuote}”
                </blockquote>
              )}

              {secondHalf.map((para, idx) => (
                <p key={`${post.id}-p2-${idx}`}>{para}</p>
              ))}
            </div>

            <aside className="lg:col-span-4 lg:sticky lg:top-32 space-y-6">
              {post.keyTakeaways && post.keyTakeaways.length > 0 && (
                <div className="rounded-2xl bg-[var(--color-bg-soft)] border border-[var(--color-border)] p-6 space-y-4">
                  {pageData.takeawaysTitle && (
                    <h2 className="font-[family-name:var(--font-display-site)] text-lg font-bold text-[var(--color-heading)]">
                      {pageData.takeawaysTitle}
                    </h2>
                  )}
                  <ul className="space-y-3">
                    {post.keyTakeaways.map((point, idx) => (
                      <li
                        key={`${post.id}-kt-${idx}`}
                        className="flex items-start gap-2.5 text-sm text-[var(--color-text)] leading-relaxed"
                      >
                        <FiCheckCircle className="w-4 h-4 text-[var(--color-primary)] shrink-0 mt-1" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {pageData.ctaTitle && pageData.ctaHref && pageData.ctaLabel && (
                <div className="rounded-2xl bg-[var(--color-primary-deep)] text-white p-6 space-y-4 shadow-md">
                  <h2 className="font-[family-name:var(--font-display-site)] text-xl font-bold leading-snug">
                    {pageData.ctaTitle}
                  </h2>
                  {pageData.ctaSubtitle && (
                    <p className="text-sm text-white/80 leading-relaxed">
                      {pageData.ctaSubtitle}
                    </p>
                  )}
                  <Link
                    href={pageData.ctaHref}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[var(--color-accent)] hover:opacity-90 px-5 py-3 text-sm font-semibold text-white transition-opacity"
                  >
                    <span>{pageData.ctaLabel}</span>
                    <FiArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              )}
            </aside>
          </div>

          {relatedPosts.length > 0 && (
            <div className="pt-8 border-t border-[var(--color-border)] space-y-6">
              {pageData.relatedTitle && (
                <h2 className="font-[family-name:var(--font-display-site)] text-2xl font-bold text-[var(--color-heading)]">
                  {pageData.relatedTitle}
                </h2>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {relatedPosts.map((rel) => (
                  <Link
                    key={rel.id}
                    href={`/blog/${rel.id}`}
                    className="group rounded-2xl bg-[var(--color-card)] border border-[var(--color-border)] hover:border-[var(--color-primary)] p-5 flex flex-col sm:flex-row gap-5 items-center shadow-sm transition-all"
                  >
                    <div className="relative w-full sm:w-44 aspect-[16/10] rounded-xl overflow-hidden shrink-0">
                      <Image
                        src={rel.image}
                        alt={rel.alt}
                        fill
                        unoptimized
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex-1 space-y-1.5">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--color-accent)]">
                        {rel.category}
                      </span>
                      <h3 className="font-[family-name:var(--font-display-site)] text-lg font-bold text-[var(--color-heading)] group-hover:text-[var(--color-primary)] transition-colors leading-snug">
                        {rel.title}
                      </h3>
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--color-primary)] pt-1">
                        <span>{pageData.readMoreLabel}</span>
                        <FiArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </article>
    </main>
  );
}
