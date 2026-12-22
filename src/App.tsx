import React, { useState } from 'react';
import { Header } from './components/Header/Header.tsx';
import { Footer } from './components/Footer/Footer.tsx';
import { FAQ } from './components/FAQ/FAQ.tsx';
import { QuickActions } from './components/QuickActions/QuickActions.tsx';
import { EnquiryPopup } from './components/EnquiryPopup/EnquiryPopup.tsx';
import { Home } from './pages/Home/Home.tsx';
import { About } from './pages/About/About.tsx';
import { Services } from './pages/Services/Services.tsx';
import { Projects } from './pages/Projects/Projects.tsx';
import { ProjectItem } from './pages/Projects/Projects';
import { Pricing } from './pages/Pricing/Pricing.tsx';
import { EstimatePayload } from './pages/Pricing/Pricing';
import { Areas } from './pages/Areas/Areas.tsx';
import { Contact } from './pages/Contact/Contact.tsx';
import { useScrollProgress, useScrollRevealObserver } from './utils/scrollAnimation';

export const App: React.FC = () => {
  const [selectedPlan, setSelectedPlan] = useState<string>('Standard Build');
  const [prefilledDetails, setPrefilledDetails] = useState<string>('');
  const scrollProgress = useScrollProgress();
  useScrollRevealObserver();

  const handleApplyEstimate = (estimate: EstimatePayload) => {
    setSelectedPlan(estimate.planName);
    setPrefilledDetails(estimate.summary);
  };

  const handleRequestSimilarProject = (project: ProjectItem) => {
    if (project.category === 'Renovation') {
      setSelectedPlan('Renovation / Custom Consultation');
    }
    setPrefilledDetails(
      `Interested in a build similar to "${project.title}" (${project.category}, ${project.area} in ${project.location}).`
    );
  };

  return (
    <div className="app-shell">
      <div className="scroll-progress-track" aria-hidden="true">
        <div
          className="scroll-progress-fill"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      <Header />

      <main>
        <Home scrollProgress={scrollProgress} />
        <About />
        <Services />
        <Projects onRequestSimilar={handleRequestSimilarProject} />
        <Pricing
          selectedPlan={selectedPlan}
          onSelectPlan={setSelectedPlan}
          onApplyEstimate={handleApplyEstimate}
        />
        <Areas />
        <FAQ />
        <Contact selectedPlan={selectedPlan} prefilledDetails={prefilledDetails} />
      </main>

      <Footer />
      <QuickActions />
      <EnquiryPopup />
    </div>
  );
};

export default App;
