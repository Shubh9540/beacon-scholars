import { FaQuoteLeft } from 'react-icons/fa';
import { PageBanner } from '@/components/common/PageBanner';
import { AlumniPageData } from '@/types/templates.types';

interface AlumniPageContentProps {
  data?: AlumniPageData;
}

export function AlumniPageContent({ data }: AlumniPageContentProps) {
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
            {data.stories.map((item) => (
              <article
                key={item.id}
                className="rounded-2xl bg-[var(--color-card)] border border-[var(--color-border)] p-6 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <FaQuoteLeft className="w-5 h-5 text-[var(--color-accent)] mb-3" />
                  <p className="text-sm text-[var(--color-text)] leading-relaxed">{item.story}</p>
                </div>
                <div className="mt-5 pt-4 border-t border-[var(--color-border)]">
                  <p className="font-[family-name:var(--font-display-site)] text-base font-bold text-[var(--color-heading)]">
                    {item.name}
                  </p>
                  <p className="text-xs font-semibold text-[var(--color-primary)] mt-0.5">
                    {item.cohort}
                  </p>
                  <p className="text-xs text-[var(--color-text-muted)] mt-0.5">{item.role}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="space-y-6">
            <h2 className="font-[family-name:var(--font-display-site)] text-2xl font-bold text-[var(--color-heading)]">
              {data.chaptersTitle}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {data.chapters.map((ch) => (
                <div
                  key={ch.id}
                  className="rounded-2xl bg-[var(--color-bg-soft)] border border-[var(--color-border)] p-6 space-y-2"
                >
                  <span className="inline-block text-xs font-bold uppercase tracking-wider text-[var(--color-accent)]">
                    {ch.badge}
                  </span>
                  <h3 className="font-[family-name:var(--font-display-site)] text-lg font-bold text-[var(--color-heading)]">
                    {ch.title}
                  </h3>
                  <p className="text-sm text-[var(--color-text)] leading-relaxed">
                    {ch.description}
                  </p>
                  <p className="text-xs font-semibold text-[var(--color-primary)] pt-2">{ch.meta}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

