import rawData from '@/data/templates.json';
import { EducationTemplateData } from '@/types/templates.types';
import { LegalPageContent } from '@/components/sections/LegalPageContent';

export default function TermsPage() {
  const data = rawData as EducationTemplateData;
  const sections = data.categories.Education.sections;

  return <LegalPageContent data={sections.TermsPage.variants.EducationTermsPage} />;
}

