import Image from 'next/image';
import Link from 'next/link';
import { FiArrowRight } from 'react-icons/fi';
import { FaChalkboardTeacher } from 'react-icons/fa';
import { TeamData } from '@/types/templates.types';

interface TeamProps {
  data?: TeamData;
  showCta?: boolean;
}

export function Team({ data, showCta = true }: TeamProps) {
  if (!data) return null;

  return (
    <section
      id="team"
      className="w-full py-10 lg:py-14 bg-[var(--color-bg-main)] overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 lg:mb-10 pb-6 border-b border-[var(--color-border)]">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[var(--color-primary)] mb-2">
              <FaChalkboardTeacher className="w-3.5 h-3.5 text-[var(--color-accent)] shrink-0" />
              <span>{data.eyebrow}</span>
            </span>
            <h2 className="font-[family-name:var(--font-display-site)] text-2xl sm:text-3xl lg:text-4xl font-bold text-[var(--color-heading)] leading-snug">
              {data.titleWhite}{' '}
              <span className="text-[var(--color-accent)]">{data.titleAccent}</span>
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[var(--color-text)]">{data.subtitle}</p>
          </div>

          {showCta && (
            <Link
              href={data.ctaHref}
              className="inline-flex items-center gap-2 rounded-lg border border-[var(--color-primary)] text-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-white px-5 py-2.5 text-sm font-semibold transition-colors shrink-0 w-fit"
            >
              <span>{data.ctaLabel}</span>
              <FiArrowRight className="w-4 h-4" />
            </Link>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {data.members.map((member) => (
            <Link
              key={member.id}
              href={`/faculty/${member.id}`}
              className="group rounded-2xl border border-[var(--color-border)] hover:border-[var(--color-primary)] bg-[var(--color-card)] p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center gap-5 shadow-sm hover:shadow-md transition-all"
            >
              <div className="relative w-24 h-24 sm:w-32 sm:h-32 rounded-2xl overflow-hidden shrink-0 bg-[var(--color-bg-soft)] border border-[var(--color-border)]">
                <Image
                  src={member.image}
                  alt={member.alt}
                  fill
                  unoptimized
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="flex-1 min-w-0">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--color-accent)]">
                  {member.department}
                </span>
                <h3 className="font-[family-name:var(--font-display-site)] text-lg sm:text-xl font-bold text-[var(--color-heading)] group-hover:text-[var(--color-primary)] transition-colors mt-0.5">
                  {member.name}
                </h3>
                <p className="text-sm font-medium text-[var(--color-primary)] mt-0.5">
                  {member.role}
                </p>
                <p className="text-xs text-[var(--color-text-muted)] mt-1">
                  {member.qualification} • {member.experience}
                </p>
                <div className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--color-heading)] group-hover:text-[var(--color-accent)] transition-colors">
                  <span>{data.detailLinkLabel}</span>
                  <FiArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
