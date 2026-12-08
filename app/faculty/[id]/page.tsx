import rawData from '@/data/templates.json';
import { EducationTemplateData } from '@/types/templates.types';
import { FacultyDetailContent } from '@/components/sections/FacultyDetailContent';

export default async function FacultyDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const data = rawData as EducationTemplateData;
  const sections = data.categories.Education.sections;
  const members = sections.Team.variants.EducationTeam.members;
  const member = members.find((item) => item.id === id);

  return (
    <FacultyDetailContent
      member={member}
      pageData={sections.FacultyPage.variants.EducationFacultyPage}
    />
  );
}

