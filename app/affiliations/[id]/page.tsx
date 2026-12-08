import rawData from '@/data/templates.json';
import { EducationTemplateData } from '@/types/templates.types';
import { AffiliationDetailContent } from '@/components/sections/AffiliationDetailContent';

export default async function AffiliationDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const data = rawData as EducationTemplateData;
  const sections = data.categories.Education.sections;
  const partners = sections.Affiliations.variants.EducationAffiliations.partners;
  const partner = partners.find((item) => item.id === id);

  return (
    <AffiliationDetailContent
      partner={partner}
      pageData={sections.AffiliationsPage.variants.EducationAffiliationsPage}
    />
  );
}

