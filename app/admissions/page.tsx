import rawData from '@/data/templates.json';
import { EducationTemplateData } from '@/types/templates.types';
import { AdmissionsPageContent } from '@/components/sections/AdmissionsPageContent';
import { Faq } from '@/components/sections/Faq';
import { Contact } from '@/components/sections/Contact';

export default function AdmissionsPage() {
  const data = rawData as EducationTemplateData;
  const sections = data.categories.Education.sections;

  return (
    <main className="flex min-h-screen w-full min-w-0 flex-col overflow-x-clip bg-[var(--color-bg-main)]">
      <AdmissionsPageContent
        data={sections.AdmissionsPage.variants.EducationAdmissionsPage}
      />
      <Faq data={sections.Faq.variants.EducationFaq} />
      <Contact data={sections.Contact.variants.EducationContact} />
    </main>
  );
}

