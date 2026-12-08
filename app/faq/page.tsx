import rawData from '@/data/templates.json';
import { EducationTemplateData } from '@/types/templates.types';
import { FaqPageContent } from '@/components/sections/FaqPageContent';

export default function FaqPage() {
  const data = rawData as EducationTemplateData;
  const sections = data.categories.Education.sections;

  return <FaqPageContent data={sections.FaqPage.variants.EducationFaqPage} />;
}

