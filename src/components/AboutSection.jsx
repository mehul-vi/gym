import { ArrowRight } from "lucide-react";
import { aboutContent, gymInfo } from "../data/gymData";

const AboutSection = () => {
  return (
    <section
      id="about"
      className="scroll-mt-20 bg-[#F3F1EC] py-20 text-[#08080A] lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Top Editorial Spread */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-orange-600">
              {aboutContent.eyebrow}
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold uppercase leading-[0.98] tracking-tight text-[#08080A] sm:text-5xl">
              {aboutContent.headline}
            </h2>
          </div>

          <div className="lg:col-span-7 lg:pt-8">
            <div className="grid grid-cols-1 gap-6 text-sm leading-relaxed text-zinc-700 sm:grid-cols-2 sm:text-base">
              {aboutContent.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#08080A]/15 pt-5 text-xs uppercase tracking-[0.14em] text-zinc-600">
              <span>{gymInfo.address}</span>
              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 font-semibold text-[#08080A] transition-colors hover:text-orange-600"
              >
                <span>Visit The Floor</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Full-Width Editorial Photograph */}
        <figure className="mt-12 lg:mt-16">
          <div className="overflow-hidden bg-zinc-900">
            <img
              src={aboutContent.wideImage.src}
              alt={aboutContent.wideImage.alt}
              loading="lazy"
              className="h-64 w-full object-cover sm:h-96 lg:h-[460px]"
            />
          </div>
          <figcaption className="mt-3 flex items-center justify-between text-xs uppercase tracking-[0.16em] text-zinc-600">
            <span>{aboutContent.wideImage.caption}</span>
            <span className="hidden sm:inline">Utai, Chhattisgarh</span>
          </figcaption>
        </figure>

        {/* Three Rule-Separated Facility Standards (No Cards) */}
        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
          {aboutContent.standards.map((item) => (
            <div
              key={item.index}
              className="border-t border-[#08080A]/25 pt-5"
            >
              <span className="font-display text-sm font-bold tabular-nums tracking-widest text-orange-600">
                {item.index}
              </span>
              <h3 className="mt-2 font-display text-xl font-bold uppercase text-[#08080A]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-700">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
