import rawData from '@/data/templates.json';
import { EducationTemplateData } from '@/types/templates.types';
import { CampusPageContent } from '@/components/sections/CampusPageContent';
import { VideoShowcase } from '@/components/sections/VideoShowcase';
import { Gallery } from '@/components/sections/Gallery';

export default function CampusPage() {
  const data = rawData as EducationTemplateData;
  const sections = data.categories.Education.sections;

  return (
    <main className="flex min-h-screen w-full min-w-0 flex-col overflow-x-clip bg-[var(--color-bg-main)]">
      <CampusPageContent data={sections.CampusPage.variants.EducationCampusPage} />
      <VideoShowcase data={sections.VideoShowcase.variants.EducationVideoShowcase} />
      <Gallery data={sections.Gallery.variants.EducationGallery} />
    </main>
  );
}

