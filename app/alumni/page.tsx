import rawData from '@/data/templates.json';
import { EducationTemplateData } from '@/types/templates.types';
import { AlumniPageContent } from '@/components/sections/AlumniPageContent';

export default function AlumniPage() {
  const data = rawData as EducationTemplateData;
  const sections = data.categories.Education.sections;

  return <AlumniPageContent data={sections.AlumniPage.variants.EducationAlumniPage} />;
}

