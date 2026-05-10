import { MessageCircle, Ear, Sprout } from "lucide-react";

const steps = [
  {
    icon: MessageCircle,
    title: "Primeiro contato pelo WhatsApp",
    text: "Você entra em contato para tirar dúvidas e verificar disponibilidade de horários.",
  },
  {
    icon: Ear,
    title: "Escuta inicial e acolhimento",
    text: "O processo começa com uma escuta cuidadosa da sua história, respeitando seu tempo e suas necessidades.",
  },
  {
    icon: Sprout,
    title: "Construção do processo terapêutico",
    text: "A terapia acontece de forma ética, acolhedora e sem julgamentos, acompanhando seus atravessamentos e possibilidades de mudança.",
  },
];

const Process = () => (
  <section id="como-funciona" className="py-16 md:py-20 lg:py-24 bg-surface-soft">
    <div className="container">
      <div className="max-w-2xl reveal">
        <span className="text-xs uppercase tracking-[0.22em] text-accent font-medium">Como funciona</span>
        <h2 className="mt-3 font-display text-3xl md:text-4xl lg:text-5xl text-foreground leading-tight">
          Como funciona o atendimento
        </h2>
        <p className="mt-5 text-muted-foreground leading-relaxed">
          Um caminho simples e cuidadoso, do primeiro contato à construção do processo
          terapêutico — sempre no seu tempo.
        </p>
      </div>

      <div className="mt-12 grid md:grid-cols-3 gap-5 md:gap-7">
        {steps.map(({ icon: Icon, title, text }, i) => (
          <article
            key={title}
            className="reveal group relative bg-card rounded-3xl p-7 md:p-8 border border-border/60 shadow-card hover:shadow-elegant hover:-translate-y-1 transition-soft"
            style={{ transitionDelay: `${i * 80}ms` }}
          >
            <div className="flex items-center justify-between mb-5">
              <span className="w-12 h-12 rounded-2xl bg-primary-soft/60 text-primary grid place-items-center group-hover:bg-primary group-hover:text-primary-foreground transition-soft">
                <Icon size={22} strokeWidth={1.8} />
              </span>
              <span className="font-display text-3xl text-accent/40 leading-none">
                0{i + 1}
              </span>
            </div>
            <h3 className="font-display text-xl md:text-[1.35rem] text-foreground leading-snug">
              {title}
            </h3>
            <p className="mt-3 text-muted-foreground leading-relaxed">{text}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Process;
