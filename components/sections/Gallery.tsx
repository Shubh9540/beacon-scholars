'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { FiChevronLeft, FiChevronRight, FiX } from 'react-icons/fi';
import { GalleryData, GalleryItem } from '@/types/templates.types';

interface GalleryProps {
  data?: GalleryData;
}

interface GalleryCardProps {
  item: GalleryItem;
  index: number;
  wide?: boolean;
  onOpen: (index: number) => void;
}

function GalleryCard({ item, index, wide = false, onOpen }: GalleryCardProps) {
  return (
    <button
      type="button"
      onClick={() => onOpen(index)}
      aria-label={item.caption}
      className={`group w-full h-full rounded-2xl overflow-hidden border border-[var(--color-border)] hover:border-[var(--color-primary)] bg-[var(--color-card)] cursor-pointer shadow-sm hover:shadow-md transition-all duration-300 flex flex-col text-left ${
        wide ? 'lg:col-span-2' : ''
      }`}
    >
      <div className={`relative w-full overflow-hidden ${wide ? 'aspect-[16/9]' : 'aspect-[4/3]'}`}>
        <Image
          src={item.image}
          alt={item.alt}
          fill
          unoptimized
          className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="p-4 flex-1 flex items-center justify-between gap-3">
        <span className="text-sm font-semibold text-[var(--color-heading)] leading-snug">
          {item.caption}
        </span>
        <span className="shrink-0 rounded-full bg-[var(--color-primary-soft)] text-[var(--color-primary)] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider">
          {item.category}
        </span>
      </div>
    </button>
  );
}

export function Gallery({ data }: GalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const total = data?.items.length ?? 0;

  const handlePrev = useCallback(() => {
    if (total === 0) return;
    setActiveIndex((prev) => (prev === null ? null : (prev - 1 + total) % total));
  }, [total]);

  const handleNext = useCallback(() => {
    if (total === 0) return;
    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % total));
  }, [total]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, handlePrev, handleNext]);

  if (!data) return null;

  const activeItem = activeIndex !== null ? data.items[activeIndex] : null;

  return (
    <section
      id="gallery"
      className="w-full py-10 lg:py-14 bg-[var(--color-bg-main)] overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 lg:mb-10 pb-6 border-b border-[var(--color-border)]">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[var(--color-primary)] mb-2">
              <span className="w-2 h-2 rounded-full bg-[var(--color-accent)]" />
              <span>{data.eyebrow}</span>
            </span>
            <h2 className="font-[family-name:var(--font-display-site)] text-2xl sm:text-3xl lg:text-4xl font-bold text-[var(--color-heading)] leading-snug">
              {data.titleWhite}{' '}
              <span className="text-[var(--color-accent)]">{data.titleAccent}</span>
            </h2>
          </div>

          <p className="text-sm text-[var(--color-text-muted)] max-w-md">{data.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {data.items.map((item, idx) => (
            <GalleryCard
              key={item.id}
              item={item}
              index={idx}
              wide={idx === 0 || idx === 5}
              onOpen={setActiveIndex}
            />
          ))}
        </div>
      </div>

      {activeItem && activeIndex !== null && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/85 backdrop-blur-sm p-4"
          onClick={() => setActiveIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.caption}
        >
          <div
            className="relative w-full max-w-4xl rounded-2xl overflow-hidden border border-white/20 bg-[var(--color-primary-deep)] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3 border-b border-white/10">
              <p className="text-sm sm:text-base font-semibold text-white">{activeItem.caption}</p>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label={data.closeLabel}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-[var(--color-primary)] text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <FiX className="w-5 h-5" />
              </button>
            </div>
            <div className="relative w-full aspect-[16/10] bg-black">
              <Image
                src={activeItem.image}
                alt={activeItem.alt}
                fill
                unoptimized
                className="object-contain"
              />
              <button
                type="button"
                onClick={handlePrev}
                aria-label={data.prevLabel}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/70 hover:bg-[var(--color-primary)] text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <FiChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label={data.nextLabel}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/70 hover:bg-[var(--color-primary)] text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <FiChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
