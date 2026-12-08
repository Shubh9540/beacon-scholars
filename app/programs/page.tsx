import rawData from '@/data/templates.json';
import { EducationTemplateData } from '@/types/templates.types';
import { ProgramsPageContent } from '@/components/sections/ProgramsPageContent';
import { Contact } from '@/components/sections/Contact';

export default function ProgramsPage() {
  const data = rawData as EducationTemplateData;
  const sections = data.categories.Education.sections;

  return (
    <main className="flex min-h-screen w-full min-w-0 flex-col overflow-x-clip bg-[var(--color-bg-main)]">
      <ProgramsPageContent
        pageData={sections.ProgramsPage.variants.EducationProgramsPage}
        servicesData={sections.Services.variants.EducationServices}
      />
      <Contact data={sections.Contact.variants.EducationContact} />
    </main>
  );
}

