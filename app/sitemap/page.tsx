import rawData from '@/data/templates.json';
import { EducationTemplateData } from '@/types/templates.types';
import { SitemapPageContent } from '@/components/sections/SitemapPageContent';

export default function SitemapPage() {
  const data = rawData as EducationTemplateData;
  const sections = data.categories.Education.sections;

  return <SitemapPageContent data={sections.SitemapPage.variants.EducationSitemapPage} />;
}

