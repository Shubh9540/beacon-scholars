import type { ReactNode } from 'react';
import rawData from '@/data/templates.json';
import { EducationTemplateData } from '@/types/templates.types';
import { Hero } from '@/components/sections/Hero';
import { AboutUs } from '@/components/sections/AboutUs';
import { Journey } from '@/components/sections/Journey';
import { Affiliations } from '@/components/sections/Affiliations';
import { Services } from '@/components/sections/Services';
import { Testimonials } from '@/components/sections/Testimonials';
import { WhyChooseUs } from '@/components/sections/WhyChooseUs';
import { Counter } from '@/components/sections/Counter';
import { Team } from '@/components/sections/Team';
import { VideoShowcase } from '@/components/sections/VideoShowcase';
import { Gallery } from '@/components/sections/Gallery';
import { Blogs } from '@/components/sections/Blogs';
import { Faq } from '@/components/sections/Faq';
import { Contact } from '@/components/sections/Contact';

export default function Home() {
  const data = rawData as EducationTemplateData;
  const sections = data.categories.Education.sections;
  const order = data.pages.home.components;

  const sectionMap: Partial<Record<keyof typeof sections, ReactNode>> = {
    Hero: <Hero data={sections.Hero.variants.EducationHero} />,
    AboutUs: <AboutUs data={sections.AboutUs.variants.EducationAboutUs} />,
    Journey: <Journey data={sections.Journey.variants.EducationJourney} />,
    Affiliations: <Affiliations data={sections.Affiliations.variants.EducationAffiliations} />,
    Services: <Services data={sections.Services.variants.EducationServices} />,
    Testimonials: <Testimonials data={sections.Testimonials.variants.EducationTestimonials} />,
    WhyChooseUs: <WhyChooseUs data={sections.WhyChooseUs.variants.EducationWhyChooseUs} />,
    Counter: <Counter data={sections.Counter.variants.EducationCounter} />,
    Team: <Team data={sections.Team.variants.EducationTeam} />,
    VideoShowcase: (
      <VideoShowcase data={sections.VideoShowcase.variants.EducationVideoShowcase} />
    ),
    Gallery: <Gallery data={sections.Gallery.variants.EducationGallery} />,
    BlogPage: <Blogs data={sections.BlogPage.variants.EducationBlogPage} />,
    Faq: <Faq data={sections.Faq.variants.EducationFaq} />,
    Contact: <Contact data={sections.Contact.variants.EducationContact} />,
  };

  return (
    <main className="flex min-h-screen w-full min-w-0 flex-col overflow-x-clip bg-[var(--color-bg-main)]">
      {order.map((item, idx) => (
        <div key={`${item.key}-${idx}`}>{sectionMap[item.key]}</div>
      ))}
    </main>
  );
}
