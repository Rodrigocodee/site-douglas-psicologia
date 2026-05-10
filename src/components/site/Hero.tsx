import { ArrowRight, Sparkles } from "lucide-react";
import portrait from "@/assets/douglas-portrait.jpg";

const logoSrc = "/logo.svg";

const Hero = () => {
  return (
    <section id="inicio" className="relative pt-24 sm:pt-28 md:pt-36 pb-16 md:pb-24 overflow-hidden bg-gradient-hero">
      {/* Decorative blobs */}
      <div aria-hidden className="absolute -top-24 -left-24 w-[28rem] h-[28rem] bg-primary-soft/40 blur-3xl blob animate-blob" />
      <div aria-hidden className="absolute -bottom-32 right-[-8rem] w-[32rem] h-[32rem] bg-accent/20 blur-3xl blob-2 animate-blob" />

      <div className="container relative grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <div className="lg:col-span-7 animate-fade-in">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface-soft border border-border/70 text-xs tracking-wide text-muted-foreground shadow-card">
            <Sparkles size={14} className="text-accent" />
            Atendimento online e presencial
          </span>

          <h1 className="mt-6 font-display text-4xl sm:text-5xl md:text-6xl lg:text-[4.15rem] leading-[1.08] text-foreground">
            Cuidado psicológico com{" "}
            <span className="italic text-primary">escuta, ética</span> e humanidade
          </h1>

          <p className="mt-6 max-w-xl text-base md:text-lg text-muted-foreground leading-relaxed">
            Um espaço seguro para falar sobre suas dores, seus atravessamentos e seus
            processos de mudança — com acolhimento, respeito e sem julgamentos.
          </p>

          <div className="mt-9 flex flex-col sm:flex-row gap-3.5">
            <a
              href="https://wa.me/5521981075885"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 px-7 py-4 rounded-full bg-primary text-primary-foreground font-medium shadow-soft hover:shadow-elegant hover:-translate-y-0.5 transition-soft"
            >
              Agendar atendimento
              <ArrowRight size={18} />
            </a>
            <a
              href="#trajetoria"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 px-7 py-4 rounded-full bg-surface-soft text-foreground font-medium border border-border hover:border-primary/40 hover:bg-surface transition-soft"
            >
              Conhecer minha trajetória
            </a>
          </div>
        </div>

        {/* Portrait + floating credentials card */}
        <div className="lg:col-span-5 relative animate-fade-in-slow">
          <div className="relative mx-auto max-w-xs sm:max-w-sm md:max-w-md">
            <div aria-hidden className="absolute -inset-6 bg-gradient-sage blob opacity-70" />
            <div className="relative overflow-hidden blob shadow-elegant aspect-[4/5]">
              <img
                src={portrait}
                alt="Retrato de Douglas Ferreira Psicologia"
                width={1024}
                height={1280}
                className="w-full h-full object-cover object-center"
              />
            </div>

            <div className="relative sm:absolute mt-4 sm:mt-0 sm:-bottom-6 sm:-left-8 max-w-full sm:max-w-[15rem] bg-card rounded-2xl shadow-elegant border border-border/60 p-5 sm:animate-float">
              <div className="flex items-center gap-2 text-primary">
                <img
                  src={logoSrc}
                  alt="Logo Douglas Ferreira Psicologia"
                  width={36}
                  height={36}
                  className="h-8 sm:h-9 w-auto shrink-0 object-contain"
                />
                <span className="text-xs font-semibold uppercase tracking-wider">Psicólogo Clínico</span>
              </div>
              <p className="mt-1 font-display text-lg text-foreground">CRP 05/86780</p>
              <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
                Atendimento acolhedor, ético e humanizado.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
