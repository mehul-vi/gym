const nutritionGuides = [
  {
    index: "01",
    title: "Fat Loss Focus",
    calories: "Moderate Deficit",
    description:
      "High-protein, fiber-rich home meals for steady fat loss without crash dieting.",
  },
  {
    index: "02",
    title: "Muscle Gain Focus",
    calories: "Controlled Surplus",
    description:
      "Consistent protein intake paired with complex carbs to support heavy strength sessions.",
  },
  {
    index: "03",
    title: "Maintenance & Energy",
    calories: "Balanced Intake",
    description:
      "Everyday whole-food Indian meals structured around recovery and energy.",
  },
  {
    index: "04",
    title: "Vegetarian Friendly",
    calories: "Goal-Adjusted",
    description:
      "Practical protein pairings built around dal, paneer, soya, curd, and sprouts.",
  },
];

const DietPlans = () => {
  return (
    <section className="bg-[#F3F1EC] py-20 text-[#08080A]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="border-b border-[#08080A]/15 pb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-orange-600">
            Nutrition Basics
          </p>
          <h2 className="mt-3 font-display text-4xl font-bold uppercase leading-none tracking-tight sm:text-5xl">
            Everyday Meal Frameworks
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {nutritionGuides.map((plan) => (
            <div
              key={plan.title}
              className="border-t border-[#08080A]/25 pt-5"
            >
              <span className="font-display text-xs font-bold tracking-widest text-orange-600">
                {plan.index} / {plan.calories}
              </span>
              <h3 className="mt-2 font-display text-2xl font-bold uppercase text-[#08080A]">
                {plan.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-700">
                {plan.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DietPlans;
