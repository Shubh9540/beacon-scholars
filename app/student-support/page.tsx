import rawData from '@/data/templates.json';
import { EducationTemplateData } from '@/types/templates.types';
import { StudentSupportPageContent } from '@/components/sections/StudentSupportPageContent';

export default function StudentSupportPage() {
  const data = rawData as EducationTemplateData;
  const sections = data.categories.Education.sections;

  return (
    <StudentSupportPageContent data={sections.StudentSupportPage.variants.EducationStudentSupportPage} />
  );
}

