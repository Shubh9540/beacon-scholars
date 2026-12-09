import Link from 'next/link';
import { FiArrowRight, FiBookOpen, FiHome } from 'react-icons/fi';
import { FaGraduationCap } from 'react-icons/fa';
import { NotFoundPageData } from '@/types/templates.types';

interface NotFoundContentProps {
  data?: NotFoundPageData;
}

export function NotFoundContent({ data }: NotFoundContentProps) {
  if (!data) return null;

  return (
    <main className="min-h-[75vh] w-full bg-[var(--color-bg-main)] flex items-center py-12 lg:py-16 overflow-x-clip">
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8 w-full">
        <div className="rounded-3xl bg-[var(--color-card)] border border-[var(--color-border)] border-t-4 border-t-[var(--color-accent)] p-8 sm:p-12 lg:p-14 shadow-lg grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-5 text-center lg:text-left space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full bg-[var(--color-primary-soft)] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[var(--color-primary)]">
              <FaGraduationCap className="w-4 h-4 text-[var(--color-accent)]" />
              <span>{data.eyebrow}</span>
            </div>

            <div className="font-[family-name:var(--font-display-site)] text-7xl sm:text-8xl lg:text-9xl font-bold leading-none text-[var(--color-primary-deep)]">
              {data.code}
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <h1 className="font-[family-name:var(--font-display-site)] text-2xl sm:text-3xl lg:text-4xl font-bold text-[var(--color-heading)] leading-snug">
              <span>{data.title} </span>
              <span className="text-[var(--color-accent)]">{data.titleAccent}</span>
            </h1>

            <p className="text-sm sm:text-base text-[var(--color-text)] leading-relaxed max-w-2xl">
              {data.subtitle}
            </p>

            <div className="flex flex-col sm:flex-row gap-3 pt-1">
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

            <div className="pt-5 border-t border-[var(--color-border)] space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-text-muted)]">
                {data.quickLinksTitle}
              </p>
              <div className="flex flex-wrap gap-2.5">
                {data.quickLinks.map((link) => (
                  <Link
                    key={link.id}
                    href={link.href}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--color-bg-soft)] hover:bg-[var(--color-primary-soft)] border border-[var(--color-border)] px-3.5 py-2 text-xs font-semibold text-[var(--color-heading)] hover:text-[var(--color-primary)] transition-colors"
                  >
                    <span>{link.label}</span>
                    <FiArrowRight className="w-3.5 h-3.5 text-[var(--color-accent)]" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

