import rawData from '@/data/templates.json';
import { EducationTemplateData } from '@/types/templates.types';
import { PageBanner } from '@/components/common/PageBanner';
import { Team } from '@/components/sections/Team';
import { WhyChooseUs } from '@/components/sections/WhyChooseUs';

export default function FacultyPage() {
  const data = rawData as EducationTemplateData;
  const sections = data.categories.Education.sections;

  return (
    <main className="flex min-h-screen w-full min-w-0 flex-col overflow-x-clip bg-[var(--color-bg-main)]">
      <PageBanner data={sections.FacultyPage.variants.EducationFacultyPage.banner} />
      <Team data={sections.Team.variants.EducationTeam} showCta={false} />
      <WhyChooseUs data={sections.WhyChooseUs.variants.EducationWhyChooseUs} />
    </main>
  );
}

