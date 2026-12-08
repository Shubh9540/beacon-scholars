import rawData from '@/data/templates.json';
import { EducationTemplateData } from '@/types/templates.types';
import { ProgramDetailContent } from '@/components/sections/ProgramDetailContent';
import { Contact } from '@/components/sections/Contact';

export default async function ProgramDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const data = rawData as EducationTemplateData;
  const sections = data.categories.Education.sections;
  const program = sections.Services.variants.EducationServices.items.find(
    (item) => item.id === id
  );

  return (
    <main className="flex min-h-screen w-full min-w-0 flex-col overflow-x-clip bg-[var(--color-bg-main)]">
      <ProgramDetailContent
        program={program}
        pageData={sections.ProgramsPage.variants.EducationProgramsPage}
      />
      <Contact data={sections.Contact.variants.EducationContact} />
    </main>
  );
}

