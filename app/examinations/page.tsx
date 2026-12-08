import rawData from '@/data/templates.json';
import { EducationTemplateData } from '@/types/templates.types';
import { ExaminationsPageContent } from '@/components/sections/ExaminationsPageContent';

export default function ExaminationsPage() {
  const data = rawData as EducationTemplateData;
  const sections = data.categories.Education.sections;

  return <ExaminationsPageContent data={sections.ExaminationsPage.variants.EducationExaminationsPage} />;
}

