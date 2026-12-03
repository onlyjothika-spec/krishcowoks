import { useEffect, useState } from "react";
import Lenis from "lenis";
import { Header } from "../components/site/Header";
import { Hero } from "../components/site/Hero";
import { Marquee } from "../components/site/Marquee";
import { Workspaces } from "../components/site/Workspaces";
import { WhyChoose } from "../components/site/WhyChoose";
import { Amenities } from "../components/site/Amenities";
import { Gallery } from "../components/site/Gallery";
import { About } from "../components/site/About";
import { FAQ } from "../components/site/FAQ";
import { Contact } from "../components/site/Contact";
import { BookVisit } from "../components/site/BookVisit";
import { Footer } from "../components/site/Footer";
import { BackToTop } from "../components/site/BackToTop";
import { scrollToId } from "../lib/scroll";

export default function Landing() {
  const [preset, setPreset] = useState(null);

  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
    window.__lenis = lenis;
    let id = requestAnimationFrame(function raf(t) { lenis.raf(t); id = requestAnimationFrame(raf); });
    return () => { cancelAnimationFrame(id); lenis.destroy(); window.__lenis = null; };
  }, []);

  const onSelect = (service, target) => { setPreset({ service, target, at: Date.now() }); scrollToId(target); };

  return (
    <div className="bg-white font-sans text-navy" data-testid="landing-page">
      <Header />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Workspaces onSelect={onSelect} />
        <WhyChoose />
        <Amenities />
        <Gallery />
        <FAQ />
        <Contact preset={preset} />
        <BookVisit preset={preset} />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
