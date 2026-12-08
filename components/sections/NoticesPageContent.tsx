import { FiBell, FiCalendar } from 'react-icons/fi';
import { PageBanner } from '@/components/common/PageBanner';
import { NoticesPageData } from '@/types/templates.types';

interface NoticesPageContentProps {
  data?: NoticesPageData;
}

export function NoticesPageContent({ data }: NoticesPageContentProps) {
  if (!data) return null;

  return (
    <main className="min-h-screen w-full bg-[var(--color-bg-main)] overflow-x-clip">
      <PageBanner data={data.banner} />

      <section className="w-full py-10 lg:py-14">
        <div className="max-w-4xl mx-auto px-4 lg:px-8 space-y-5">
          {data.notices.map((notice) => (
            <article
              key={notice.id}
              className={`rounded-2xl bg-[var(--color-card)] border p-6 shadow-sm space-y-2.5 ${
                notice.urgent
                  ? 'border-[var(--color-accent)]'
                  : 'border-[var(--color-border)]'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-primary-soft)] text-[var(--color-primary)] px-3 py-1 text-xs font-semibold">
                  <FiBell className="w-3.5 h-3.5" />
                  <span>{notice.category}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs text-[var(--color-text-muted)]">
                  <FiCalendar className="w-3.5 h-3.5" />
                  <span>{notice.date}</span>
                </span>
              </div>
              <h2 className="font-[family-name:var(--font-display-site)] text-lg sm:text-xl font-bold text-[var(--color-heading)]">
                {notice.title}
              </h2>
              <p className="text-sm text-[var(--color-text)] leading-relaxed">{notice.summary}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

