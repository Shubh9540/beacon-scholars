import type { Metadata } from 'next';
import type { CSSProperties } from 'react';
import rawData from '@/data/templates.json';
import { EducationTemplateData } from '@/types/templates.types';
import { Header } from '@/components/common/Header';
import { Footer } from '@/components/common/Footer';
import './globals.css';

export const metadata: Metadata = {
  title: 'Beacon Scholars — Mentored Undergraduate & Career Education',
  description:
    'Beacon Scholars offers small-group mentoring, practical workshops, and accredited undergraduate and career-focused programs across economics, design, health, and media.',
  icons: {
    icon: '/main logo/logo.webp',
  },
};

function buildGoogleFontsUrl(bodyFont: string, displayFont: string): string {
  const body = encodeURIComponent(bodyFont);
  const display = encodeURIComponent(displayFont);
  return `https://fonts.googleapis.com/css2?family=${display}:ital,wght@0,400;0,500;0,600;0,700;1,400&family=${body}:wght@400;500;600;700&display=swap`;
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const data = rawData as EducationTemplateData;
  const sections = data.categories.Education.sections;
  const bodyFont = data.common.theme.fontFamily;
  const displayFont = data.common.theme.displayFontFamily;
  const googleFontsHref = buildGoogleFontsUrl(bodyFont, displayFont);

  const fontStyle = {
    '--font-site': `'${bodyFont}', system-ui, sans-serif`,
    '--font-display-site': `'${displayFont}', system-ui, sans-serif`,
    fontFamily: `'${bodyFont}', system-ui, sans-serif`,
  } as CSSProperties;

  return (
    <html lang="en" className="scroll-smooth overflow-x-clip w-full relative">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href={googleFontsHref} />
      </head>
      <body style={fontStyle} className="antialiased overflow-x-clip w-full relative">
        <Header data={sections.Header.variants.EducationHeader} />
        <div className="pt-24 lg:pt-28">{children}</div>
        <Footer data={data.common.Footer} />
      </body>
    </html>
  );
}
