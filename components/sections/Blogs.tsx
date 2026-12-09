import Image from 'next/image';
import Link from 'next/link';
import { FiArrowRight, FiCalendar, FiClock } from 'react-icons/fi';
import { FaBookOpen } from 'react-icons/fa';
import { BlogPageData } from '@/types/templates.types';

interface BlogsProps {
  data?: BlogPageData;
}

export function Blogs({ data }: BlogsProps) {
  if (!data) return null;

  return (
    <section
      id="blogs"
      className="w-full py-10 lg:py-14 bg-[var(--color-bg-soft)] border-t border-[var(--color-border)] overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 lg:mb-10 pb-6 border-b border-[var(--color-border)]">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[var(--color-primary)] mb-2">
              <FaBookOpen className="w-3.5 h-3.5 text-[var(--color-accent)] shrink-0" />
              <span>{data.banner.eyebrow}</span>
            </span>
            <h2 className="font-[family-name:var(--font-display-site)] text-2xl sm:text-3xl lg:text-4xl font-bold text-[var(--color-heading)] leading-snug">
              {data.banner.title}{' '}
              <span className="text-[var(--color-accent)]">{data.banner.titleAccent}</span>
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[var(--color-text)]">
              {data.banner.subtitle}
            </p>
          </div>

          {data.viewAllLabel && (
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 rounded-lg border border-[var(--color-primary)] text-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-white px-5 py-2.5 text-sm font-semibold transition-colors shrink-0 w-fit"
            >
              <span>{data.viewAllLabel}</span>
              <FiArrowRight className="w-4 h-4" />
            </Link>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.posts.map((post) => (
            <Link
              key={post.id}
              href={`/blog/${post.id}`}
              className="group rounded-2xl bg-[var(--color-card)] border border-[var(--color-border)] hover:border-[var(--color-primary)] overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="relative w-full aspect-[16/10] overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.alt}
                    fill
                    unoptimized
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 space-y-2.5">
                  <span className="inline-block text-xs font-bold uppercase tracking-wider text-[var(--color-accent)]">
                    {post.category}
                  </span>
                  <h3 className="font-[family-name:var(--font-display-site)] text-lg sm:text-xl font-bold text-[var(--color-heading)] group-hover:text-[var(--color-primary)] transition-colors leading-snug">
                    {post.title}
                  </h3>
                  <p className="text-sm text-[var(--color-text)] leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-5 pt-3 border-t border-[var(--color-border)] flex items-center justify-between text-xs text-[var(--color-text-muted)]">
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-1">
                    <FiCalendar className="w-3.5 h-3.5" />
                    {post.date}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <FiClock className="w-3.5 h-3.5" />
                    {post.readTime}
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 font-semibold text-[var(--color-primary)]">
                  <span>{data.readMoreLabel}</span>
                  <FiArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

