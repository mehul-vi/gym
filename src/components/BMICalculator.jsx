import { useState } from "react";

const BMICalculator = () => {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [bmi, setBmi] = useState(null);
  const [category, setCategory] = useState("");
  const [error, setError] = useState("");

  const calculateBMI = (e) => {
    e.preventDefault();
    const h = Number(height);
    const w = Number(weight);

    if (!h || h < 100 || h > 250 || !w || w < 30 || w > 250) {
      setError("Enter a valid height (100–250 cm) and weight (30–250 kg).");
      return;
    }

    setError("");
    const heightInMeters = h / 100;
    const bmiValue = Number((w / (heightInMeters * heightInMeters)).toFixed(1));
    setBmi(bmiValue);

    if (bmiValue < 18.5) {
      setCategory("Underweight");
    } else if (bmiValue < 25) {
      setCategory("Normal weight");
    } else if (bmiValue < 30) {
      setCategory("Overweight");
    } else {
      setCategory("Obese");
    }
  };

  const getCategoryColor = () => {
    if (category === "Underweight") return "text-sky-400";
    if (category === "Normal weight") return "text-emerald-400";
    if (category === "Overweight") return "text-amber-400";
    if (category === "Obese") return "text-red-400";
    return "text-zinc-400";
  };

  return (
    <section className="border-t border-white/10 bg-[#121215] py-16 text-zinc-100">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-orange-500">
              Baseline Check
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold uppercase leading-none tracking-tight sm:text-4xl">
              BMI Calculator
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
              Use this quick height-to-weight reference before selecting a
              strength, fat-loss, or conditioning plan.
            </p>
          </div>

          <div className="lg:col-span-7">
            <form onSubmit={calculateBMI} noValidate className="space-y-5">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="bmi-height"
                    className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-zinc-400"
                  >
                    Height (cm)
                  </label>
                  <input
                    id="bmi-height"
                    type="number"
                    min="100"
                    max="250"
                    value={height}
                    onChange={(e) => setHeight(e.target.value)}
                    placeholder="172"
                    className="mt-1.5 w-full border-b border-zinc-700 bg-transparent py-2.5 text-sm text-white placeholder-zinc-600 focus:border-orange-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="bmi-weight"
                    className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-zinc-400"
                  >
                    Weight (kg)
                  </label>
                  <input
                    id="bmi-weight"
                    type="number"
                    min="30"
                    max="250"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    placeholder="70"
                    className="mt-1.5 w-full border-b border-zinc-700 bg-transparent py-2.5 text-sm text-white placeholder-zinc-600 focus:border-orange-500 focus:outline-none"
                  />
                </div>
              </div>

              {error && <p className="text-xs text-red-400">{error}</p>}

              <button
                type="submit"
                className="bg-orange-500 px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#08080A] transition-colors hover:bg-orange-400"
              >
                Calculate BMI
              </button>
            </form>

            {bmi !== null && (
              <div className="mt-8 flex flex-wrap items-baseline justify-between gap-4 border-t border-white/10 pt-5">
                <div>
                  <span className="text-xs uppercase tracking-[0.16em] text-zinc-500">
                    Estimated BMI
                  </span>
                  <p className="mt-1 font-display text-4xl font-bold tabular-nums text-orange-500">
                    {bmi}
                  </p>
                </div>
                <p className={`text-base font-semibold ${getCategoryColor()}`}>
                  {category}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BMICalculator;
