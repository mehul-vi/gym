import ProgramsSection from "../components/ProgramsSection";
import WorkoutPlans from "../components/WorkoutPlans";
import DietPlans from "../components/DietPlans";
import BMICalculator from "../components/BMICalculator";

const Facilities = () => {
  return (
    <main className="min-h-screen bg-[#08080A] pt-20">
      <ProgramsSection />
      <WorkoutPlans />
      <DietPlans />
      <BMICalculator />
    </main>
  );
};

export default Facilities;
