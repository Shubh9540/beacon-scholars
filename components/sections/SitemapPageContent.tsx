import Link from 'next/link';
import { FiArrowRight } from 'react-icons/fi';
import { PageBanner } from '@/components/common/PageBanner';
import { SitemapPageData } from '@/types/templates.types';

interface SitemapPageContentProps {
  data?: SitemapPageData;
}

export function SitemapPageContent({ data }: SitemapPageContentProps) {
  if (!data) return null;

  return (
    <main className="min-h-screen w-full bg-[var(--color-bg-main)] overflow-x-clip">
      <PageBanner data={data.banner} />

      <section className="w-full py-10 lg:py-14">
        <div className="max-w-[1280px] mx-auto px-4 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {data.groups.map((group) => (
            <div
              key={group.id}
              className="h-full rounded-2xl bg-[var(--color-card)] border border-[var(--color-border)] border-t-4 border-t-[var(--color-primary)] p-6 shadow-sm flex flex-col"
            >
              <div className="pb-3 mb-2 border-b border-[var(--color-border)]">
                <h2 className="font-[family-name:var(--font-display-site)] text-lg font-bold text-[var(--color-heading)]">
                  {group.title}
                </h2>
              </div>

              <ul className="divide-y divide-[var(--color-border)] flex-1">
                {group.links.map((link) => (
                  <li key={link.id}>
                    <Link
                      href={link.href}
                      className="py-2.5 flex items-center justify-between gap-2 text-sm text-[var(--color-text)] hover:text-[var(--color-primary)] transition-colors group"
                    >
                      <span>{link.label}</span>
                      <FiArrowRight className="w-3.5 h-3.5 text-[var(--color-accent)] shrink-0 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
