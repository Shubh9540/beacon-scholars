import rawData from '@/data/templates.json';
import { EducationTemplateData } from '@/types/templates.types';
import { PlacementsPageContent } from '@/components/sections/PlacementsPageContent';

export default function PlacementsPage() {
  const data = rawData as EducationTemplateData;
  const sections = data.categories.Education.sections;

  return <PlacementsPageContent data={sections.PlacementsPage.variants.EducationPlacementsPage} />;
}

