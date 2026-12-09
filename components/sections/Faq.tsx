'use client';

import { useState } from 'react';
import Image from 'next/image';
import { FiMinus, FiPlus } from 'react-icons/fi';
import { FaBookOpen } from 'react-icons/fa';
import { FaqData } from '@/types/templates.types';

interface FaqProps {
  data?: FaqData;
}

export function Faq({ data }: FaqProps) {
  const [openIndex, setOpenIndex] = useState<number>(0);

  if (!data) return null;

  return (
    <section
      id="faq"
      className="w-full py-10 lg:py-14 bg-[var(--color-bg-soft)] border-t border-[var(--color-border)] overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8 space-y-8">
        <div className="max-w-2xl space-y-2">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[var(--color-primary)]">
            <FaBookOpen className="w-3.5 h-3.5 text-[var(--color-accent)] shrink-0" />
            <span>{data.eyebrow}</span>
          </span>

          <h2 className="font-[family-name:var(--font-display-site)] text-2xl sm:text-3xl lg:text-4xl font-bold leading-snug text-[var(--color-heading)]">
            {data.titleWhite}{' '}
            <span className="text-[var(--color-accent)]">{data.titleAccent}</span>
          </h2>

          <p className="text-sm sm:text-base text-[var(--color-text)] leading-relaxed">
            {data.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5 relative min-h-[260px] sm:min-h-[320px] rounded-2xl overflow-hidden border border-[var(--color-border)] shadow-sm">
            <Image
              src={data.image}
              alt={data.imageAlt}
              fill
              unoptimized
              className="object-cover object-center"
            />
          </div>

          <div className="lg:col-span-7 divide-y divide-[var(--color-border)] border-y border-[var(--color-border)] flex flex-col justify-center">
            {data.items.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="w-full py-4 sm:py-5 flex items-center justify-between gap-4 text-left cursor-pointer group"
                  >
                    <span
                      className={`font-[family-name:var(--font-display-site)] text-base sm:text-lg font-bold transition-colors ${
                        isOpen
                          ? 'text-[var(--color-primary)]'
                          : 'text-[var(--color-heading)] group-hover:text-[var(--color-primary)]'
                      }`}
                    >
                      {item.question}
                    </span>
                    <span
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                        isOpen
                          ? 'bg-[var(--color-accent)] text-white'
                          : 'bg-[var(--color-card)] border border-[var(--color-border)] text-[var(--color-primary)]'
                      }`}
                    >
                      {isOpen ? (
                        <FiMinus className="w-4 h-4" />
                      ) : (
                        <FiPlus className="w-4 h-4" />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="pb-4 text-sm text-[var(--color-text)] leading-relaxed pr-8">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
