import Image from 'next/image';
import Link from 'next/link';
import { FiArrowRight, FiCalendar, FiClock } from 'react-icons/fi';
import { PageBanner } from '@/components/common/PageBanner';
import { BlogPageData } from '@/types/templates.types';

interface BlogPageContentProps {
  data?: BlogPageData;
}

export function BlogPageContent({ data }: BlogPageContentProps) {
  if (!data) return null;

  return (
    <main className="min-h-screen w-full bg-[var(--color-bg-main)] overflow-x-clip">
      <PageBanner data={data.banner} />

      <section className="w-full py-10 lg:py-14">
        <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {data.posts.map((post) => (
              <Link
                key={post.id}
                href={`/blog/${post.id}`}
                className="group rounded-2xl bg-[var(--color-card)] border border-[var(--color-border)] hover:border-[var(--color-primary)] overflow-hidden shadow-sm hover:shadow-lg transition-all flex flex-col justify-between"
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
                  <div className="p-6 space-y-3">
                    <span className="inline-block text-xs font-bold uppercase tracking-wider text-[var(--color-accent)]">
                      {post.category}
                    </span>
                    <h2 className="font-[family-name:var(--font-display-site)] text-xl font-bold text-[var(--color-heading)] group-hover:text-[var(--color-primary)] transition-colors leading-snug">
                      {post.title}
                    </h2>
                    <p className="text-sm text-[var(--color-text)] leading-relaxed">
                      {post.excerpt}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-3 border-t border-[var(--color-border)] flex items-center justify-between text-xs text-[var(--color-text-muted)]">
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
                    <FiArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

