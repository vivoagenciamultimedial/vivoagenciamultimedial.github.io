import React, { useRef } from "react";
import Nav from "./Nav.jsx";
import Footer from "./Footer.jsx";
import HomePage from "../../pages/HomePage.jsx";
import AboutPage from "../../pages/AboutPage.jsx";
import PortfolioPage from "../../pages/PortfolioPage.jsx";

// Contenedor scrolleable de la web (debajo de la intro). Maneja la navegación entre páginas.
export default function SiteShell({ refEl, canScroll, activePage, setActivePage, onLogoClick, navReady, videoRef, videoSrc, onVideoEnded }) {
  // Bloque "De sentirlo a hacerlo real": destino del link Contacto.
  const contactBlockRef = useRef(null);

  const scrollToSection = (section) => {
    if (!refEl.current || !canScroll) return;

    if (activePage !== "home" && section === "home") {
      setActivePage("home");
      requestAnimationFrame(() => refEl.current?.scrollTo({ top: 0, behavior: "instant" }));
      return;
    }

    if (section === "contact") {
      const scrollToContact = () => contactBlockRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      if (activePage !== "home") {
        setActivePage("home");
        requestAnimationFrame(scrollToContact);
      } else {
        scrollToContact();
      }
      return;
    }

    setActivePage(section);
    requestAnimationFrame(() => refEl.current?.scrollTo({ top: 0, behavior: "smooth" }));
  };

  let page;
  if (activePage === "portfolio") {
    page = (
      <section className="relative z-40 min-h-screen bg-black px-8 pb-20 pt-24 text-white md:px-16">
        <PortfolioPage />
      </section>
    );
  } else if (activePage === "about") {
    page = (
      <section className="relative z-40 min-h-screen bg-black pt-11 text-white">
        <AboutPage />
      </section>
    );
  } else {
    page = (
      <HomePage
        scrollRef={refEl}
        contactBlockRef={contactBlockRef}
        onNav={scrollToSection}
        navReady={navReady}
        videoRef={videoRef}
        videoSrc={videoSrc}
        onVideoEnded={onVideoEnded}
      />
    );
  }

  return (
    <section ref={refEl} className={`vivo-full-height overflow-x-hidden bg-black ${canScroll ? "overflow-y-auto" : "overflow-hidden"}`}>
      <Nav onNav={scrollToSection} activePage={activePage} onLogoClick={onLogoClick} navReady={navReady} />
      {page}
      <Footer onNav={scrollToSection} onLogoClick={onLogoClick} />
    </section>
  );
}
