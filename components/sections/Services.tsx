import Image from 'next/image';
import Link from 'next/link';
import { FiArrowRight, FiClock } from 'react-icons/fi';
import { FaGraduationCap } from 'react-icons/fa';
import { ServicesData } from '@/types/templates.types';

interface ServicesProps {
  data?: ServicesData;
  showAllCta?: boolean;
}

export function Services({ data, showAllCta = true }: ServicesProps) {
  if (!data) return null;

  return (
    <section
      id="programs"
      className="w-full py-10 lg:py-14 bg-[var(--color-bg-main)] overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 lg:mb-10 pb-6 border-b border-[var(--color-border)]">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[var(--color-primary)] mb-2">
              <FaGraduationCap className="w-3.5 h-3.5 text-[var(--color-accent)] shrink-0" />
              <span>{data.eyebrow}</span>
            </span>
            <h2 className="font-[family-name:var(--font-display-site)] text-2xl sm:text-3xl lg:text-4xl font-bold text-[var(--color-heading)] leading-snug">
              {data.titleWhite}{' '}
              <span className="text-[var(--color-accent)]">{data.titleAccent}</span>
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[var(--color-text)]">{data.subtitle}</p>
          </div>

          {showAllCta && (
            <Link
              href={data.viewAllHref}
              className="inline-flex items-center gap-2 rounded-lg border border-[var(--color-primary)] text-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-white px-5 py-2.5 text-sm font-semibold transition-colors shrink-0 w-fit"
            >
              <span>{data.viewAllLabel}</span>
              <FiArrowRight className="w-4 h-4" />
            </Link>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {data.items.map((item) => (
            <Link
              key={item.id}
              href={`/programs/${item.id}`}
              className="group rounded-2xl bg-[var(--color-card)] border border-[var(--color-border)] hover:border-[var(--color-primary)] overflow-hidden shadow-sm hover:shadow-md transition-all grid grid-cols-1 sm:grid-cols-12"
            >
              <div className="sm:col-span-5 relative min-h-[200px] sm:min-h-full overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  unoptimized
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="sm:col-span-7 p-5 sm:p-6 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="rounded-full bg-[var(--color-primary-soft)] text-[var(--color-primary)] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider">
                      {item.level}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[var(--color-text-muted)]">
                      <FiClock className="w-3.5 h-3.5 text-[var(--color-accent)]" />
                      {item.duration}
                    </span>
                  </div>

                  <h3 className="font-[family-name:var(--font-display-site)] text-lg sm:text-xl font-bold text-[var(--color-heading)] group-hover:text-[var(--color-primary)] transition-colors leading-snug">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm text-[var(--color-text)] leading-relaxed line-clamp-3">
                    {item.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-[var(--color-border)] flex items-center justify-between text-xs font-semibold text-[var(--color-accent)]">
                  <span>{data.detailCtaLabel}</span>
                  <FiArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
