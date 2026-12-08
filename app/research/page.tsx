import rawData from '@/data/templates.json';
import { EducationTemplateData } from '@/types/templates.types';
import { ResearchPageContent } from '@/components/sections/ResearchPageContent';

export default function ResearchPage() {
  const data = rawData as EducationTemplateData;
  const sections = data.categories.Education.sections;

  return <ResearchPageContent data={sections.ResearchPage.variants.EducationResearchPage} />;
}

