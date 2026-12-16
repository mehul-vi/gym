import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { getWhatsAppUrl, programs } from "../data/gymData";

const ProgramsSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeProgram = programs[activeIndex];

  return (
    <section
      id="programs"
      className="scroll-mt-20 bg-[#08080A] py-20 text-zinc-100 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-orange-500">
              Programs
            </p>
            <h2 className="mt-3 font-display text-4xl font-bold uppercase leading-none tracking-tight sm:text-5xl">
              Five Core Disciplines
            </h2>
          </div>
          <div className="flex flex-col items-start gap-2 md:items-end">
            <p className="max-w-md text-sm leading-relaxed text-zinc-400 md:text-right">
              Select a program to inspect training focus, floor equipment, and
              coaching structure.
            </p>
            <Link
              to="/programs"
              className="text-xs font-semibold uppercase tracking-[0.16em] text-orange-500 transition-colors hover:text-orange-400"
            >
              Sample Splits, Meal Guides &amp; BMI →
            </Link>
          </div>
        </div>

        {/* Interactive Split: Typographic Index + Sticky Editorial Visual */}
        <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="divide-y divide-white/10 lg:col-span-7">
            {programs.map((program, idx) => {
              const isActive = idx === activeIndex;
              return (
                <div key={program.id} className="py-5 sm:py-6">
                  <button
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    onMouseEnter={() => setActiveIndex(idx)}
                    aria-expanded={isActive}
                    className="group flex w-full items-baseline justify-between gap-4 text-left focus:outline-none"
                  >
                    <div className="flex items-baseline gap-4 sm:gap-6">
                      <span
                        className={`font-display text-sm font-bold tabular-nums transition-colors ${
                          isActive ? "text-orange-500" : "text-zinc-600"
                        }`}
                      >
                        {program.index}
                      </span>
                      <div>
                        <h3
                          className={`font-display text-2xl font-bold uppercase tracking-tight transition-colors sm:text-3xl ${
                            isActive
                              ? "text-white"
                              : "text-zinc-400 group-hover:text-zinc-200"
                          }`}
                        >
                          {program.title}
                        </h3>
                        <p className="mt-1 text-xs uppercase tracking-[0.14em] text-zinc-500">
                          {program.focus}
                        </p>
                      </div>
                    </div>

                    <ArrowRight
                      className={`h-5 w-5 shrink-0 transition-all ${
                        isActive
                          ? "translate-x-0 text-orange-500"
                          : "-translate-x-1 text-zinc-600 group-hover:text-zinc-300"
                      }`}
                    />
                  </button>

                  {isActive && (
                    <div className="mt-5 pl-8 sm:pl-11">
                      <p className="text-sm leading-relaxed text-zinc-300">
                        {program.description}
                      </p>
                      <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-xs text-zinc-400">
                        {program.details.map((detail) => (
                          <li key={detail} className="flex items-center gap-2">
                            <span className="h-1 w-1 bg-orange-500" />
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Mobile inline visual preview */}
                      <div className="mt-5 overflow-hidden lg:hidden">
                        <img
                          src={program.image}
                          alt={program.title}
                          loading="lazy"
                          className="h-56 w-full object-cover"
                        />
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Desktop Active Showcase Visual */}
          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-28">
              <div className="overflow-hidden bg-zinc-900">
                <img
                  key={activeProgram.id}
                  src={activeProgram.image}
                  alt={activeProgram.title}
                  className="h-[460px] w-full object-cover transition-opacity duration-300"
                />
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-orange-500">
                    {activeProgram.index} — {activeProgram.title}
                  </p>
                  <p className="mt-1 text-xs text-zinc-400">
                    {activeProgram.focus}
                  </p>
                </div>
                <a
                  href={getWhatsAppUrl(
                    undefined,
                    `Hi, I want to enquire about ${activeProgram.title} at ROCK XTREME FITNESS 2.0.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-200 transition-colors hover:text-orange-500"
                >
                  <span>Enquire</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProgramsSection;
