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
    <section className="relative w-full min-h-[500px] lg:min-h-[580px] flex items-center py-14 lg:py-20 overflow-hidden">
      <Image
        src={data.image}
        alt={data.imageAlt}
        fill
        priority
        unoptimized
        className="object-cover object-center"
      />

      <div
        className="absolute inset-0 bg-gradient-to-r from-white/90 via-white/65 to-transparent"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-[1280px] mx-auto px-4 lg:px-8">
        <div className="max-w-xl space-y-5">
          <p className="text-xs sm:text-sm font-bold tracking-widest uppercase text-[#7a0d12]">
            {data.eyebrow}
          </p>

          <h1 className="font-[family-name:var(--font-display-site)] text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-[#1f1213]">
            <span>{data.headlineWhite} </span>
            <span className="text-[#7a0d12]">{data.headlineAccent}</span>
          </h1>

          <p className="text-sm sm:text-base font-medium text-[#1f1213] leading-relaxed">
            {data.subtitle}
          </p>

          <div className="flex flex-col sm:flex-row gap-3.5 pt-2">
            <Link
              href={data.primaryCtaHref}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-[#7a0d12] hover:bg-[#5e080c] px-6 py-3 text-sm font-semibold text-white shadow-md transition-colors"
            >
              <span>{data.primaryCtaLabel}</span>
              <FiArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href={data.secondaryCtaHref}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-[#e0a526] hover:bg-[#c8911b] px-6 py-3 text-sm font-semibold text-[#1f1213] shadow-md transition-colors"
            >
              <FiCalendar className="w-4 h-4" />
              <span>{data.secondaryCtaLabel}</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
