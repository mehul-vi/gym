import AboutSection from "../components/AboutSection";
import ProgramsSection from "../components/ProgramsSection";
import TrainersSection from "../components/TrainersSection";
import MembershipSection from "../components/MembershipSection";
import GallerySection from "../components/GallerySection";
import ContactSection from "../components/ContactSection";
import { gymInfo, heroData } from "../data/gymData";

const Home = () => {
  const scrollToSection = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <main className="min-h-screen bg-[#08080A]">
      {/* Asymmetric Full-Bleed Editorial Hero */}
      <section
        id="home"
        className="relative flex min-h-[92vh] items-end overflow-hidden pt-24 pb-12 sm:min-h-screen sm:pb-16"
      >
        <div className="absolute inset-0">
          <img
            src={heroData.backgroundImage}
            alt="Training floor at ROCK XTREME FITNESS 2.0"
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#08080A] via-[#08080A]/65 to-[#08080A]/35" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#08080A]/85 via-transparent to-transparent" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-zinc-300">
                <span className="h-px w-8 bg-orange-500" aria-hidden="true" />
                <span>{heroData.locationTag}</span>
              </div>

              <h1 className="mt-5 font-display text-6xl font-bold uppercase leading-[0.88] tracking-tight text-white sm:text-7xl lg:text-[6.5rem]">
                {heroData.headlineLines[0]}
                <br />
                {heroData.headlineLines[1]}
                <br />
                <span className="text-orange-500">
                  {heroData.headlineLines[2]}
                </span>
              </h1>
            </div>

            <div className="lg:col-span-5 lg:pb-2">
              <p className="max-w-md text-sm leading-relaxed text-zinc-300 sm:text-base">
                {heroData.description}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <a
                  href="#membership"
                  onClick={(e) => scrollToSection(e, "membership")}
                  className="bg-orange-500 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#08080A] transition-colors hover:bg-orange-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
                >
                  Join Now
                </a>
                <a
                  href="#programs"
                  onClick={(e) => scrollToSection(e, "programs")}
                  className="border border-white/30 bg-black/30 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:border-orange-500 hover:text-orange-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
                >
                  Explore Programs
                </a>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/15 pt-4 text-xs tracking-wider tabular-nums text-zinc-400">
                <span className="uppercase text-zinc-500">Desk</span>
                {gymInfo.phones.map((phone) => (
                  <a
                    key={phone.raw}
                    href={phone.tel}
                    className="text-zinc-200 transition-colors hover:text-orange-500"
                  >
                    {phone.raw}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <AboutSection />
      <ProgramsSection />
      <TrainersSection />
      <MembershipSection />
      <GallerySection />
      <ContactSection />
    </main>
  );
};

export default Home;
