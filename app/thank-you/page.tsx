import rawData from '@/data/templates.json';
import { EducationTemplateData } from '@/types/templates.types';
import { ThankYouContent } from '@/components/sections/ThankYouContent';

export default function ThankYouPage() {
  const data = rawData as EducationTemplateData;
  const sections = data.categories.Education.sections;

  return <ThankYouContent data={sections.ThankYouPage.variants.EducationThankYouPage} />;
}

