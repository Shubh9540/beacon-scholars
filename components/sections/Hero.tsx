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
        className="absolute inset-0 bg-gradient-to-r from-[#3d1f30]/90 via-[#3d1f30]/55 to-transparent"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-[1280px] mx-auto px-4 lg:px-8">
        <div className="max-w-xl space-y-5">
          <p className="text-xs sm:text-sm font-semibold tracking-widest uppercase text-[#f4d58d]">
            {data.eyebrow}
          </p>

          <h1 className="font-[family-name:var(--font-display-site)] text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-white">
            {data.headlineWhite} {data.headlineAccent}
          </h1>

          <p className="text-sm sm:text-base text-white/90 leading-relaxed">
            {data.subtitle}
          </p>

          <div className="flex flex-col sm:flex-row gap-3.5 pt-2">
            <Link
              href={data.primaryCtaHref}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-[#c9973e] hover:bg-[#b3832e] px-6 py-3 text-sm font-semibold text-white shadow-md transition-colors"
            >
              <span>{data.primaryCtaLabel}</span>
              <FiArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href={data.secondaryCtaHref}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-white hover:bg-[#faf7f9] px-6 py-3 text-sm font-semibold text-[#3d1f30] shadow-md transition-colors"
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
