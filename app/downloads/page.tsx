import rawData from '@/data/templates.json';
import { EducationTemplateData } from '@/types/templates.types';
import { DownloadsPageContent } from '@/components/sections/DownloadsPageContent';

export default function DownloadsPage() {
  const data = rawData as EducationTemplateData;
  const sections = data.categories.Education.sections;

  return <DownloadsPageContent data={sections.DownloadsPage.variants.EducationDownloadsPage} />;
}

