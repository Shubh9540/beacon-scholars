import { FiShield, FiCheckCircle } from 'react-icons/fi';
import { AffiliationsPageData } from '@/types/templates.types';
import { PageBanner } from '@/components/common/PageBanner';

interface AffiliationsPageContentProps {
  data?: AffiliationsPageData;
}

export function AffiliationsPageContent({ data }: AffiliationsPageContentProps) {
  if (!data) return null;

  return (
    <>
      <PageBanner data={data.banner} />

      <section className="w-full py-8 lg:py-14 bg-[var(--color-bg-main)] overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
          <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-soft)] p-6 sm:p-8 lg:p-10 shadow-sm">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-[var(--color-primary)] text-white flex items-center justify-center shrink-0">
                <FiShield className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-[var(--color-heading)]">
                  {data.verificationTitle}
                </h2>
                <p className="mt-2 text-sm sm:text-base text-[var(--color-text)] max-w-3xl">
                  {data.verificationSubtitle}
                </p>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
              {data.verificationPoints.map((pt, idx) => (
                <div
                  key={`vp-${idx}`}
                  className="rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] p-4 flex items-start gap-3"
                >
                  <FiCheckCircle className="w-5 h-5 text-[var(--color-accent)] shrink-0 mt-0.5" />
                  <span className="text-sm text-[var(--color-text)] leading-relaxed">{pt}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

