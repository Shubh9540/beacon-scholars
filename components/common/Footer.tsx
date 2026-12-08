import Image from 'next/image';
import Link from 'next/link';
import {
  FaMapMarkerAlt,
  FaEnvelope,
  FaPhoneAlt,
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaLinkedinIn,
} from 'react-icons/fa';
import { FooterData, SocialLinkItem } from '@/types/templates.types';

interface FooterProps {
  data?: FooterData;
}

function renderSocialIcon(platform: SocialLinkItem['platform']) {
  switch (platform) {
    case 'facebook':
      return <FaFacebookF className="w-4 h-4" />;
    case 'instagram':
      return <FaInstagram className="w-4 h-4" />;
    case 'youtube':
      return <FaYoutube className="w-4 h-4" />;
    case 'linkedin':
      return <FaLinkedinIn className="w-4 h-4" />;
  }
}

export function Footer({ data }: FooterProps) {
  if (!data) return null;

  return (
    <footer className="w-full bg-[var(--color-primary-deep)] border-t border-white/10 py-10 lg:py-14 overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/15">
          <div className="md:col-span-4 flex flex-col justify-between space-y-5">
            <Link href="/" className="inline-block w-fit">
              <Image
                src={data.logo}
                alt={data.logoAlt}
                width={380}
                height={90}
                unoptimized
                className="h-20 sm:h-24 lg:h-24 w-auto object-contain"
              />
            </Link>
            <p className="font-[family-name:var(--font-display-site)] text-xl sm:text-2xl font-bold leading-snug text-white">
              <span className="block">{data.taglineWhite}</span>
              <span className="block text-[var(--color-accent)] mt-1">{data.taglineAccent}</span>
            </p>
            <div className="flex items-center gap-3 pt-1">
              {data.socialLinks.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-10 h-10 rounded-full border border-white/30 hover:border-[var(--color-accent)] hover:bg-[var(--color-accent)] text-white flex items-center justify-center transition-colors"
                >
                  {renderSocialIcon(social.platform)}
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-2 md:border-l md:border-white/15 md:pl-6">
            <h3 className="text-base font-bold text-white mb-4">{data.quickLinksTitle}</h3>
            <ul className="space-y-2.5">
              {data.quickLinks.map((link) => (
                <li key={link.id}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/80 hover:text-[var(--color-accent)] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2 md:border-l md:border-white/15 md:pl-6">
            <h3 className="text-base font-bold text-white mb-4">{data.resourcesTitle}</h3>
            <ul className="space-y-2.5">
              {data.resourceLinks.map((link) => (
                <li key={link.id}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/80 hover:text-[var(--color-accent)] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 md:border-l md:border-white/15 md:pl-6 space-y-5">
            <div className="flex items-start gap-3.5">
              <FaMapMarkerAlt className="w-5 h-5 text-[var(--color-accent)] shrink-0 mt-1" />
              <div>
                <h3 className="text-sm font-bold text-white">{data.addressTitle}</h3>
                <p className="text-sm text-white/80 mt-1 leading-relaxed">{data.address}</p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <FaEnvelope className="w-5 h-5 text-[var(--color-accent)] shrink-0 mt-1" />
              <div>
                <h3 className="text-sm font-bold text-white">{data.emailTitle}</h3>
                <a
                  href={data.emailHref}
                  className="text-sm text-white/80 hover:text-white mt-1 inline-block transition-colors"
                >
                  {data.email}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <FaPhoneAlt className="w-5 h-5 text-[var(--color-accent)] shrink-0 mt-1" />
              <div>
                <h3 className="text-sm font-bold text-white">{data.phoneTitle}</h3>
                <a
                  href={data.phoneHref}
                  className="text-sm text-white/80 hover:text-white mt-1 inline-block transition-colors"
                >
                  {data.phone}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 text-center text-xs sm:text-sm text-white/80">
          <span>{data.copyrightPrefix} </span>
          <span className="text-[var(--color-accent)] font-semibold">{data.copyrightBrand}</span>
          <span> — {data.copyrightSuffix} </span>
          <span>{data.poweredByPrefix} </span>
          <a
            href={data.poweredByUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--color-accent)] hover:underline font-semibold transition-colors"
          >
            {data.poweredByLabel}
          </a>
        </div>
      </div>
    </footer>
  );
}
