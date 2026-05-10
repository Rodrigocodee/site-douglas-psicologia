import { GraduationCap, BookOpen, Brain, HeartHandshake, ShieldCheck, Users } from "lucide-react";
import grad1 from "@/assets/graduation-1.jpg";
import grad2 from "@/assets/graduation-2.jpg";

const items = [
  { icon: GraduationCap, text: "Psicólogo Clínico formado pela UNISUAM" },
  { icon: ShieldCheck, text: "CRP 05/86780" },
  { icon: HeartHandshake, text: "Formação em andamento em Cuidados Paliativos" },
  { icon: Brain, text: "Formação em andamento em Neuropsicologia" },
  { icon: Users, text: "Experiência em Psicologia Social e políticas públicas de segurança" },
  { icon: BookOpen, text: "Compromisso com uma clínica ética, humana e sem julgamentos" },
];

const Journey = () => (
  <section id="trajetoria" className="py-16 md:py-20 lg:py-24 bg-gradient-warm relative overflow-hidden">
    <div aria-hidden className="absolute -top-40 right-[-10rem] w-[30rem] h-[30rem] bg-primary-soft/30 blur-3xl blob" />

    <div className="container relative grid lg:grid-cols-12 gap-12 lg:gap-20 items-start">
      <div className="lg:col-span-5 reveal lg:sticky lg:top-28">
        <span className="text-xs uppercase tracking-[0.22em] text-accent font-medium">Trajetória</span>
        <h2 className="mt-3 font-display text-3xl md:text-4xl lg:text-5xl text-foreground leading-tight">
          Formação, escuta e compromisso social
        </h2>
        <p className="mt-6 text-muted-foreground leading-relaxed">
          Minha trajetória na Psicologia foi construída a partir do compromisso com o
          cuidado humano e com uma escuta sensível às diferentes realidades sociais. A
          formação pela UNISUAM e as experiências em Psicologia Social contribuíram para
          uma prática clínica ética, acolhedora e comprometida com a dignidade de cada
          pessoa.
        </p>
      </div>

      <div className="lg:col-span-7">
        <ol className="relative border-l border-border/70 ml-3">
          {items.map(({ icon: Icon, text }, i) => (
            <li
              key={text}
              className="reveal pl-8 pb-7 last:pb-0 relative"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <span className="absolute -left-[1.1rem] top-0 w-9 h-9 rounded-full bg-card border border-border shadow-card grid place-items-center text-primary">
                <Icon size={16} strokeWidth={2} />
              </span>
              <div className="bg-card rounded-2xl border border-border/60 p-5 shadow-card hover:shadow-soft hover:-translate-y-0.5 transition-soft">
                <p className="text-foreground/90 leading-relaxed">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>

    {/* Graduation gallery */}
    <div className="container relative mt-14 md:mt-20">
      <div className="reveal max-w-2xl mb-8">
        <span className="text-xs uppercase tracking-[0.22em] text-accent font-medium">Formatura</span>
        <h3 className="mt-3 font-display text-2xl md:text-3xl text-foreground leading-tight">
          Entre histórias, encontros e o compromisso de cuidar
        </h3>
        <p className="mt-3 text-muted-foreground leading-relaxed">
          A conclusão da graduação em Psicologia, ao lado de colegas que compartilharam essa
          caminhada de formação e compromisso com o cuidado humano.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 gap-5 md:gap-6">
        {[grad1, grad2].map((src, i) => (
          <figure
            key={i}
            className="reveal group relative overflow-hidden rounded-3xl shadow-card hover:shadow-elegant transition-soft border border-border/60 bg-card"
            style={{ transitionDelay: `${i * 100}ms` }}
          >
            <img
              src={src}
              alt="Formandos de Psicologia em Botafogo, com o Pão de Açúcar ao fundo"
              width={1920}
              height={1280}
              loading="lazy"
              className="w-full h-56 sm:h-64 md:h-72 object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
            />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-foreground/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-soft" />
          </figure>
        ))}
      </div>
    </div>
  </section>
);

export default Journey;
