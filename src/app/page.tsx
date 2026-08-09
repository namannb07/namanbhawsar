'use client';

import { useReveal } from '@/hooks/useReveal';
import StarField from '@/components/ui/StarField';
import Navbar from '@/components/layout/Navbar';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Projects from '@/components/sections/Projects';
import Experience from '@/components/sections/Experience';
import Education from '@/components/sections/Education';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/layout/Footer';

export default function Home() {
  useReveal();

  return (
    <main style={{ position: 'relative', overflowX: 'hidden' }}>
      <StarField />
      <div className="bg-glow"></div>
      <div className="scanlines"></div>

      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Experience />
      <Education />
      <Contact />
      <Footer />
    </main>
  );
}
