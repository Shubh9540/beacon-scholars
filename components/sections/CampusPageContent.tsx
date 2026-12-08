import { CampusPageData } from '@/types/templates.types';
import { PageBanner } from '@/components/common/PageBanner';

interface CampusPageContentProps {
  data?: CampusPageData;
}

export function CampusPageContent({ data }: CampusPageContentProps) {
  if (!data) return null;

  return (
    <>
      <PageBanner data={data.banner} />

      <section className="w-full py-8 lg:py-14 bg-[var(--color-bg-main)] overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
          <div className="text-center mb-8 lg:mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-[var(--color-heading)]">
              {data.facilitiesTitle}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[var(--color-text-muted)] max-w-2xl mx-auto">
              {data.facilitiesSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {data.facilities.map((item) => (
              <article
                key={item.id}
                className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-soft)] p-5 shadow-sm hover:border-[var(--color-primary)]/50 transition-colors"
              >
                <div className="w-10 h-1 bg-[var(--color-primary)] rounded-full mb-3" />
                <h3 className="text-lg font-bold text-[var(--color-heading)]">{item.title}</h3>
                <p className="mt-2 text-sm text-[var(--color-text)] leading-relaxed">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

