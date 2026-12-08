import Link from 'next/link';
import { FiArrowLeft, FiArrowRight, FiAward, FiCheckCircle } from 'react-icons/fi';
import { PageBanner } from '@/components/common/PageBanner';
import { AffiliationPartner, AffiliationsPageData } from '@/types/templates.types';

interface AffiliationDetailContentProps {
  partner?: AffiliationPartner;
  pageData?: AffiliationsPageData;
}

export function AffiliationDetailContent({ partner, pageData }: AffiliationDetailContentProps) {
  if (!pageData) return null;

  if (!partner) {
    return (
      <main className="min-h-screen w-full bg-[var(--color-bg-main)] overflow-x-clip">
        <PageBanner data={pageData.banner} />
        <section className="w-full py-12">
          <div className="max-w-2xl mx-auto px-4 text-center space-y-4">
            <h2 className="font-[family-name:var(--font-display-site)] text-2xl sm:text-3xl font-bold text-[var(--color-heading)]">
              {pageData.notFoundTitle}
            </h2>
            <p className="text-sm sm:text-base text-[var(--color-text-muted)]">
              {pageData.notFoundSubtitle}
            </p>
            <Link
              href="/affiliations"
              className="inline-flex items-center gap-2 rounded-lg bg-[var(--color-primary)] px-6 py-3 text-sm font-semibold text-white"
            >
              <FiArrowLeft className="w-4 h-4" />
              <span>{pageData.backToAffiliationsLabel}</span>
            </Link>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen w-full bg-[var(--color-bg-main)] overflow-x-clip">
      <PageBanner
        data={{
          eyebrow: partner.category,
          title: partner.name,
          titleAccent: partner.shortCode,
          subtitle: partner.recognition,
          paths: [
            ...pageData.banner.paths,
            { id: `af-${partner.id}`, label: partner.shortCode },
          ],
        }}
      />

      <section className="w-full py-10 lg:py-14">
        <div className="max-w-[1040px] mx-auto px-4 lg:px-8 space-y-8">
          <Link
            href="/affiliations"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-primary)] hover:underline"
          >
            <FiArrowLeft className="w-4 h-4" />
            <span>{pageData.backToAffiliationsLabel}</span>
          </Link>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="rounded-xl bg-[var(--color-card)] border border-[var(--color-border)] p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
                {pageData.codeLabel}
              </p>
              <p className="font-[family-name:var(--font-display-site)] text-lg font-bold text-[var(--color-heading)] mt-1">
                {partner.accreditationCode}
              </p>
            </div>
            <div className="rounded-xl bg-[var(--color-card)] border border-[var(--color-border)] p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
                {pageData.establishedLabel}
              </p>
              <p className="font-[family-name:var(--font-display-site)] text-lg font-bold text-[var(--color-heading)] mt-1">
                {partner.established}
              </p>
            </div>
            <div className="rounded-xl bg-[var(--color-card)] border border-[var(--color-border)] p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
                {pageData.categoryLabel}
              </p>
              <p className="font-[family-name:var(--font-display-site)] text-lg font-bold text-[var(--color-heading)] mt-1">
                {partner.category}
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-[var(--color-card)] border border-[var(--color-border)] p-6 sm:p-8 shadow-sm space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-[var(--color-primary-soft)] text-[var(--color-primary)] flex items-center justify-center">
                <FiAward className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-[family-name:var(--font-display-site)] text-xl sm:text-2xl font-bold text-[var(--color-heading)]">
                  {partner.name}
                </h2>
                <p className="text-xs font-semibold text-[var(--color-accent)]">
                  {partner.websiteLabel}
                </p>
              </div>
            </div>

            <p className="text-sm sm:text-base text-[var(--color-text)] leading-relaxed">
              {partner.description}
            </p>
            <p className="text-sm sm:text-base text-[var(--color-text)] leading-relaxed">
              {partner.fullDetails}
            </p>

            <div className="pt-4 border-t border-[var(--color-border)]">
              <h3 className="font-[family-name:var(--font-display-site)] text-lg font-bold text-[var(--color-heading)] mb-4">
                {pageData.benefitsTitle}
              </h3>
              <ul className="space-y-3">
                {partner.benefits.map((benefit, idx) => (
                  <li key={`${partner.id}-b-${idx}`} className="flex items-start gap-3 text-sm text-[var(--color-text)]">
                    <FiCheckCircle className="w-4 h-4 text-[var(--color-primary)] shrink-0 mt-1" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4">
              <Link
                href={pageData.applyCtaHref}
                className="inline-flex items-center gap-2 rounded-lg bg-[var(--color-accent)] hover:opacity-90 px-6 py-3 text-sm font-semibold text-white transition-opacity"
              >
                <span>{pageData.applyCtaLabel}</span>
                <FiArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

