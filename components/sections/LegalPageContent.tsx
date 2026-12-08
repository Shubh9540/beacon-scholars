import { FiCheck } from 'react-icons/fi';
import { PageBanner } from '@/components/common/PageBanner';
import { LegalPageData } from '@/types/templates.types';

interface LegalPageContentProps {
  data?: LegalPageData;
}

export function LegalPageContent({ data }: LegalPageContentProps) {
  if (!data) return null;

  return (
    <main className="min-h-screen w-full bg-[var(--color-bg-main)] overflow-x-clip">
      <PageBanner data={data.banner} />

      <section className="w-full py-10 lg:py-14">
        <div className="max-w-3xl mx-auto px-4 lg:px-8 space-y-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
            {data.lastUpdated}
          </p>

          {data.sections.map((sec) => (
            <div
              key={sec.id}
              className="rounded-2xl bg-[var(--color-card)] border border-[var(--color-border)] p-6 sm:p-8 shadow-sm space-y-4"
            >
              <h2 className="font-[family-name:var(--font-display-site)] text-xl font-bold text-[var(--color-heading)]">
                {sec.heading}
              </h2>
              <p className="text-sm sm:text-base text-[var(--color-text)] leading-relaxed">
                {sec.body}
              </p>
              <ul className="space-y-2 pt-1">
                {sec.bullets.map((b, idx) => (
                  <li key={`${sec.id}-b-${idx}`} className="flex items-start gap-2.5 text-sm text-[var(--color-text)]">
                    <FiCheck className="w-4 h-4 text-[var(--color-primary)] shrink-0 mt-1" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

