import rawData from '@/data/templates.json';
import { EducationTemplateData } from '@/types/templates.types';
import { AboutPageContent } from '@/components/sections/AboutPageContent';
import { AboutUs } from '@/components/sections/AboutUs';
import { Counter } from '@/components/sections/Counter';

export default function AboutPage() {
  const data = rawData as EducationTemplateData;
  const sections = data.categories.Education.sections;

  return (
    <main className="flex min-h-screen w-full min-w-0 flex-col overflow-x-clip bg-[var(--color-bg-main)]">
      <AboutPageContent data={sections.AboutPage.variants.EducationAboutPage} />
      <AboutUs data={sections.AboutUs.variants.EducationAboutUs} showCta={false} />
      <Counter data={sections.Counter.variants.EducationCounter} />
    </main>
  );
}

