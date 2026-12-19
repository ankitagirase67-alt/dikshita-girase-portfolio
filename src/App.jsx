import { motion, useReducedMotion } from 'framer-motion';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import { useTheme } from './hooks/useTheme';
import Hero from './sections/Hero';
import About from './sections/About';
import Experience from './sections/Experience';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import ShopifyProjects from './sections/ShopifyProjects';
import Education from './sections/Education';
import Contact from './sections/Contact';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const reduceMotion = useReducedMotion();

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <motion.main id="main-content" initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.65, ease: 'easeOut' }}>
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <ShopifyProjects />
        <Education />
        <Contact />
      </motion.main>
      <Footer />
    </>
  );
}
