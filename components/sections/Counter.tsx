import { CounterData } from '@/types/templates.types';

interface CounterProps {
  data?: CounterData;
}

export function Counter({ data }: CounterProps) {
  if (!data) return null;

  return (
    <section className="w-full py-8 lg:py-10 bg-[var(--color-bg-soft)] border-b border-[var(--color-border)] overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[var(--color-border)]">
          {data.stats.map((stat) => (
            <div key={stat.id} className="px-4 py-5 lg:py-3 text-center">
              <p className="font-[family-name:var(--font-display-site)] text-3xl sm:text-4xl lg:text-5xl font-bold text-[var(--color-primary)]">
                {stat.value}
              </p>
              <p className="text-xs sm:text-sm font-medium text-[var(--color-text)] mt-2">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
