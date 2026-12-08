import Link from 'next/link';
import { FiArrowRight, FiHeart } from 'react-icons/fi';
import { PageBanner } from '@/components/common/PageBanner';
import { StudentSupportPageData } from '@/types/templates.types';

interface StudentSupportPageContentProps {
  data?: StudentSupportPageData;
}

export function StudentSupportPageContent({ data }: StudentSupportPageContentProps) {
  if (!data) return null;

  return (
    <main className="min-h-screen w-full bg-[var(--color-bg-main)] overflow-x-clip">
      <PageBanner data={data.banner} />

      <section className="w-full py-10 lg:py-14">
        <div className="max-w-[1280px] mx-auto px-4 lg:px-8 space-y-10">
          <div className="max-w-2xl">
            <h2 className="font-[family-name:var(--font-display-site)] text-2xl sm:text-3xl font-bold text-[var(--color-heading)]">
              {data.introTitle}
            </h2>
            <p className="text-sm sm:text-base text-[var(--color-text)] mt-3 leading-relaxed">
              {data.introText}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {data.services.map((srv) => (
              <article
                key={srv.id}
                className="rounded-2xl bg-[var(--color-card)] border border-[var(--color-border)] p-6 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block rounded-full bg-[var(--color-primary-soft)] text-[var(--color-primary)] px-3 py-1 text-xs font-semibold mb-3">
                    {srv.badge}
                  </span>
                  <h3 className="font-[family-name:var(--font-display-site)] text-lg font-bold text-[var(--color-heading)] mb-2">
                    {srv.title}
                  </h3>
                  <p className="text-sm text-[var(--color-text)] leading-relaxed">
                    {srv.description}
                  </p>
                </div>
                <p className="mt-4 pt-3 border-t border-[var(--color-border)] text-xs font-semibold text-[var(--color-accent)]">
                  {srv.meta}
                </p>
              </article>
            ))}
          </div>

          <div className="rounded-2xl bg-[var(--color-bg-soft)] border border-[var(--color-border)] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start gap-3">
              <FiHeart className="w-5 h-5 text-[var(--color-accent)] shrink-0 mt-1" />
              <p className="text-sm sm:text-base text-[var(--color-heading)] font-medium">
                {data.emergencyNote}
              </p>
            </div>
            <Link
              href={data.ctaHref}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] px-6 py-3 text-sm font-semibold text-white shrink-0 transition-colors"
            >
              <span>{data.ctaLabel}</span>
              <FiArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

