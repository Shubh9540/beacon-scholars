import Link from 'next/link';
import { FiChevronRight, FiHome } from 'react-icons/fi';
import { FaGraduationCap } from 'react-icons/fa';
import { PageBannerData } from '@/types/templates.types';

interface PageBannerProps {
  data?: PageBannerData;
}

export function PageBanner({ data }: PageBannerProps) {
  if (!data) return null;

  return (
    <section className="w-full py-8 lg:py-12 bg-[var(--color-bg-soft)] border-b border-[var(--color-border)] overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end border-l-4 border-[var(--color-accent)] pl-5 sm:pl-6">
          <div className="lg:col-span-8 space-y-2.5">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[var(--color-primary)]">
              <FaGraduationCap className="w-3.5 h-3.5 text-[var(--color-accent)] shrink-0" />
              <span>{data.eyebrow}</span>
            </span>

            <h1 className="font-[family-name:var(--font-display-site)] text-3xl sm:text-4xl lg:text-5xl font-bold text-[var(--color-heading)] leading-tight">
              {data.title}{' '}
              {data.titleAccent && (
                <span className="text-[var(--color-primary)]">{data.titleAccent}</span>
              )}
            </h1>

            <p className="text-sm sm:text-base text-[var(--color-text)] max-w-2xl leading-relaxed">
              {data.subtitle}
            </p>
          </div>

          <div className="lg:col-span-4 flex lg:justify-end">
            <nav
              aria-label={data.eyebrow}
              className="inline-flex flex-wrap items-center gap-1.5 rounded-full bg-[var(--color-card)] border border-[var(--color-border)] px-4 py-2 text-xs sm:text-sm text-[var(--color-text-muted)] shadow-sm"
            >
              {data.paths.map((item, idx) => (
                <span key={item.id} className="inline-flex items-center gap-1.5">
                  {idx > 0 && (
                    <FiChevronRight className="w-3.5 h-3.5 text-[var(--color-accent)] shrink-0" />
                  )}
                  {item.href ? (
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-1 hover:text-[var(--color-primary)] font-medium transition-colors"
                    >
                      {idx === 0 && <FiHome className="w-3.5 h-3.5 text-[var(--color-primary)]" />}
                      <span>{item.label}</span>
                    </Link>
                  ) : (
                    <span className="text-[var(--color-primary)] font-semibold">
                      {item.label}
                    </span>
                  )}
                </span>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </section>
  );
}
