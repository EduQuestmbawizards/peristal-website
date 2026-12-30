import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HeroSection } from './sections/HeroSection';
import { ProblemSection } from './sections/ProblemSection';
import { InnovationSection } from './sections/InnovationSection';
import { HowItWorksSection } from './sections/HowItWorksSection';
import { SimulationSection } from './sections/SimulationSection';
import { TeamSection } from './sections/TeamSection';
import { ValidationSection } from './sections/ValidationSection';
import { ImpactSection } from './sections/ImpactSection';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#102D46]">
      <Navbar />
      <main className="flex-1 pt-16">
        <HeroSection />
        <ProblemSection />
        <InnovationSection />
        <HowItWorksSection />
        <SimulationSection />
        <ValidationSection />
        <ImpactSection />
        <TeamSection />
      </main>
      <Footer />
    </div>
  );
}
