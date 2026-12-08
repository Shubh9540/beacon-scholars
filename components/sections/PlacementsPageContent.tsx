import Link from 'next/link';
import { FiArrowRight, FiBriefcase } from 'react-icons/fi';
import { PageBanner } from '@/components/common/PageBanner';
import { PlacementsPageData } from '@/types/templates.types';

interface PlacementsPageContentProps {
  data?: PlacementsPageData;
}

export function PlacementsPageContent({ data }: PlacementsPageContentProps) {
  if (!data) return null;

  return (
    <main className="min-h-screen w-full bg-[var(--color-bg-main)] overflow-x-clip">
      <PageBanner data={data.banner} />

      <section className="w-full py-10 lg:py-14">
        <div className="max-w-[1280px] mx-auto px-4 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {data.stats.map((stat) => (
              <div
                key={stat.id}
                className="rounded-2xl bg-[var(--color-card)] border border-[var(--color-border)] p-6 text-center shadow-sm"
              >
                <p className="font-[family-name:var(--font-display-site)] text-3xl sm:text-4xl font-bold text-[var(--color-primary)]">
                  {stat.value}
                </p>
                <p className="text-sm text-[var(--color-text)] mt-2">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {data.programs.map((prog) => (
              <article
                key={prog.id}
                className="rounded-2xl bg-[var(--color-card)] border border-[var(--color-border)] p-6 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block rounded-full bg-[var(--color-primary-soft)] text-[var(--color-primary)] px-3 py-1 text-xs font-semibold mb-3">
                    {prog.badge}
                  </span>
                  <h2 className="font-[family-name:var(--font-display-site)] text-lg font-bold text-[var(--color-heading)] mb-2">
                    {prog.title}
                  </h2>
                  <p className="text-sm text-[var(--color-text)] leading-relaxed">
                    {prog.description}
                  </p>
                </div>
                <p className="mt-4 pt-3 border-t border-[var(--color-border)] text-xs font-semibold text-[var(--color-accent)]">
                  {prog.meta}
                </p>
              </article>
            ))}
          </div>

          <div className="rounded-2xl bg-[var(--color-bg-soft)] border border-[var(--color-border)] p-6 sm:p-8">
            <h2 className="font-[family-name:var(--font-display-site)] text-2xl font-bold text-[var(--color-heading)]">
              {data.recruiterTitle}
            </h2>
            <p className="text-sm text-[var(--color-text)] mt-2 mb-6">{data.recruiterSubtitle}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {data.recruiters.map((name, idx) => (
                <div
                  key={`rec-${idx}`}
                  className="rounded-xl bg-[var(--color-card)] border border-[var(--color-border)] px-4 py-3 flex items-center gap-2.5 text-sm font-medium text-[var(--color-heading)]"
                >
                  <FiBriefcase className="w-4 h-4 text-[var(--color-primary)] shrink-0" />
                  <span>{name}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-[var(--color-primary-deep)] text-white p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h2 className="font-[family-name:var(--font-display-site)] text-xl sm:text-2xl font-bold">
                {data.ctaTitle}
              </h2>
              <p className="text-sm text-white/80 mt-1">{data.ctaSubtitle}</p>
            </div>
            <Link
              href={data.ctaHref}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[var(--color-accent)] hover:opacity-90 px-6 py-3 text-sm font-semibold text-white shrink-0 transition-opacity"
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

