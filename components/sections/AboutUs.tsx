import Image from 'next/image';
import Link from 'next/link';
import { FiArrowRight } from 'react-icons/fi';
import { AboutUsData } from '@/types/templates.types';

interface AboutUsProps {
  data?: AboutUsData;
  showCta?: boolean;
}

export function AboutUs({ data, showCta = true }: AboutUsProps) {
  if (!data) return null;

  const [firstImg, secondImg, thirdImg] = data.showcaseImages;

  return (
    <section
      id="about"
      className="w-full py-10 lg:py-14 bg-[var(--color-bg-soft)] overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        <div className="lg:col-span-5 space-y-5">
          <span className="inline-flex items-center gap-2 rounded-full bg-[var(--color-card)] border border-[var(--color-border)] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[var(--color-primary)]">
            <span className="w-2 h-2 rounded-full bg-[var(--color-accent)]" />
            <span>{data.eyebrow}</span>
          </span>

          <h2 className="font-[family-name:var(--font-display-site)] text-2xl sm:text-3xl lg:text-4xl font-bold leading-snug text-[var(--color-heading)]">
            <span>{data.titleWhite} </span>
            <span className="text-[var(--color-accent)]">{data.titleAccent}</span>
          </h2>

          <div className="border-l-4 border-[var(--color-primary)] pl-4 space-y-3 text-sm sm:text-base text-[var(--color-text)] leading-relaxed">
            <p>{data.paragraph1}</p>
            <p>{data.paragraph2}</p>
            {!showCta && data.paragraph3 && <p>{data.paragraph3}</p>}
          </div>

          {showCta && (
            <div className="pt-2">
              <Link
                href={data.ctaHref}
                className="inline-flex items-center gap-2 rounded-lg bg-[var(--color-accent)] hover:opacity-90 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-opacity"
              >
                <span>{data.ctaLabel}</span>
                <FiArrowRight className="w-4 h-4" />
              </Link>
            </div>
          )}
        </div>

        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-4">
          {firstImg && (
            <div className="sm:col-span-7 rounded-2xl overflow-hidden border border-[var(--color-border)] bg-[var(--color-card)] shadow-sm flex flex-col">
              <div className="relative w-full h-64 sm:h-full min-h-[260px]">
                <Image
                  src={firstImg.image}
                  alt={firstImg.alt}
                  fill
                  unoptimized
                  className="object-cover"
                />
              </div>
              <div className="px-4 py-2.5 bg-[var(--color-card)] border-t border-[var(--color-border)]">
                <span className="text-xs font-semibold text-[var(--color-primary)]">
                  {firstImg.styleLabel}
                </span>
              </div>
            </div>
          )}

          <div className="sm:col-span-5 flex flex-col gap-4">
            {secondImg && (
              <div className="rounded-2xl overflow-hidden border border-[var(--color-border)] bg-[var(--color-card)] shadow-sm">
                <div className="relative w-full aspect-[16/10]">
                  <Image
                    src={secondImg.image}
                    alt={secondImg.alt}
                    fill
                    unoptimized
                    className="object-cover"
                  />
                </div>
                <div className="px-4 py-2 bg-[var(--color-card)] border-t border-[var(--color-border)]">
                  <span className="text-xs font-semibold text-[var(--color-primary)]">
                    {secondImg.styleLabel}
                  </span>
                </div>
              </div>
            )}

            {thirdImg && (
              <div className="rounded-2xl overflow-hidden border border-[var(--color-border)] bg-[var(--color-card)] shadow-sm">
                <div className="relative w-full aspect-[16/10]">
                  <Image
                    src={thirdImg.image}
                    alt={thirdImg.alt}
                    fill
                    unoptimized
                    className="object-cover"
                  />
                </div>
                <div className="px-4 py-2 bg-[var(--color-card)] border-t border-[var(--color-border)]">
                  <span className="text-xs font-semibold text-[var(--color-primary)]">
                    {thirdImg.styleLabel}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
