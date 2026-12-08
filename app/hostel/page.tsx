import rawData from '@/data/templates.json';
import { EducationTemplateData } from '@/types/templates.types';
import { HostelPageContent } from '@/components/sections/HostelPageContent';

export default function HostelPage() {
  const data = rawData as EducationTemplateData;
  const sections = data.categories.Education.sections;

  return <HostelPageContent data={sections.HostelPage.variants.EducationHostelPage} />;
}

