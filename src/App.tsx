import { useCallback, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { SmoothScroll } from './components/SmoothScroll';
import { Preloader } from './components/Preloader';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { ChapterRail } from './components/ChapterRail';
import { HeroSection } from './components/HeroSection';
import { MetricsMarquee } from './components/MetricsMarquee';
import { PhilosophySection } from './components/PhilosophySection';
import { TeachingOdysseySection } from './components/TeachingOdysseySection';
import { LiteraryCanonSection } from './components/LiteraryCanonSection';
import { CoursesBentoSection } from './components/CoursesBentoSection';
import { ArchiveLedgerSection } from './components/ArchiveLedgerSection';
import { EvaluationRegisterSection } from './components/EvaluationRegisterSection';
import { ContactAtelierSection } from './components/ContactAtelierSection';
import { AcademicDossierModal } from './components/AcademicDossierModal';

export default function App() {
  const [heroReady, setHeroReady] = useState(false);
  const [dossierOpen, setDossierOpen] = useState(false);

  const handlePreloaderComplete = useCallback(() => {
    setHeroReady(true);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll>
        <Preloader onComplete={handlePreloaderComplete} />
        <CustomCursor />
        <Navbar onOpenDossier={() => setDossierOpen(true)} />
        <ChapterRail />

        <main id="main-content">
          <HeroSection ready={heroReady} onOpenDossier={() => setDossierOpen(true)} />
          <MetricsMarquee />
          <PhilosophySection />
          <TeachingOdysseySection />
          <LiteraryCanonSection />
          <CoursesBentoSection />
          <ArchiveLedgerSection />
          <EvaluationRegisterSection />
        </main>

        <ContactAtelierSection onOpenDossier={() => setDossierOpen(true)} />
        <AcademicDossierModal open={dossierOpen} onClose={() => setDossierOpen(false)} />
      </SmoothScroll>
    </MotionConfig>
  );
}
