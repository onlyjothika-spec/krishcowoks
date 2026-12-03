import { useCallback, useEffect, useMemo, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import "@/App.css";
import { Toaster } from "@/components/ui/sonner";
import { setLenis } from "@/lib/scroll";
import { GALLERY } from "@/data/site";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { Marquee } from "@/components/site/Marquee";
import { Workspaces } from "@/components/site/Workspaces";
import { WhyChoose } from "@/components/site/WhyChoose";
import { Amenities } from "@/components/site/Amenities";
import { Gallery } from "@/components/site/Gallery";
import { Lightbox } from "@/components/site/Lightbox";
import { About } from "@/components/site/About";
import { Faq } from "@/components/site/Faq";
import { Reviews } from "@/components/site/Reviews";
import { Contact } from "@/components/site/Contact";
import { BookVisit } from "@/components/site/BookVisit";
import { Footer } from "@/components/site/Footer";
import { BackToTop } from "@/components/site/BackToTop";
import { fetchGallery, photoUrl } from "@/lib/admin";
import AdminPage from "@/pages/AdminPage";

function Home() {
  const [lightbox, setLightbox] = useState(null);
  const [uploaded, setUploaded] = useState([]);

  useEffect(() => {
    fetchGallery().then(setUploaded).catch(() => {});
    return undefined;
  }, []);

  const items = useMemo(
    () => (uploaded.length ? uploaded.map((p) => ({ src: photoUrl(p.id), title: p.category })) : GALLERY),
    [uploaded],
  );
  const count = items.length;
  useEffect(() => {
    const lenis = new Lenis({ duration: 1.2, smoothWheel: true });
    setLenis(lenis);
    let id = requestAnimationFrame(function raf(t) { lenis.raf(t); id = requestAnimationFrame(raf); });
    return () => { cancelAnimationFrame(id); lenis.destroy(); setLenis(null); };
  }, []);

  const close = useCallback(() => setLightbox(null), []);
  const nav = useCallback((d) => setLightbox((i) => (i === null ? i : (i + d + count) % count)), [count]);

  return (
    <div className="App bg-white font-body text-ink antialiased">
      <Header />
      <main>
        <Hero onVirtualTour={() => setLightbox(0)} />
        <Marquee />
        <Workspaces />
        <WhyChoose />
        <Amenities />
        <Gallery items={items} onOpen={setLightbox} />
        <About />
        <Reviews />
        <Faq />
        <Contact />
        <BookVisit />
      </main>
      <Footer />
      <BackToTop />
      <Lightbox items={items} index={lightbox} onClose={close} onNav={nav} />
      <Toaster position="top-center" richColors />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/admin" element={<><AdminPage /><Toaster position="top-center" richColors /></>} />
        <Route path="*" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
