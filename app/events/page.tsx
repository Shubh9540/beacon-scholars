import rawData from '@/data/templates.json';
import { EducationTemplateData } from '@/types/templates.types';
import { EventsPageContent } from '@/components/sections/EventsPageContent';

export default function EventsPage() {
  const data = rawData as EducationTemplateData;
  const sections = data.categories.Education.sections;

  return <EventsPageContent data={sections.EventsPage.variants.EducationEventsPage} />;
}

