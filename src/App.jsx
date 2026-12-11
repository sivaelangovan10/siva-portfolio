import { useCallback, useState } from "react";
import { AnimatePresence } from "framer-motion";
import Background from "./components/Background.jsx";
import Loader from "./components/Loader.jsx";
import Sidebar from "./components/Sidebar.jsx";
import MobileNav from "./components/MobileNav.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Skills from "./components/Skills.jsx";
import Experience from "./components/Experience.jsx";
import Projects from "./components/Projects.jsx";
import Education from "./components/Education.jsx";
import Certifications from "./components/Certifications.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import { useActiveSection } from "./hooks/useActiveSection.js";
import { sectionIds } from "./data/navigation.js";

export default function App() {
  const [loading, setLoading] = useState(true);
  const handleLoaded = useCallback(() => setLoading(false), []);
  const active = useActiveSection(sectionIds);

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Background />
      <AnimatePresence>{loading && <Loader onDone={handleLoaded} />}</AnimatePresence>
      <Sidebar active={active} />
      <MobileNav active={active} />
      <div className="lg:pl-[92px]">
        <main id="main" tabIndex={-1}>
          <Hero />
          <About />
          <Skills />
         {/* <Experience /> */}
          <Projects />
          <Education />
          {/* <Certifications /> */}
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}
