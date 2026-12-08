import rawData from '@/data/templates.json';
import { EducationTemplateData } from '@/types/templates.types';
import { NoticesPageContent } from '@/components/sections/NoticesPageContent';

export default function NoticesPage() {
  const data = rawData as EducationTemplateData;
  const sections = data.categories.Education.sections;

  return <NoticesPageContent data={sections.NoticesPage.variants.EducationNoticesPage} />;
}

