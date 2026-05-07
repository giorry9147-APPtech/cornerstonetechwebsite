import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Stats from '@/components/Stats';
import BuildWithUs from '@/components/BuildWithUs';
import Services from '@/components/Services';
import Projects from '@/components/Projects';
import About from '@/components/About';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white text-ink">
      <Navbar />
      <Hero />
      <Stats />
      <BuildWithUs />
      <Services />
      <Projects />
      <About />
      <CTA />
      <Footer />
    </main>
  );
}
