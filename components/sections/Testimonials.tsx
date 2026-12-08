'use client';

import { useState, useEffect, useCallback } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { FaQuoteLeft } from 'react-icons/fa';
import { TestimonialsData } from '@/types/templates.types';

interface TestimonialsProps {
  data?: TestimonialsData;
}

export function Testimonials({ data }: TestimonialsProps) {
  const [visibleCount, setVisibleCount] = useState(3);
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    const updateCount = () => {
      if (window.innerWidth >= 1024) setVisibleCount(3);
      else if (window.innerWidth >= 768) setVisibleCount(2);
      else setVisibleCount(1);
    };
    updateCount();
    window.addEventListener('resize', updateCount);
    return () => window.removeEventListener('resize', updateCount);
  }, []);

  const items = data?.items ?? [];
  const isSlider = items.length > visibleCount;

  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: 'start',
    active: isSlider,
  });

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on('select', onSelect);
    return () => {
      emblaApi.off('select', onSelect);
    };
  }, [emblaApi, onSelect]);

  if (!data) return null;

  return (
    <section className="w-full py-10 lg:py-14 bg-[var(--color-bg-soft)] overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div className="max-w-2xl">
            <span className="inline-block text-xs font-bold tracking-widest uppercase text-[var(--color-primary)] mb-2">
              {data.eyebrow}
            </span>
            <h2 className="font-[family-name:var(--font-display-site)] text-2xl sm:text-3xl lg:text-4xl font-bold text-[var(--color-heading)] leading-snug">
              <span>{data.titleWhite} </span>
              <span className="text-[var(--color-accent)]">{data.titleAccent}</span>
            </h2>
            <p className="text-sm sm:text-base text-[var(--color-text)] mt-3 leading-relaxed">
              {data.subtitle}
            </p>
          </div>

          {isSlider && (
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => emblaApi?.scrollPrev()}
                aria-label={data.prevLabel}
                className="w-10 h-10 rounded-full bg-[var(--color-card)] border border-[var(--color-border)] hover:border-[var(--color-primary)] text-[var(--color-heading)] hover:text-[var(--color-primary)] flex items-center justify-center transition-colors cursor-pointer"
              >
                <FiChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => emblaApi?.scrollNext()}
                aria-label={data.nextLabel}
                className="w-10 h-10 rounded-full bg-[var(--color-card)] border border-[var(--color-border)] hover:border-[var(--color-primary)] text-[var(--color-heading)] hover:text-[var(--color-primary)] flex items-center justify-center transition-colors cursor-pointer"
              >
                <FiChevronRight className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>

        {isSlider ? (
          <div>
            <div className="overflow-hidden" ref={emblaRef}>
              <div className="flex -ml-6">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="pl-6 min-w-0 shrink-0 grow-0 basis-full md:basis-1/2 lg:basis-1/3"
                  >
                    <article className="h-full rounded-xl bg-[var(--color-card)] border border-[var(--color-border)] p-6 shadow-sm flex flex-col justify-between">
                      <div>
                        <FaQuoteLeft className="w-6 h-6 text-[var(--color-accent)]/70 mb-4" />
                        <p className="text-sm text-[var(--color-text)] leading-relaxed">
                          {item.quote}
                        </p>
                      </div>
                      <div className="mt-6 pt-4 border-t border-[var(--color-border)]">
                        <p className="font-[family-name:var(--font-display-site)] text-base font-bold text-[var(--color-heading)]">
                          {item.name}
                        </p>
                        <p className="text-xs font-medium text-[var(--color-primary)] mt-0.5">
                          {item.program} • {item.graduationYear}
                        </p>
                        <p className="text-xs text-[var(--color-text-muted)] mt-1">
                          {item.highlight}
                        </p>
                      </div>
                    </article>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-center gap-2 mt-6">
              {items.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => emblaApi?.scrollTo(idx)}
                  aria-label={item.name}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    selectedIndex === idx
                      ? 'w-6 bg-[var(--color-primary)]'
                      : 'w-2 bg-[var(--color-border)]'
                  }`}
                />
              ))}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 justify-center">
            {items.map((item) => (
              <article
                key={item.id}
                className="rounded-xl bg-[var(--color-card)] border border-[var(--color-border)] p-6 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <FaQuoteLeft className="w-6 h-6 text-[var(--color-accent)]/70 mb-4" />
                  <p className="text-sm text-[var(--color-text)] leading-relaxed">{item.quote}</p>
                </div>
                <div className="mt-6 pt-4 border-t border-[var(--color-border)]">
                  <p className="font-[family-name:var(--font-display-site)] text-base font-bold text-[var(--color-heading)]">
                    {item.name}
                  </p>
                  <p className="text-xs font-medium text-[var(--color-primary)] mt-0.5">
                    {item.program} • {item.graduationYear}
                  </p>
                  <p className="text-xs text-[var(--color-text-muted)] mt-1">{item.highlight}</p>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

