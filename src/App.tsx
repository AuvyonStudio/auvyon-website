import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import Work from '@/components/Work';
import WhyAuvyon from '@/components/WhyAuvyon';
import Process from '@/components/Process';
import About from '@/components/About';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-obsidian">
      <Navigation />
      <main>
        <Hero />
        <Services />
        <Work />
        <WhyAuvyon />
        <Process />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
