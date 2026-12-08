import rawData from '@/data/templates.json';
import { EducationTemplateData } from '@/types/templates.types';
import { BlogPageContent } from '@/components/sections/BlogPageContent';

export default function BlogPage() {
  const data = rawData as EducationTemplateData;
  const sections = data.categories.Education.sections;

  return <BlogPageContent data={sections.BlogPage.variants.EducationBlogPage} />;
}

