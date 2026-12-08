import rawData from '@/data/templates.json';
import { EducationTemplateData } from '@/types/templates.types';
import { AffiliationsPageContent } from '@/components/sections/AffiliationsPageContent';
import { Affiliations } from '@/components/sections/Affiliations';
import { Faq } from '@/components/sections/Faq';

export default function AffiliationsPage() {
  const data = rawData as EducationTemplateData;
  const sections = data.categories.Education.sections;

  return (
    <main className="flex min-h-screen w-full min-w-0 flex-col overflow-x-clip bg-[var(--color-bg-main)]">
      <AffiliationsPageContent
        data={sections.AffiliationsPage.variants.EducationAffiliationsPage}
      />
      <Affiliations
        data={sections.Affiliations.variants.EducationAffiliations}
        showCta={false}
      />
      <Faq data={sections.Faq.variants.EducationFaq} />
    </main>
  );
}

