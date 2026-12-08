import Link from 'next/link';
import { FiArrowRight, FiFileText } from 'react-icons/fi';
import { PageBanner } from '@/components/common/PageBanner';
import { DownloadsPageData } from '@/types/templates.types';

interface DownloadsPageContentProps {
  data?: DownloadsPageData;
}

export function DownloadsPageContent({ data }: DownloadsPageContentProps) {
  if (!data) return null;

  return (
    <main className="min-h-screen w-full bg-[var(--color-bg-main)] overflow-x-clip">
      <PageBanner data={data.banner} />

      <section className="w-full py-10 lg:py-14">
        <div className="max-w-[1280px] mx-auto px-4 lg:px-8 space-y-10">
          {data.categories.map((cat) => (
            <div key={cat.id} className="space-y-5">
              <h2 className="font-[family-name:var(--font-display-site)] text-2xl font-bold text-[var(--color-heading)]">
                {cat.title}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {cat.items.map((item) => (
                  <article
                    key={item.id}
                    className="rounded-2xl bg-[var(--color-card)] border border-[var(--color-border)] p-6 shadow-sm flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--color-primary)]">
                          <FiFileText className="w-4 h-4" />
                          {item.format}
                        </span>
                        <span className="text-xs text-[var(--color-text-muted)]">{item.size}</span>
                      </div>
                      <h3 className="font-[family-name:var(--font-display-site)] text-lg font-bold text-[var(--color-heading)]">
                        {item.title}
                      </h3>
                      <p className="text-sm text-[var(--color-text)] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-accent)] hover:underline"
                    >
                      <span>{item.actionLabel}</span>
                      <FiArrowRight className="w-4 h-4" />
                    </Link>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

