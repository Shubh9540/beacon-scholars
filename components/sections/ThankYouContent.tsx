import Link from 'next/link';
import { FiBookOpen, FiCheckCircle, FiHome } from 'react-icons/fi';
import { FaGraduationCap } from 'react-icons/fa';
import { PageBanner } from '@/components/common/PageBanner';
import { ThankYouPageData } from '@/types/templates.types';

interface ThankYouContentProps {
  data?: ThankYouPageData;
}

export function ThankYouContent({ data }: ThankYouContentProps) {
  if (!data) return null;

  return (
    <main className="min-h-screen w-full bg-[var(--color-bg-main)] overflow-x-clip">
      <PageBanner data={data.banner} />

      <section className="w-full py-10 lg:py-14">
        <div className="max-w-[1280px] mx-auto px-4 lg:px-8 space-y-8">
          <div className="rounded-2xl bg-[var(--color-card)] border border-[var(--color-border)] border-l-4 border-l-[var(--color-primary)] p-6 sm:p-8 lg:p-10 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[var(--color-primary)]">
                <FaGraduationCap className="w-4 h-4 text-[var(--color-accent)]" />
                <span>{data.eyebrow}</span>
              </div>

              <h2 className="font-[family-name:var(--font-display-site)] text-2xl sm:text-3xl font-bold text-[var(--color-heading)] leading-snug">
                <span>{data.title} </span>
                <span className="text-[var(--color-accent)]">{data.titleAccent}</span>
              </h2>

              <p className="text-sm sm:text-base text-[var(--color-text)] leading-relaxed">
                {data.message}
              </p>
            </div>

            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-[var(--color-primary-soft)] text-[var(--color-primary)] flex items-center justify-center shrink-0">
              <FiCheckCircle className="w-9 h-9" />
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-[family-name:var(--font-display-site)] text-xl font-bold text-[var(--color-heading)]">
              {data.nextStepsTitle}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {data.nextSteps.map((step) => (
                <div
                  key={step.id}
                  className="rounded-2xl bg-[var(--color-bg-soft)] border border-[var(--color-border)] p-6 space-y-2"
                >
                  <span className="font-[family-name:var(--font-display-site)] text-2xl font-bold text-[var(--color-accent)]">
                    {step.step}
                  </span>
                  <h4 className="font-[family-name:var(--font-display-site)] text-lg font-bold text-[var(--color-heading)]">
                    {step.title}
                  </h4>
                  <p className="text-sm text-[var(--color-text)] leading-relaxed">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <Link
              href={data.homeHref}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[var(--color-accent)] hover:opacity-90 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-opacity"
            >
              <FiHome className="w-4 h-4" />
              <span>{data.homeLabel}</span>
            </Link>
            <Link
              href={data.programsHref}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[var(--color-primary-deep)] hover:bg-[var(--color-primary)] px-6 py-3 text-sm font-semibold text-white transition-colors"
            >
              <FiBookOpen className="w-4 h-4" />
              <span>{data.programsLabel}</span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

