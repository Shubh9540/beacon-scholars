import rawData from '@/data/templates.json';
import { EducationTemplateData } from '@/types/templates.types';
import { LibraryPageContent } from '@/components/sections/LibraryPageContent';

export default function LibraryPage() {
  const data = rawData as EducationTemplateData;
  const sections = data.categories.Education.sections;

  return <LibraryPageContent data={sections.LibraryPage.variants.EducationLibraryPage} />;
}

