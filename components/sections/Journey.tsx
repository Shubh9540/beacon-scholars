import { FiCompass, FiUsers, FiTool, FiBriefcase } from 'react-icons/fi';
import { JourneyData, JourneyStep } from '@/types/templates.types';

interface JourneyProps {
  data?: JourneyData;
}

function renderJourneyIcon(icon: JourneyStep['icon']) {
  switch (icon) {
    case 'admissions':
      return <FiCompass className="w-6 h-6" />;
    case 'mentorship':
      return <FiUsers className="w-6 h-6" />;
    case 'labs':
      return <FiTool className="w-6 h-6" />;
    case 'career':
      return <FiBriefcase className="w-6 h-6" />;
  }
}

export function Journey({ data }: JourneyProps) {
  if (!data) return null;

  return (
    <section className="w-full py-10 lg:py-14 bg-[var(--color-bg-soft)]">
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        <div className="max-w-2xl mb-8">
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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {data.steps.map((step) => (
            <article
              key={step.id}
              className="rounded-xl bg-[var(--color-card)] border border-[var(--color-border)] p-6 shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-[var(--color-primary-soft)] text-[var(--color-primary)] flex items-center justify-center">
                    {renderJourneyIcon(step.icon)}
                  </div>
                  <span className="font-[family-name:var(--font-display-site)] text-2xl font-bold text-[var(--color-border)]">
                    {step.stepNumber}
                  </span>
                </div>
                <h3 className="font-[family-name:var(--font-display-site)] text-lg font-bold text-[var(--color-heading)] mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-[var(--color-text)] leading-relaxed">
                  {step.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

