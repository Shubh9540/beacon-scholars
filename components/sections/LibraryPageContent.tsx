import Image from 'next/image';
import { FiClock } from 'react-icons/fi';
import { PageBanner } from '@/components/common/PageBanner';
import { LibraryPageData } from '@/types/templates.types';

interface LibraryPageContentProps {
  data?: LibraryPageData;
}

export function LibraryPageContent({ data }: LibraryPageContentProps) {
  if (!data) return null;

  return (
    <main className="min-h-screen w-full bg-[var(--color-bg-main)] overflow-x-clip">
      <PageBanner data={data.banner} />

      <section className="w-full py-10 lg:py-14">
        <div className="max-w-[1280px] mx-auto px-4 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-5">
              <h2 className="font-[family-name:var(--font-display-site)] text-2xl sm:text-3xl font-bold text-[var(--color-heading)]">
                {data.overviewTitle}
              </h2>
              <p className="text-sm sm:text-base text-[var(--color-text)] leading-relaxed">
                {data.overviewText}
              </p>
              <div className="rounded-xl bg-[var(--color-bg-soft)] border border-[var(--color-border)] p-5 space-y-3">
                <h3 className="text-sm font-bold text-[var(--color-heading)] flex items-center gap-2">
                  <FiClock className="w-4 h-4 text-[var(--color-primary)]" />
                  <span>{data.hoursTitle}</span>
                </h3>
                <div className="space-y-1.5">
                  {data.hours.map((h) => (
                    <div key={h.id} className="flex justify-between text-sm text-[var(--color-text)]">
                      <span className="font-medium">{h.day}</span>
                      <span className="text-[var(--color-primary)] font-semibold">{h.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative rounded-2xl overflow-hidden border border-[var(--color-border)] shadow-md">
                <Image
                  src={data.image}
                  alt={data.imageAlt}
                  width={960}
                  height={680}
                  unoptimized
                  className="w-full h-72 sm:h-96 object-cover"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {data.collections.map((col) => (
              <article
                key={col.id}
                className="rounded-2xl bg-[var(--color-card)] border border-[var(--color-border)] p-6 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block rounded-full bg-[var(--color-primary-soft)] text-[var(--color-primary)] px-3 py-1 text-xs font-semibold mb-3">
                    {col.badge}
                  </span>
                  <h3 className="font-[family-name:var(--font-display-site)] text-lg font-bold text-[var(--color-heading)] mb-2">
                    {col.title}
                  </h3>
                  <p className="text-sm text-[var(--color-text)] leading-relaxed">
                    {col.description}
                  </p>
                </div>
                <p className="mt-4 pt-3 border-t border-[var(--color-border)] text-xs font-semibold text-[var(--color-accent)]">
                  {col.meta}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

