import Link from 'next/link';
import { FiAward, FiCheckCircle, FiArrowRight } from 'react-icons/fi';
import { AffiliationsData } from '@/types/templates.types';

interface AffiliationsProps {
  data?: AffiliationsData;
  showCta?: boolean;
}

export function Affiliations({ data, showCta = true }: AffiliationsProps) {
  if (!data) return null;

  return (
    <section
      id="affiliations"
      className="w-full py-10 lg:py-14 bg-[var(--color-bg-main)] border-y border-[var(--color-border)] overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        <div className="lg:col-span-4 lg:sticky lg:top-32 space-y-4">
          <span className="inline-flex items-center gap-2 rounded-full bg-[var(--color-primary-soft)] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[var(--color-primary)]">
            <span className="w-2 h-2 rounded-full bg-[var(--color-accent)]" />
            <span>{data.eyebrow}</span>
          </span>

          <h2 className="font-[family-name:var(--font-display-site)] text-2xl sm:text-3xl lg:text-4xl font-bold leading-snug text-[var(--color-heading)]">
            {data.titleWhite}{' '}
            <span className="text-[var(--color-primary)]">{data.titleAccent}</span>
          </h2>

          <p className="text-sm sm:text-base text-[var(--color-text)] leading-relaxed">
            {data.subtitle}
          </p>

          {showCta && (
            <div className="pt-2">
              <Link
                href={data.ctaHref}
                className="inline-flex items-center gap-2 rounded-lg bg-[var(--color-primary-dark)] hover:bg-[var(--color-primary)] px-5 py-2.5 text-sm font-semibold text-white transition-colors"
              >
                <span>{data.ctaLabel}</span>
                <FiArrowRight className="w-4 h-4" />
              </Link>
            </div>
          )}
        </div>

        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
          {data.partners.map((partner) => (
            <Link
              key={partner.id}
              href={`/affiliations/${partner.id}`}
              className="group rounded-xl border border-[var(--color-border)] border-l-4 border-l-[var(--color-accent)] bg-[var(--color-card)] p-6 shadow-sm hover:shadow-md hover:border-[var(--color-primary)] transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-[var(--color-primary)]">
                    <FiAward className="w-4 h-4 text-[var(--color-accent)]" />
                    <span>{partner.shortCode}</span>
                  </span>
                  <span className="text-[11px] font-medium text-[var(--color-text-muted)]">
                    {partner.accreditationCode}
                  </span>
                </div>

                <h3 className="font-[family-name:var(--font-display-site)] text-lg font-bold text-[var(--color-heading)] group-hover:text-[var(--color-primary)] transition-colors leading-snug">
                  {partner.name}
                </h3>

                <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--color-accent)]">
                  <FiCheckCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{partner.recognition}</span>
                </p>

                <p className="mt-3 text-sm text-[var(--color-text)] leading-relaxed">
                  {partner.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-[var(--color-border)] flex items-center justify-between text-xs font-semibold text-[var(--color-primary)]">
                <span>{data.detailLinkLabel}</span>
                <FiArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
