import rawData from '@/data/templates.json';
import { EducationTemplateData } from '@/types/templates.types';
import { ScholarshipsPageContent } from '@/components/sections/ScholarshipsPageContent';

export default function ScholarshipsPage() {
  const data = rawData as EducationTemplateData;
  const sections = data.categories.Education.sections;

  return <ScholarshipsPageContent data={sections.ScholarshipsPage.variants.EducationScholarshipsPage} />;
}

