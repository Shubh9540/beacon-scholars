import { FiCalendar, FiClock, FiMapPin } from 'react-icons/fi';
import { PageBanner } from '@/components/common/PageBanner';
import { EventsPageData } from '@/types/templates.types';

interface EventsPageContentProps {
  data?: EventsPageData;
}

export function EventsPageContent({ data }: EventsPageContentProps) {
  if (!data) return null;

  return (
    <main className="min-h-screen w-full bg-[var(--color-bg-main)] overflow-x-clip">
      <PageBanner data={data.banner} />

      <section className="w-full py-10 lg:py-14">
        <div className="max-w-[1280px] mx-auto px-4 lg:px-8 space-y-8">
          <h2 className="font-[family-name:var(--font-display-site)] text-2xl sm:text-3xl font-bold text-[var(--color-heading)]">
            {data.upcomingTitle}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {data.events.map((evt) => (
              <article
                key={evt.id}
                className="rounded-2xl bg-[var(--color-card)] border border-[var(--color-border)] p-6 shadow-sm space-y-3"
              >
                <span className="inline-block rounded-full bg-[var(--color-primary-soft)] text-[var(--color-primary)] px-3 py-1 text-xs font-semibold">
                  {evt.category}
                </span>
                <h3 className="font-[family-name:var(--font-display-site)] text-xl font-bold text-[var(--color-heading)]">
                  {evt.title}
                </h3>
                <p className="text-sm text-[var(--color-text)] leading-relaxed">
                  {evt.description}
                </p>
                <div className="pt-3 border-t border-[var(--color-border)] flex flex-wrap gap-4 text-xs text-[var(--color-text-muted)]">
                  <span className="inline-flex items-center gap-1.5">
                    <FiCalendar className="w-3.5 h-3.5 text-[var(--color-accent)]" />
                    {evt.date}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <FiClock className="w-3.5 h-3.5 text-[var(--color-accent)]" />
                    {evt.time}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <FiMapPin className="w-3.5 h-3.5 text-[var(--color-accent)]" />
                    {evt.location}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

