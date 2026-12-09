import Link from 'next/link';
import { FiArrowRight } from 'react-icons/fi';
import { FaUniversity } from 'react-icons/fa';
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
      className="w-full py-12 lg:py-16 bg-[var(--color-bg-main)] border-y border-[var(--color-border)] overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl space-y-2">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[var(--color-primary)]">
              <FaUniversity className="w-3.5 h-3.5 text-[var(--color-accent)] shrink-0" />
              <span>{data.eyebrow}</span>
            </span>

            <h2 className="font-[family-name:var(--font-display-site)] text-2xl sm:text-3xl lg:text-4xl font-bold leading-snug text-[var(--color-heading)]">
              {data.titleWhite}{' '}
              <span className="text-[var(--color-primary)]">{data.titleAccent}</span>
            </h2>

            <p className="text-sm sm:text-base text-[var(--color-text)] leading-relaxed">
              {data.subtitle}
            </p>
          </div>

          {showCta && (
            <Link
              href={data.ctaHref}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-primary-dark)] hover:text-[var(--color-accent)] border-b-2 border-[var(--color-accent)] pb-1 transition-colors shrink-0 w-fit"
            >
              <span>{data.ctaLabel}</span>
              <FiArrowRight className="w-4 h-4" />
            </Link>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-[var(--color-border)] border-y border-[var(--color-border)] bg-[var(--color-card)]">
          {data.partners.map((partner) => (
            <Link
              key={partner.id}
              href={`/affiliations/${partner.id}`}
              className="group p-6 sm:p-7 flex flex-col justify-between hover:bg-[var(--color-bg-soft)] transition-colors"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center justify-center px-3 py-1 bg-[var(--color-primary-deep)] text-white text-xs font-bold tracking-widest uppercase">
                    {partner.shortCode}
                  </span>
                  <span className="text-[11px] font-medium text-[var(--color-text-muted)]">
                    {partner.accreditationCode}
                  </span>
                </div>

                <h3 className="font-[family-name:var(--font-display-site)] text-lg font-bold text-[var(--color-heading)] group-hover:text-[var(--color-primary)] transition-colors leading-snug pt-1">
                  {partner.name}
                </h3>

                <p className="text-xs font-semibold text-[var(--color-accent)]">
                  {partner.recognition}
                </p>

                <p className="text-sm text-[var(--color-text)] leading-relaxed">
                  {partner.description}
                </p>
              </div>

              <div className="mt-6 pt-3 border-t border-[var(--color-border)] flex items-center justify-between text-xs font-semibold text-[var(--color-primary-dark)] group-hover:text-[var(--color-accent)] transition-colors">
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
