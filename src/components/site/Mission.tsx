import { Leaf, Scale, Ear, Users, ShieldCheck, Sprout } from "lucide-react";

const values = [
  { icon: Leaf, text: "Acolhimento e respeito à singularidade" },
  { icon: Scale, text: "Ética profissional e responsabilidade clínica" },
  { icon: Ear, text: "Escuta ativa e empática" },
  { icon: Users, text: "Compromisso social e humano" },
  { icon: ShieldCheck, text: "Cuidado sem julgamentos" },
  { icon: Sprout, text: "Valorização das trajetórias e vivências individuais" },
];

const Mission = () => (
  <section id="missao" className="py-16 md:py-20 lg:py-24 bg-background">
    <div className="container">
      {/* Mission */}
      <div className="relative max-w-4xl mx-auto reveal">
        <div className="relative bg-gradient-sage rounded-[2rem] md:rounded-[2.5rem] p-7 sm:p-10 md:p-14 shadow-soft overflow-hidden">
          <div aria-hidden className="absolute -top-16 -right-16 w-64 h-64 bg-primary/10 blob animate-blob" />
          <span className="text-xs uppercase tracking-[0.22em] text-primary font-medium">Missão</span>
          <h2 className="mt-3 font-display text-3xl md:text-4xl lg:text-5xl text-foreground leading-tight max-w-3xl">
            Cuidado emocional com dignidade e humanidade
          </h2>
          <p className="mt-6 text-foreground/80 text-base md:text-lg leading-relaxed max-w-3xl">
            Oferecer uma psicologia acolhedora, ética e sem julgamentos, criando um espaço
            onde histórias sejam respeitadas e o cuidado emocional possa acontecer com
            dignidade e humanidade.
          </p>
        </div>
      </div>

      {/* Values */}
      <div className="mt-16 md:mt-20">
        <div className="max-w-2xl reveal">
          <span className="text-xs uppercase tracking-[0.22em] text-accent font-medium">Valores</span>
          <h3 className="mt-3 font-display text-3xl md:text-4xl text-foreground leading-tight">
            Valores que orientam minha prática
          </h3>
        </div>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {values.map(({ icon: Icon, text }, i) => (
            <div
              key={text}
              className="reveal group flex items-start gap-4 bg-surface-soft rounded-2xl p-6 border border-border/50 hover:border-primary/30 hover:bg-card transition-soft shadow-card"
              style={{ transitionDelay: `${i * 50}ms` }}
            >
              <span className="shrink-0 w-11 h-11 rounded-xl bg-primary/10 text-primary grid place-items-center group-hover:bg-primary group-hover:text-primary-foreground transition-soft">
                <Icon size={20} strokeWidth={1.8} />
              </span>
              <p className="text-foreground/90 leading-relaxed mt-1.5">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default Mission;
