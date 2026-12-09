import Image from 'next/image';
import { FiCheck } from 'react-icons/fi';
import { FaGraduationCap } from 'react-icons/fa';
import { WhyChooseUsData } from '@/types/templates.types';

interface WhyChooseUsProps {
  data?: WhyChooseUsData;
}

export function WhyChooseUs({ data }: WhyChooseUsProps) {
  if (!data) return null;

  return (
    <section
      id="why-choose-us"
      className="w-full py-10 lg:py-14 bg-[var(--color-primary-deep)] text-white overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <div className="lg:col-span-5 space-y-6">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#5eead4] mb-2">
              <FaGraduationCap className="w-3.5 h-3.5 text-[var(--color-accent)] shrink-0" />
              <span>{data.eyebrow}</span>
            </span>
            <h2 className="font-[family-name:var(--font-display-site)] text-2xl sm:text-3xl lg:text-4xl font-bold leading-snug text-white">
              <span>{data.titleWhite} </span>
              <span className="text-[var(--color-accent)]">{data.titleAccent}</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-white/80 leading-relaxed">
              {data.tagline}
            </p>
          </div>

          <div className="relative rounded-2xl overflow-hidden border-2 border-white/15 shadow-xl">
            <Image
              src={data.centerImage}
              alt={data.centerImageAlt}
              width={1000}
              height={720}
              unoptimized
              className="w-full h-56 sm:h-64 object-cover"
            />
          </div>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
            {data.bullets.map((bullet, idx) => (
              <li key={`wbu-${idx}`} className="flex items-start gap-2 text-xs sm:text-sm text-white/90">
                <FiCheck className="w-4 h-4 text-[#5eead4] shrink-0 mt-0.5" />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-7 divide-y divide-white/15 border-y border-white/15">
          {data.features.map((feat, idx) => (
            <div key={feat.id} className="py-5 sm:py-6 flex items-start gap-5">
              <span className="font-[family-name:var(--font-display-site)] text-2xl sm:text-3xl font-bold text-[var(--color-accent)] shrink-0 leading-none pt-1">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <div>
                <h3 className="font-[family-name:var(--font-display-site)] text-lg sm:text-xl font-bold text-white">
                  {feat.title}
                </h3>
                <p className="mt-1.5 text-sm text-white/80 leading-relaxed">
                  {feat.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
