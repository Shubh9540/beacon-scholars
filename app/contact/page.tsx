import rawData from '@/data/templates.json';
import { EducationTemplateData } from '@/types/templates.types';
import { ContactPageContent } from '@/components/sections/ContactPageContent';
import { Contact } from '@/components/sections/Contact';

export default function ContactPage() {
  const data = rawData as EducationTemplateData;
  const sections = data.categories.Education.sections;

  return (
    <main className="flex min-h-screen w-full min-w-0 flex-col overflow-x-clip bg-[var(--color-bg-main)]">
      <ContactPageContent
        data={sections.ContactPage.variants.EducationContactPage}
        footerData={data.common.Footer}
      />
      <Contact data={sections.Contact.variants.EducationContact} />
    </main>
  );
}

