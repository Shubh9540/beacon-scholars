import Image from 'next/image';
import Link from 'next/link';
import { FiArrowLeft, FiArrowRight, FiAward, FiBookOpen, FiCheckCircle, FiClock } from 'react-icons/fi';
import { ProgramItem, ProgramsPageData } from '@/types/templates.types';
import { PageBanner } from '@/components/common/PageBanner';

interface ProgramDetailContentProps {
  program?: ProgramItem;
  pageData?: ProgramsPageData;
}

export function ProgramDetailContent({ program, pageData }: ProgramDetailContentProps) {
  if (!pageData) return null;

  if (!program) {
    return (
      <>
        <PageBanner data={pageData.banner} />
        <section className="w-full py-12 bg-[var(--color-bg-main)] overflow-hidden">
          <div className="max-w-[1280px] mx-auto px-4 lg:px-8 text-center">
            <h2 className="font-[family-name:var(--font-display-site)] text-2xl font-bold text-[var(--color-heading)]">
              {pageData.notFoundTitle}
            </h2>
            <p className="mt-2 text-sm text-[var(--color-text-muted)]">{pageData.notFoundSubtitle}</p>
            <Link
              href="/programs"
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[var(--color-primary)] px-6 py-3 text-sm font-semibold text-white"
            >
              <FiArrowLeft className="w-4 h-4" />
              <span>{pageData.backToProgramsLabel}</span>
            </Link>
          </div>
        </section>
      </>
    );
  }

  return (
    <main className="min-h-screen w-full bg-[var(--color-bg-main)] overflow-x-clip">
      <PageBanner
        data={{
          eyebrow: program.level,
          title: program.title,
          titleAccent: '',
          subtitle: program.overview,
          paths: [
            ...pageData.banner.paths,
            { id: `pr-${program.id}`, label: program.title },
          ],
        }}
      />

      <section className="w-full py-10 lg:py-14 bg-[var(--color-bg-main)] overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-4 lg:px-8 space-y-8">
          <Link
            href="/programs"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-primary)] hover:underline"
          >
            <FiArrowLeft className="w-4 h-4" />
            <span>{pageData.backToProgramsLabel}</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-6 relative min-h-[260px] sm:min-h-[340px] rounded-2xl overflow-hidden border border-[var(--color-border)] shadow-md">
              <Image
                src={program.image}
                alt={program.alt}
                fill
                unoptimized
                className="object-cover object-center"
              />
            </div>

            <div className="lg:col-span-6 rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-6 sm:p-8 shadow-sm flex flex-col justify-between space-y-6">
              <div className="divide-y divide-[var(--color-border)]">
                <div className="flex items-start gap-3.5 pb-4">
                  <FiAward className="w-5 h-5 text-[var(--color-accent)] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
                      {pageData.affiliationLabel}
                    </div>
                    <div className="text-sm sm:text-base font-bold text-[var(--color-heading)] mt-0.5">
                      {program.affiliation}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 py-4">
                  <FiClock className="w-5 h-5 text-[var(--color-primary)] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
                      {pageData.durationLabel}
                    </div>
                    <div className="text-sm sm:text-base font-bold text-[var(--color-heading)] mt-0.5">
                      {program.duration}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pt-4">
                  <FiBookOpen className="w-5 h-5 text-[var(--color-primary)] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
                      {pageData.eligibilityLabel}
                    </div>
                    <div className="text-sm sm:text-base font-bold text-[var(--color-heading)] mt-0.5">
                      {program.eligibility}
                    </div>
                  </div>
                </div>
              </div>

              <Link
                href="/admissions"
                className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[var(--color-accent)] hover:opacity-90 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-opacity"
              >
                <span>{pageData.applyButtonLabel}</span>
                <FiArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            <div className="h-full rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-soft)] p-6 sm:p-8">
              <h2 className="font-[family-name:var(--font-display-site)] text-xl font-bold text-[var(--color-heading)] mb-4">
                {pageData.highlightsTitle}
              </h2>
              <ul className="space-y-3">
                {program.highlights.map((hl, idx) => (
                  <li key={`hl-${idx}`} className="flex items-start gap-3 text-sm text-[var(--color-text)]">
                    <FiCheckCircle className="w-4 h-4 text-[var(--color-primary)] shrink-0 mt-1" />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="h-full rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-soft)] p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <h2 className="font-[family-name:var(--font-display-site)] text-xl font-bold text-[var(--color-heading)] mb-4">
                  {pageData.careersTitle}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {program.careers.map((career, idx) => (
                    <span
                      key={`car-${idx}`}
                      className="rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-[var(--color-heading)]"
                    >
                      {career}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
