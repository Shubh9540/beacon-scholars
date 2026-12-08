import { FiCheckCircle, FiCompass, FiTarget } from 'react-icons/fi';
import { AboutPageData } from '@/types/templates.types';
import { PageBanner } from '@/components/common/PageBanner';

interface AboutPageContentProps {
  data?: AboutPageData;
}

export function AboutPageContent({ data }: AboutPageContentProps) {
  if (!data) return null;

  return (
    <>
      <PageBanner data={data.banner} />

      <section className="w-full py-8 lg:py-14 bg-[var(--color-bg-main)] overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8 lg:mb-10">
            {data.missionVision.map((item, idx) => (
              <article
                key={item.id}
                className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-soft)] p-6 sm:p-8 shadow-sm"
              >
                <div className="w-12 h-12 rounded-xl bg-[var(--color-primary-soft)] text-[var(--color-primary)] flex items-center justify-center mb-4">
                  {idx === 0 ? <FiTarget className="w-6 h-6" /> : <FiCompass className="w-6 h-6" />}
                </div>
                <h2 className="text-2xl font-bold text-[var(--color-heading)]">{item.title}</h2>
                <p className="mt-3 text-sm sm:text-base text-[var(--color-text)] leading-relaxed">
                  {item.description}
                </p>
                <ul className="mt-5 space-y-2.5">
                  {item.points.map((pt, pIdx) => (
                    <li key={`${item.id}-${pIdx}`} className="flex items-start gap-2.5 text-sm text-[var(--color-text)]">
                      <FiCheckCircle className="w-4 h-4 text-[var(--color-primary)] shrink-0 mt-1" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="text-center mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-[var(--color-heading)]">
              {data.valuesTitle}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[var(--color-text-muted)] max-w-2xl mx-auto">
              {data.valuesSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {data.values.map((val) => (
              <article
                key={val.id}
                className="rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] p-5 shadow-sm hover:border-[var(--color-primary)]/50 transition-colors"
              >
                <div className="w-8 h-1 bg-[var(--color-accent)] rounded-full mb-3" />
                <h3 className="text-lg font-bold text-[var(--color-heading)]">{val.title}</h3>
                <p className="mt-2 text-sm text-[var(--color-text)] leading-relaxed">
                  {val.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

