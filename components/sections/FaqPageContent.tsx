'use client';

import { useState } from 'react';
import Link from 'next/link';
import { FiArrowRight, FiChevronDown } from 'react-icons/fi';
import { PageBanner } from '@/components/common/PageBanner';
import { FaqPageData } from '@/types/templates.types';

interface FaqPageContentProps {
  data?: FaqPageData;
}

export function FaqPageContent({ data }: FaqPageContentProps) {
  const [openId, setOpenId] = useState<string | null>(
    data?.categories[0]?.items[0]?.id ?? null
  );

  if (!data) return null;

  return (
    <main className="min-h-screen w-full bg-[var(--color-bg-main)] overflow-x-clip">
      <PageBanner data={data.banner} />

      <section className="w-full py-10 lg:py-14">
        <div className="max-w-4xl mx-auto px-4 lg:px-8 space-y-10">
          {data.categories.map((cat) => (
            <div key={cat.id} className="space-y-4">
              <h2 className="font-[family-name:var(--font-display-site)] text-2xl font-bold text-[var(--color-heading)]">
                {cat.title}
              </h2>
              <div className="space-y-3">
                {cat.items.map((item) => {
                  const isOpen = openId === item.id;
                  return (
                    <div
                      key={item.id}
                      className="rounded-xl bg-[var(--color-card)] border border-[var(--color-border)] overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenId(isOpen ? null : item.id)}
                        aria-expanded={isOpen}
                        className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
                      >
                        <span className="font-semibold text-sm sm:text-base text-[var(--color-heading)]">
                          {item.question}
                        </span>
                        <FiChevronDown
                          className={`w-5 h-5 text-[var(--color-primary)] shrink-0 transition-transform ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-5 pb-4 text-sm text-[var(--color-text)] leading-relaxed border-t border-[var(--color-border)] pt-3">
                          {item.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}

          <div className="rounded-2xl bg-[var(--color-primary-deep)] text-white p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h2 className="font-[family-name:var(--font-display-site)] text-xl font-bold">
                {data.ctaTitle}
              </h2>
              <p className="text-sm text-white/80 mt-1">{data.ctaSubtitle}</p>
            </div>
            <Link
              href={data.ctaHref}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[var(--color-accent)] hover:opacity-90 px-6 py-3 text-sm font-semibold text-white shrink-0 transition-opacity"
            >
              <span>{data.ctaLabel}</span>
              <FiArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

