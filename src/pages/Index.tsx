import { useEffect } from "react";
import Header from "@/components/site/Header";
import Hero from "@/components/site/Hero";
import About from "@/components/site/About";
import Services from "@/components/site/Services";
import Journey from "@/components/site/Journey";
import Mission from "@/components/site/Mission";
import CTA from "@/components/site/CTA";
import Process from "@/components/site/Process";
import Contact from "@/components/site/Contact";
import Footer from "@/components/site/Footer";
import WhatsAppFab from "@/components/site/WhatsAppFab";
import { useReveal } from "@/hooks/use-reveal";

const Index = () => {
  useReveal();

  useEffect(() => {
    document.title = "Douglas Ferreira Psicologia";

    const setMeta = (name: string, content: string) => {
      let el = document.querySelector(`meta[name="${name}"]`);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute("name", name);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };
    setMeta(
      "description",
      "Atendimento psicológico acolhedor, ético e humanizado com Douglas Ferreira, Psicólogo Clínico."
    );
    setMeta(
      "keywords",
      "psicólogo clínico, Douglas Ferreira Psicologia, atendimento psicológico, psicólogo Rio de Janeiro, terapia online, CRP 05/86780"
    );
    setMeta("author", "Douglas Ferreira Psicologia");
    setMeta("application-name", "Douglas Ferreira Psicologia");
    setMeta("apple-mobile-web-app-title", "Douglas Ferreira Psicologia");
    setMeta("theme-color", "#4f5d44");

    const setOg = (property: string, content: string) => {
      let el = document.querySelector(`meta[property="${property}"]`);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute("property", property);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };
    setOg("og:title", "Douglas Ferreira Psicologia");
    setOg(
      "og:description",
      "Atendimento psicológico acolhedor, ético e humanizado com Douglas Ferreira, Psicólogo Clínico."
    );
    setOg("og:type", "website");

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", window.location.origin + "/");
  }, []);

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Header />
      <Hero />
      <About />
      <Services />
      <Journey />
      <Mission />
      <CTA />
      <Process />
      <Contact />
      <Footer />
      <WhatsAppFab />
    </main>
  );
};

export default Index;
