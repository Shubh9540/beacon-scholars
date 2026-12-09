'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { FaPlay, FaUniversity } from 'react-icons/fa';
import { FiX } from 'react-icons/fi';
import { VideoShowcaseData } from '@/types/templates.types';

interface VideoShowcaseProps {
  data?: VideoShowcaseData;
}

export function VideoShowcase({ data }: VideoShowcaseProps) {
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    if (!modalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalOpen]);

  if (!data) return null;

  return (
    <section
      id="showcase"
      className="w-full py-10 lg:py-14 bg-[var(--color-bg-soft)] overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        <div className="rounded-2xl bg-[var(--color-primary-deep)] text-white p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-xl">
          <div className="lg:col-span-5 space-y-5">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#5eead4]">
              <FaUniversity className="w-3.5 h-3.5 text-[var(--color-accent)] shrink-0" />
              <span>{data.eyebrow}</span>
            </span>

            <h2 className="font-[family-name:var(--font-display-site)] text-2xl sm:text-3xl lg:text-4xl font-bold leading-snug text-white">
              {data.titleWhite}{' '}
              <span className="text-[var(--color-accent)]">{data.titleAccent}</span>
            </h2>

            <p className="text-sm sm:text-base text-white/80 leading-relaxed">
              {data.posterAlt}
            </p>

            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="inline-flex items-center gap-3 rounded-lg bg-[var(--color-accent)] hover:opacity-90 px-6 py-3 text-sm font-semibold text-white shadow-md transition-opacity cursor-pointer"
            >
              <FaPlay className="w-3.5 h-3.5" />
              <span>{data.playLabel}</span>
            </button>
          </div>

          <div className="lg:col-span-7">
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              aria-label={data.playLabel}
              className="group relative w-full aspect-[16/9] rounded-xl overflow-hidden border-2 border-white/15 hover:border-[var(--color-accent)] shadow-xl cursor-pointer block transition-colors"
            >
              <Image
                src={data.posterImage}
                alt={data.posterAlt}
                fill
                unoptimized
                className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
              />

              <span className="absolute inset-0 flex items-center justify-center">
                <span className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[var(--color-accent)] group-hover:bg-[var(--color-primary)] text-white flex items-center justify-center shadow-2xl ring-4 ring-white/90 transition-all duration-300 group-hover:scale-110">
                  <FaPlay className="w-6 h-6 sm:w-7 sm:h-7 ml-1" />
                </span>
              </span>
            </button>
          </div>
        </div>
      </div>

      {modalOpen && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/85 backdrop-blur-sm p-4"
          onClick={() => setModalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={data.modalTitle}
        >
          <div
            className="relative w-full max-w-4xl rounded-2xl overflow-hidden border border-white/20 bg-[var(--color-primary-deep)] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3 border-b border-white/10">
              <h3 className="text-sm sm:text-base font-semibold text-white">{data.modalTitle}</h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label={data.closeLabel}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-[var(--color-primary)] text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <FiX className="w-5 h-5" />
              </button>
            </div>
            <div className="relative w-full aspect-video bg-black">
              <iframe
                src={data.videoUrl}
                title={data.modalTitle}
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 w-full h-full border-0"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
