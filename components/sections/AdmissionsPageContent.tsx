import { FiAward } from 'react-icons/fi';
import { AdmissionsPageData } from '@/types/templates.types';
import { PageBanner } from '@/components/common/PageBanner';

interface AdmissionsPageContentProps {
  data?: AdmissionsPageData;
}

export function AdmissionsPageContent({ data }: AdmissionsPageContentProps) {
  if (!data) return null;

  return (
    <>
      <PageBanner data={data.banner} />

      <section className="w-full py-8 lg:py-14 bg-[var(--color-bg-main)] overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
          <div className="text-center mb-8 lg:mb-10">
            <div className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-[var(--color-primary)]">
              <span className="w-8 h-[2px] bg-[var(--color-accent)]" />
              <span>{data.stepsEyebrow}</span>
              <span className="w-8 h-[2px] bg-[var(--color-accent)]" />
            </div>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-[var(--color-heading)]">
              {data.stepsTitle}{' '}
              <span className="text-[var(--color-primary)]">{data.stepsTitleAccent}</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
            {data.steps.map((step) => (
              <article
                key={step.id}
                className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-soft)] p-6 shadow-sm"
              >
                <div className="text-3xl font-bold text-[var(--color-accent)] mb-3">
                  {step.stepNumber}
                </div>
                <h3 className="text-lg font-bold text-[var(--color-heading)] leading-snug">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm text-[var(--color-text)] leading-relaxed">
                  {step.description}
                </p>
              </article>
            ))}
          </div>

          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-[var(--color-primary)]">
              <span className="w-8 h-[2px] bg-[var(--color-accent)]" />
              <span>{data.scholarshipsEyebrow}</span>
              <span className="w-8 h-[2px] bg-[var(--color-accent)]" />
            </div>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-[var(--color-heading)]">
              {data.scholarshipsTitle}{' '}
              <span className="text-[var(--color-primary)]">{data.scholarshipsTitleAccent}</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {data.scholarships.map((sch) => (
              <article
                key={sch.id}
                className="rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] p-6 shadow-sm text-center"
              >
                <div className="w-12 h-12 rounded-full bg-[var(--color-primary-soft)] text-[var(--color-primary)] flex items-center justify-center mx-auto mb-3">
                  <FiAward className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-[var(--color-heading)]">{sch.title}</h3>
                <p className="mt-2 text-xs font-medium text-[var(--color-text-muted)]">
                  {sch.criteria}
                </p>
                <div className="mt-4 inline-block rounded-lg bg-[var(--color-primary-dark)] px-4 py-1.5 text-sm font-bold text-[var(--color-accent)]">
                  {sch.benefit}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

