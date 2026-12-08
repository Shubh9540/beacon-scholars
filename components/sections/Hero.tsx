import Image from 'next/image';
import Link from 'next/link';
import { FiArrowRight, FiCalendar } from 'react-icons/fi';
import { HeroData } from '@/types/templates.types';

interface HeroProps {
  data?: HeroData;
}

export function Hero({ data }: HeroProps) {
  if (!data) return null;

  return (
    <section className="relative w-full min-h-[520px] lg:min-h-[580px] flex items-center py-10 lg:py-14 overflow-hidden border-b border-[var(--color-border)]">
      <Image
        src={data.image}
        alt={data.imageAlt}
        fill
        priority
        unoptimized
        className="object-cover object-center"
      />

      <div className="relative z-10 w-full max-w-[1280px] mx-auto px-4 lg:px-8">
        <div className="max-w-xl rounded-2xl bg-[#faf8f5] border border-[#e7e2d8] border-l-4 border-l-[#e05a47] p-6 sm:p-8 lg:p-10 shadow-2xl space-y-5">
          <span className="inline-block text-xs font-bold tracking-widest uppercase text-[#0f766e]">
            {data.eyebrow}
          </span>

          <h1 className="font-[family-name:var(--font-display-site)] text-3xl sm:text-4xl lg:text-[44px] font-bold leading-[1.15] text-[#1c1917]">
            <span>{data.headlineWhite} </span>
            <span className="text-[#0f766e]">{data.headlineAccent}</span>
          </h1>

          <p className="text-sm sm:text-base text-[#44403c] leading-relaxed">
            {data.subtitle}
          </p>

          <div className="flex flex-col sm:flex-row gap-3 pt-1">
            <Link
              href={data.primaryCtaHref}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#e05a47] hover:bg-[#c94b39] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors"
            >
              <span>{data.primaryCtaLabel}</span>
              <FiArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href={data.secondaryCtaHref}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0b2e2b] hover:bg-[#134e4a] px-6 py-3 text-sm font-semibold text-white transition-colors"
            >
              <FiCalendar className="w-4 h-4" />
              <span>{data.secondaryCtaLabel}</span>
            </Link>
          </div>

          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-[#e7e2d8]">
            {data.highlights.map((item) => (
              <div key={item.id}>
                <p className="font-[family-name:var(--font-display-site)] text-xl sm:text-2xl font-bold text-[#0b2e2b]">
                  {item.value}
                </p>
                <p className="text-xs text-[#78716c] mt-0.5">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
