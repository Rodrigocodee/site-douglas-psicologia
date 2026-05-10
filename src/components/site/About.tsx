import portrait from "@/assets/douglas-foto.png";

const About = () => {
  return (
    <section id="sobre" className="py-16 md:py-20 lg:py-24 bg-surface-soft">
      <div className="container grid md:grid-cols-12 gap-12 md:gap-16 items-center">
        <div className="md:col-span-5 reveal">
          <div className="relative max-w-sm mx-auto">
            <div aria-hidden className="absolute -inset-5 bg-primary-soft/40 blob-2" />
            <img
              src={portrait}
              alt="Douglas Ferreira em foto de formatura segurando o canudo de Psicologia"
              width={1024}
              height={1280}
              loading="lazy"
              className="relative w-full max-h-[34rem] object-cover object-[center_44%] blob shadow-soft aspect-[4/5]"
            />
          </div>
        </div>

        <div className="md:col-span-7 reveal">
          <span className="text-xs uppercase tracking-[0.22em] text-accent font-medium">Sobre</span>
          <h2 className="mt-3 font-display text-3xl md:text-4xl lg:text-5xl text-foreground leading-tight">
            Uma psicologia sensível às histórias, realidades e potências de cada pessoa
          </h2>

          <div className="mt-8 space-y-5 text-muted-foreground leading-relaxed">
            <p>
              Sou Psicólogo Clínico formado pela UNISUAM e atualmente em formação nas áreas
              de Cuidados Paliativos e Neuropsicologia.
            </p>
            <p>
              Durante minha graduação, tive experiência na Psicologia Social, atuando junto a
              políticas públicas de segurança. Essa trajetória fortaleceu em mim o compromisso
              com uma Psicologia sensível às realidades sociais e às vivências de pessoas da
              periferia, reconhecendo suas histórias, desafios e potências.
            </p>
            <p>
              Acredito na psicologia como um espaço de escuta ética, acolhedora e sem
              julgamentos. Aqui, você encontrará um ambiente reservado para falar sobre suas
              dores, seus atravessamentos e também sobre seus processos de mudança.
            </p>
            <p className="text-foreground/80">
              Este é um espaço construído para que você possa ser quem é — com respeito,
              cuidado e humanidade.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
