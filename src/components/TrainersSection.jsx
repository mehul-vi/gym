import { trainers } from "../data/gymData";

const TrainersSection = () => {
  return (
    <section
      id="trainers"
      className="scroll-mt-20 border-t border-white/10 bg-[#121215] py-20 text-zinc-100 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-6 border-b border-white/10 pb-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-orange-500">
              Coaching Roster
            </p>
            <h2 className="mt-3 font-display text-4xl font-bold uppercase leading-none tracking-tight sm:text-5xl">
              Floor Trainers &amp; Specialists
            </h2>
          </div>

          <p className="text-xs leading-relaxed text-zinc-400 lg:col-span-5 lg:text-right">
            Trainer names, portraits, and certifications below are editable
            placeholders pending confirmation from ROCK XTREME FITNESS 2.0
            management.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {trainers.map((trainer, index) => (
            <article
              key={trainer.id}
              className={`group ${index % 2 === 1 ? "lg:mt-10" : ""}`}
            >
              <div className="overflow-hidden bg-zinc-900">
                <img
                  src={trainer.image_url}
                  alt={`${trainer.specialization} coach placeholder`}
                  loading="lazy"
                  className="aspect-[3/4] w-full object-cover object-top grayscale transition-all duration-500 group-hover:scale-[1.03] group-hover:grayscale-0"
                />
              </div>

              <div className="mt-4 border-t border-white/15 pt-4">
                <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.16em]">
                  <span className="text-orange-500">
                    {trainer.slot} — {trainer.specialization}
                  </span>
                </div>

                <h3 className="mt-2 font-display text-xl font-bold uppercase text-white">
                  {trainer.name}
                </h3>

                <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                  {trainer.bio}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrainersSection;
