import { Heart, Compass, Cloud, HandHeart } from "lucide-react";

const items = [
  {
    icon: Cloud,
    title: "Ansiedade e sobrecarga emocional",
    text: "Um espaço para compreender o que pesa, reconhecer gatilhos e construir formas mais cuidadosas de lidar com o dia a dia.",
  },
  {
    icon: Compass,
    title: "Autoconhecimento e processos de mudança",
    text: "Para quem deseja se entender melhor, olhar para sua história e fortalecer novas possibilidades de vida.",
  },
  {
    icon: Heart,
    title: "Vivências de sofrimento, perdas e atravessamentos",
    text: "Escuta sensível para momentos difíceis, respeitando o tempo, os limites e a singularidade de cada pessoa.",
  },
  {
    icon: HandHeart,
    title: "Cuidado em contextos de vulnerabilidade",
    text: "Uma clínica comprometida com realidades sociais diversas, sem julgamentos e com responsabilidade ética.",
  },
];

const Services = () => (
  <section id="atendimento" className="py-16 md:py-20 lg:py-24 bg-background">
    <div className="container">
      <div className="max-w-2xl reveal">
        <span className="text-xs uppercase tracking-[0.22em] text-accent font-medium">Atendimento psicológico</span>
        <h2 className="mt-3 font-display text-3xl md:text-4xl lg:text-5xl text-foreground leading-tight">
          Para quem é o atendimento?
        </h2>
        <p className="mt-5 text-muted-foreground leading-relaxed">
          A terapia é um espaço de escuta, cuidado e construção. Cada processo é único e
          respeita a história, o tempo e as necessidades de cada pessoa.
        </p>
      </div>

      <div className="mt-14 grid sm:grid-cols-2 gap-5 md:gap-7">
        {items.map(({ icon: Icon, title, text }, i) => (
          <article
            key={title}
            className="reveal group relative bg-card rounded-3xl p-7 md:p-8 border border-border/60 shadow-card hover:shadow-elegant hover:-translate-y-1 transition-soft"
            style={{ transitionDelay: `${i * 60}ms` }}
          >
            <div className="w-12 h-12 rounded-2xl bg-primary-soft/60 text-primary grid place-items-center mb-5 group-hover:bg-primary group-hover:text-primary-foreground transition-soft">
              <Icon size={22} strokeWidth={1.8} />
            </div>
            <h3 className="font-display text-xl md:text-[1.4rem] text-foreground leading-snug">
              {title}
            </h3>
            <p className="mt-3 text-muted-foreground leading-relaxed">{text}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Services;
