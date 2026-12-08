import { FiCalendar, FiCheck } from 'react-icons/fi';
import { PageBanner } from '@/components/common/PageBanner';
import { ExaminationsPageData } from '@/types/templates.types';

interface ExaminationsPageContentProps {
  data?: ExaminationsPageData;
}

export function ExaminationsPageContent({ data }: ExaminationsPageContentProps) {
  if (!data) return null;

  return (
    <main className="min-h-screen w-full bg-[var(--color-bg-main)] overflow-x-clip">
      <PageBanner data={data.banner} />

      <section className="w-full py-10 lg:py-14">
        <div className="max-w-[1280px] mx-auto px-4 lg:px-8 space-y-10">
          <div className="max-w-2xl">
            <h2 className="font-[family-name:var(--font-display-site)] text-2xl sm:text-3xl font-bold text-[var(--color-heading)]">
              {data.scheduleTitle}
            </h2>
            <p className="text-sm sm:text-base text-[var(--color-text)] mt-2">
              {data.scheduleSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {data.terms.map((term) => (
              <article
                key={term.id}
                className="rounded-2xl bg-[var(--color-card)] border border-[var(--color-border)] p-6 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block rounded-full bg-[var(--color-primary-soft)] text-[var(--color-primary)] px-3 py-1 text-xs font-semibold mb-3">
                    {term.badge}
                  </span>
                  <h3 className="font-[family-name:var(--font-display-site)] text-lg font-bold text-[var(--color-heading)] mb-2">
                    {term.title}
                  </h3>
                  <p className="text-sm text-[var(--color-text)] leading-relaxed">
                    {term.description}
                  </p>
                </div>
                <p className="mt-4 pt-3 border-t border-[var(--color-border)] inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--color-accent)]">
                  <FiCalendar className="w-3.5 h-3.5" />
                  <span>{term.meta}</span>
                </p>
              </article>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {data.policies.map((pol) => (
              <div
                key={pol.id}
                className="rounded-2xl bg-[var(--color-bg-soft)] border border-[var(--color-border)] p-6 sm:p-8 space-y-4"
              >
                <h3 className="font-[family-name:var(--font-display-site)] text-xl font-bold text-[var(--color-heading)]">
                  {pol.heading}
                </h3>
                <p className="text-sm text-[var(--color-text)] leading-relaxed">{pol.body}</p>
                <ul className="space-y-2">
                  {pol.bullets.map((b, idx) => (
                    <li key={`${pol.id}-b-${idx}`} className="flex items-start gap-2 text-sm text-[var(--color-text)]">
                      <FiCheck className="w-4 h-4 text-[var(--color-primary)] shrink-0 mt-1" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

