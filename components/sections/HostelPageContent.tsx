import Image from 'next/image';
import { FiCheckCircle } from 'react-icons/fi';
import { PageBanner } from '@/components/common/PageBanner';
import { HostelPageData } from '@/types/templates.types';

interface HostelPageContentProps {
  data?: HostelPageData;
}

export function HostelPageContent({ data }: HostelPageContentProps) {
  if (!data) return null;

  return (
    <main className="min-h-screen w-full bg-[var(--color-bg-main)] overflow-x-clip">
      <PageBanner data={data.banner} />

      <section className="w-full py-10 lg:py-14">
        <div className="max-w-[1280px] mx-auto px-4 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-5">
              <h2 className="font-[family-name:var(--font-display-site)] text-2xl sm:text-3xl font-bold text-[var(--color-heading)]">
                {data.introTitle}
              </h2>
              <p className="text-sm sm:text-base text-[var(--color-text)] leading-relaxed">
                {data.introText}
              </p>
              <div className="rounded-xl bg-[var(--color-bg-soft)] border border-[var(--color-border)] p-5 space-y-3">
                <h3 className="text-sm font-bold text-[var(--color-heading)]">{data.rulesTitle}</h3>
                <ul className="space-y-2">
                  {data.rules.map((rule, idx) => (
                    <li key={`hr-${idx}`} className="flex items-start gap-2.5 text-sm text-[var(--color-text)]">
                      <FiCheckCircle className="w-4 h-4 text-[var(--color-primary)] shrink-0 mt-1" />
                      <span>{rule}</span>
                    </li>
                  ))}
                </ul>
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
            {data.amenities.map((am) => (
              <article
                key={am.id}
                className="rounded-2xl bg-[var(--color-card)] border border-[var(--color-border)] p-6 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block rounded-full bg-[var(--color-primary-soft)] text-[var(--color-primary)] px-3 py-1 text-xs font-semibold mb-3">
                    {am.badge}
                  </span>
                  <h3 className="font-[family-name:var(--font-display-site)] text-lg font-bold text-[var(--color-heading)] mb-2">
                    {am.title}
                  </h3>
                  <p className="text-sm text-[var(--color-text)] leading-relaxed">
                    {am.description}
                  </p>
                </div>
                <p className="mt-4 pt-3 border-t border-[var(--color-border)] text-xs font-semibold text-[var(--color-accent)]">
                  {am.meta}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

