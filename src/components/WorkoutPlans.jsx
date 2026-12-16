import { Link } from "react-router-dom";

const workoutTracks = [
  {
    index: "01",
    title: "Beginner Foundation",
    duration: "4 Weeks",
    description:
      "Movement mechanics, machine setup, and balanced full-body conditioning.",
    workouts: [
      "Full-body training 3x/week",
      "Compound lift fundamentals",
      "Light cardio & mobility",
    ],
  },
  {
    index: "02",
    title: "Fat Loss & Conditioning",
    duration: "8 Weeks",
    description:
      "Circuit blocks and cardio intervals paced for sustainable calorie burn.",
    workouts: [
      "Interval training 4x/week",
      "Resistance circuits",
      "Treadmill & cycle work",
    ],
  },
  {
    index: "03",
    title: "Hypertrophy & Strength",
    duration: "12 Weeks",
    description:
      "Progressive overload splits focused on lean muscle mass and barbell lifts.",
    workouts: [
      "Push-pull-legs split",
      "Tracked load progression",
      "Heavy compound movements",
    ],
  },
  {
    index: "04",
    title: "Athletic Stamina",
    duration: "10 Weeks",
    description:
      "Work capacity, agility, and core strength for everyday physical output.",
    workouts: [
      "Explosive conditioning drills",
      "Core stability blocks",
      "Active recovery mobility",
    ],
  },
];

const WorkoutPlans = () => {
  return (
    <section className="border-t border-white/10 bg-[#121215] py-20 text-zinc-100">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-orange-500">
              Training Structures
            </p>
            <h2 className="mt-3 font-display text-4xl font-bold uppercase leading-none tracking-tight sm:text-5xl">
              Sample Workout Splits
            </h2>
          </div>
          <Link
            to="/#membership"
            className="text-xs font-semibold uppercase tracking-[0.16em] text-orange-500 hover:text-orange-400"
          >
            Enquire at Gym Desk →
          </Link>
        </div>

        <div className="divide-y divide-white/10">
          {workoutTracks.map((plan) => (
            <div
              key={plan.title}
              className="grid grid-cols-1 gap-4 py-7 md:grid-cols-12 md:items-baseline"
            >
              <div className="md:col-span-4">
                <span className="font-display text-xs font-bold tracking-widest text-orange-500">
                  {plan.index} / {plan.duration}
                </span>
                <h3 className="mt-1 font-display text-2xl font-bold uppercase text-white">
                  {plan.title}
                </h3>
              </div>
              <p className="text-sm text-zinc-400 md:col-span-4">
                {plan.description}
              </p>
              <ul className="space-y-1 text-xs text-zinc-300 md:col-span-4">
                {plan.workouts.map((item) => (
                  <li key={item}>— {item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WorkoutPlans;
