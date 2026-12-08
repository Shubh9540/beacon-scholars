import Link from 'next/link';
import { FiArrowRight, FiAward, FiCheckCircle } from 'react-icons/fi';
import { PageBanner } from '@/components/common/PageBanner';
import { ScholarshipsPageData } from '@/types/templates.types';

interface ScholarshipsPageContentProps {
  data?: ScholarshipsPageData;
}

export function ScholarshipsPageContent({ data }: ScholarshipsPageContentProps) {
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
            {data.tiers.map((tier) => (
              <article
                key={tier.id}
                className="rounded-2xl bg-[var(--color-card)] border border-[var(--color-border)] p-6 shadow-sm flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-[var(--color-primary-soft)] text-[var(--color-primary)] flex items-center justify-center">
                    <FiAward className="w-5 h-5" />
                  </div>
                  <h3 className="font-[family-name:var(--font-display-site)] text-lg font-bold text-[var(--color-heading)]">
                    {tier.name}
                  </h3>
                  <p className="text-base font-bold text-[var(--color-accent)]">{tier.award}</p>
                  <p className="text-sm text-[var(--color-text)] leading-relaxed">
                    {tier.eligibility}
                  </p>
                </div>
                <p className="mt-5 pt-3 border-t border-[var(--color-border)] text-xs font-semibold text-[var(--color-primary)]">
                  {tier.deadline}
                </p>
              </article>
            ))}
          </div>

          <div className="rounded-2xl bg-[var(--color-bg-soft)] border border-[var(--color-border)] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-4 max-w-2xl">
              <h2 className="font-[family-name:var(--font-display-site)] text-xl sm:text-2xl font-bold text-[var(--color-heading)]">
                {data.processTitle}
              </h2>
              <ul className="space-y-2.5">
                {data.processSteps.map((step, idx) => (
                  <li key={`sp-${idx}`} className="flex items-start gap-2.5 text-sm text-[var(--color-text)]">
                    <FiCheckCircle className="w-4 h-4 text-[var(--color-primary)] shrink-0 mt-1" />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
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

