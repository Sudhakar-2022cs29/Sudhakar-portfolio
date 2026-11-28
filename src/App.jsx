import { useCallback, useEffect, useState } from 'react';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import { INTRO_STAGES } from './introStages';
import About from './components/About';
import Services from './components/Services';
import Project from './components/Project';
import Journey from './components/Journey';
import Certifications from './components/Certifications';
import ContactSection from './components/Contact';
import Footer from './components/Footer';

function App() {
  const [introStage, setIntroStage] = useState(INTRO_STAGES.NAME);

  const revealPortfolio = useCallback(() => {
    setIntroStage((current) =>
      current === INTRO_STAGES.NAME ? INTRO_STAGES.PORTFOLIO : current
    );
  }, []);

  const revealPortrait = useCallback(() => {
    setIntroStage((current) =>
      current === INTRO_STAGES.PORTFOLIO ? INTRO_STAGES.PORTRAIT : current
    );
  }, []);

  const finishIntro = useCallback(() => {
    setIntroStage((current) =>
      current === INTRO_STAGES.PORTRAIT ? INTRO_STAGES.COMPLETE : current
    );
  }, []);

  const isIntroComplete = introStage === INTRO_STAGES.COMPLETE;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (isIntroComplete) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isIntroComplete]);

  return (
    <>
      {(introStage === INTRO_STAGES.PORTRAIT || isIntroComplete) && <Navbar />}

      <main>
        <Hero
          stage={introStage}
          onNameComplete={revealPortfolio}
          onPortfolioComplete={revealPortrait}
          onPortraitComplete={finishIntro}
        />
        <About />
        <Services />
        <Project />
        <Journey />
        <Certifications />
        <ContactSection />
      </main>

      <Footer />
    </>
  );
}

export default App;
