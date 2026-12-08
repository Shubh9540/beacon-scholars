import { FiClock, FiPhoneCall, FiMapPin } from 'react-icons/fi';
import { ContactPageData, FooterData } from '@/types/templates.types';
import { PageBanner } from '@/components/common/PageBanner';

interface ContactPageContentProps {
  data?: ContactPageData;
  footerData?: FooterData;
}

export function ContactPageContent({ data, footerData }: ContactPageContentProps) {
  if (!data || !footerData) return null;

  return (
    <>
      <PageBanner data={data.banner} />

      <section className="w-full py-8 lg:py-12 bg-[var(--color-bg-main)] overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-soft)] p-6">
              <FiMapPin className="w-6 h-6 text-[var(--color-primary)] mb-3" />
              <h2 className="text-lg font-bold text-[var(--color-heading)]">
                {footerData.addressTitle}
              </h2>
              <p className="mt-2 text-sm text-[var(--color-text)]">{footerData.address}</p>
            </div>

            <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-soft)] p-6">
              <FiPhoneCall className="w-6 h-6 text-[var(--color-primary)] mb-3" />
              <h2 className="text-lg font-bold text-[var(--color-heading)]">
                {data.helplineTitle}
              </h2>
              <p className="mt-2 text-sm font-semibold text-[var(--color-primary)]">
                {footerData.phone}
              </p>
              <p className="mt-1 text-xs text-[var(--color-text-muted)]">{data.helplineNote}</p>
            </div>

            <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-soft)] p-6">
              <FiClock className="w-6 h-6 text-[var(--color-primary)] mb-3" />
              <h2 className="text-lg font-bold text-[var(--color-heading)]">
                {data.officeHoursTitle}
              </h2>
              <p className="mt-2 text-sm text-[var(--color-text)]">{data.officeHours}</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

