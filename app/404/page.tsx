import rawData from '@/data/templates.json';
import { EducationTemplateData } from '@/types/templates.types';
import { NotFoundContent } from '@/components/sections/NotFoundContent';

export default function NotFoundRoutePage() {
  const data = rawData as EducationTemplateData;
  const sections = data.categories.Education.sections;

  return <NotFoundContent data={sections.NotFoundPage.variants.EducationNotFoundPage} />;
}

