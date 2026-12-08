import { FiCheck } from 'react-icons/fi';
import { PageBanner } from '@/components/common/PageBanner';
import { ResearchPageData } from '@/types/templates.types';

interface ResearchPageContentProps {
  data?: ResearchPageData;
}

export function ResearchPageContent({ data }: ResearchPageContentProps) {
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
            {data.workshops.map((ws) => (
              <article
                key={ws.id}
                className="rounded-2xl bg-[var(--color-card)] border border-[var(--color-border)] p-6 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block rounded-full bg-[var(--color-primary-soft)] text-[var(--color-primary)] px-3 py-1 text-xs font-semibold mb-3">
                    {ws.badge}
                  </span>
                  <h3 className="font-[family-name:var(--font-display-site)] text-lg font-bold text-[var(--color-heading)] mb-2">
                    {ws.title}
                  </h3>
                  <p className="text-sm text-[var(--color-text)] leading-relaxed">
                    {ws.description}
                  </p>
                </div>
                <p className="mt-4 pt-3 border-t border-[var(--color-border)] text-xs font-semibold text-[var(--color-accent)]">
                  {ws.meta}
                </p>
              </article>
            ))}
          </div>

          <div className="space-y-4">
            <h2 className="font-[family-name:var(--font-display-site)] text-2xl font-bold text-[var(--color-heading)]">
              {data.grantsTitle}
            </h2>
            {data.grants.map((gr) => (
              <div
                key={gr.id}
                className="rounded-2xl bg-[var(--color-bg-soft)] border border-[var(--color-border)] p-6 sm:p-8 space-y-3"
              >
                <h3 className="font-[family-name:var(--font-display-site)] text-xl font-bold text-[var(--color-heading)]">
                  {gr.heading}
                </h3>
                <p className="text-sm text-[var(--color-text)] leading-relaxed">{gr.body}</p>
                <ul className="space-y-2 pt-1">
                  {gr.bullets.map((b, idx) => (
                    <li key={`${gr.id}-b-${idx}`} className="flex items-start gap-2 text-sm text-[var(--color-text)]">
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

