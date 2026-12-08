import rawData from '@/data/templates.json';
import { EducationTemplateData } from '@/types/templates.types';
import { BlogDetailContent } from '@/components/sections/BlogDetailContent';

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const data = rawData as EducationTemplateData;
  const blogData = data.categories.Education.sections.BlogPage.variants.EducationBlogPage;
  const post = blogData.posts.find((item) => item.id === id);

  return <BlogDetailContent post={post} pageData={blogData} />;
}

