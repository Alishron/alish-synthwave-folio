import React, { Suspense, lazy } from "react";
import ReactDOM from "react-dom/client";
import { MotionConfig } from "motion/react";
import "./styles.css";

import { BackgroundFX } from "@/components/portfolio/BackgroundFX";
import { CustomCursor } from "@/components/portfolio/CustomCursor";
import { LoadingScreen } from "@/components/portfolio/LoadingScreen";
import { Navbar } from "@/components/portfolio/Navbar";
import { ScrollProgressBar } from "@/components/portfolio/ScrollEffects";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Skills } from "@/components/portfolio/Skills";
import { Experience } from "@/components/portfolio/Experience";
import { Projects } from "@/components/portfolio/Projects";
import { Certifications } from "@/components/portfolio/Certifications";
import { Contact } from "@/components/portfolio/Contact";
import { Footer } from "@/components/portfolio/Footer";
import { Programming } from "@/components/portfolio/Programming";
import { ScrollDirector } from "@/components/studio/ScrollDirector";
import { ChapterRail, MotionToggle } from "@/components/studio/ChapterRail";
import { useStudio } from "@/components/studio/studioStore";

// three.js + R3F live in their own chunk so the editorial HTML paints first.
const StudioCanvas = lazy(() => import("@/components/studio/StudioCanvas"));

function App() {
  const reduceMotion = useStudio((s) => s.reduceMotion);

  return (
    <MotionConfig reducedMotion={reduceMotion ? "always" : "user"}>
      <div className="relative min-h-screen overflow-x-hidden text-foreground">
        <LoadingScreen />
        <ScrollProgressBar />
        <CustomCursor />
        <BackgroundFX />
        <Suspense fallback={null}>
          <StudioCanvas />
        </Suspense>
        <ScrollDirector />
        <Navbar />
        <ChapterRail />
        <MotionToggle />

        {/* Layout wrappers let the pointer fall through to the 3D studio; cards opt back in. */}
        <main className="studio-chapters relative z-10">
          <Hero />
          <About />
          <Skills />
          <Experience />
          <Projects />
          <Programming />
          <Certifications />
          <Contact />
        </main>

        <div className="relative z-10">
          <Footer />
        </div>
      </div>
    </MotionConfig>
  );
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
