import Image from 'next/image';
import Link from 'next/link';
import { FiArrowLeft, FiArrowRight, FiBookOpen, FiClock, FiMail } from 'react-icons/fi';
import { PageBanner } from '@/components/common/PageBanner';
import { FacultyPageData, TeamMember } from '@/types/templates.types';

interface FacultyDetailContentProps {
  member?: TeamMember;
  pageData?: FacultyPageData;
}

export function FacultyDetailContent({ member, pageData }: FacultyDetailContentProps) {
  if (!pageData) return null;

  if (!member) {
    return (
      <main className="min-h-screen w-full bg-[var(--color-bg-main)] overflow-x-clip">
        <PageBanner data={pageData.banner} />
        <section className="w-full py-12">
          <div className="max-w-2xl mx-auto px-4 text-center space-y-4">
            <h2 className="font-[family-name:var(--font-display-site)] text-2xl sm:text-3xl font-bold text-[var(--color-heading)]">
              {pageData.notFoundTitle}
            </h2>
            <p className="text-sm sm:text-base text-[var(--color-text-muted)]">
              {pageData.notFoundSubtitle}
            </p>
            <Link
              href="/faculty"
              className="inline-flex items-center gap-2 rounded-lg bg-[var(--color-primary)] px-6 py-3 text-sm font-semibold text-white"
            >
              <FiArrowLeft className="w-4 h-4" />
              <span>{pageData.backToFacultyLabel}</span>
            </Link>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen w-full bg-[var(--color-bg-main)] overflow-x-clip">
      <PageBanner
        data={{
          eyebrow: member.department,
          title: member.name,
          titleAccent: member.role,
          subtitle: member.qualification,
          paths: [
            ...pageData.banner.paths,
            { id: `fac-${member.id}`, label: member.name },
          ],
        }}
      />

      <section className="w-full py-10 lg:py-14">
        <div className="max-w-[1100px] mx-auto px-4 lg:px-8 space-y-8">
          <Link
            href="/faculty"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-primary)] hover:underline"
          >
            <FiArrowLeft className="w-4 h-4" />
            <span>{pageData.backToFacultyLabel}</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 rounded-2xl bg-[var(--color-card)] border border-[var(--color-border)] p-6 shadow-sm space-y-5">
              <div className="relative w-full aspect-square rounded-xl overflow-hidden bg-[var(--color-bg-soft)]">
                <Image
                  src={member.image}
                  alt={member.alt}
                  fill
                  unoptimized
                  className="object-cover object-top"
                />
              </div>
              <div className="space-y-3 text-sm">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
                    {pageData.departmentLabel}
                  </p>
                  <p className="font-semibold text-[var(--color-heading)]">{member.department}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
                    {pageData.experienceLabel}
                  </p>
                  <p className="font-semibold text-[var(--color-heading)]">{member.experience}</p>
                </div>
                <div className="flex items-start gap-2.5 pt-2 border-t border-[var(--color-border)]">
                  <FiClock className="w-4 h-4 text-[var(--color-primary)] shrink-0 mt-1" />
                  <div>
                    <p className="text-xs font-semibold text-[var(--color-text-muted)]">
                      {pageData.officeHoursLabel}
                    </p>
                    <p className="text-sm text-[var(--color-heading)]">{member.officeHours}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <FiMail className="w-4 h-4 text-[var(--color-primary)] shrink-0 mt-1" />
                  <div>
                    <p className="text-xs font-semibold text-[var(--color-text-muted)]">
                      {pageData.emailLabel}
                    </p>
                    <a href={`mailto:${member.email}`} className="text-sm text-[var(--color-primary)] hover:underline">
                      {member.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-6">
              <div className="rounded-2xl bg-[var(--color-card)] border border-[var(--color-border)] p-6 sm:p-8 shadow-sm space-y-4">
                <h2 className="font-[family-name:var(--font-display-site)] text-2xl font-bold text-[var(--color-heading)]">
                  {member.name}
                </h2>
                <p className="text-base text-[var(--color-text)] leading-relaxed">{member.bio}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="rounded-2xl bg-[var(--color-card)] border border-[var(--color-border)] p-6 shadow-sm">
                  <h3 className="font-[family-name:var(--font-display-site)] text-lg font-bold text-[var(--color-heading)] mb-4">
                    {pageData.researchTitle}
                  </h3>
                  <ul className="space-y-2.5">
                    {member.researchInterests.map((item, idx) => (
                      <li key={`${member.id}-r-${idx}`} className="flex items-start gap-2.5 text-sm text-[var(--color-text)]">
                        <span className="w-2 h-2 rounded-full bg-[var(--color-accent)] shrink-0 mt-2" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl bg-[var(--color-card)] border border-[var(--color-border)] p-6 shadow-sm">
                  <h3 className="font-[family-name:var(--font-display-site)] text-lg font-bold text-[var(--color-heading)] mb-4">
                    {pageData.coursesTitle}
                  </h3>
                  <ul className="space-y-2.5">
                    {member.coursesTaught.map((course, idx) => (
                      <li key={`${member.id}-c-${idx}`} className="flex items-start gap-2.5 text-sm text-[var(--color-text)]">
                        <FiBookOpen className="w-4 h-4 text-[var(--color-primary)] shrink-0 mt-1" />
                        <span>{course}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <Link
                href={pageData.contactCtaHref}
                className="inline-flex items-center gap-2 rounded-lg bg-[var(--color-accent)] hover:opacity-90 px-6 py-3 text-sm font-semibold text-white transition-opacity"
              >
                <span>{pageData.contactCtaLabel}</span>
                <FiArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

