import { MapPin, MessageCircle } from "lucide-react";

const CTA = () => (
  <section className="py-16 md:py-20 lg:py-24 bg-surface">
    <div className="container">
      <div className="reveal relative overflow-hidden rounded-[2rem] md:rounded-[2.5rem] bg-primary text-primary-foreground p-7 sm:p-10 md:p-16 shadow-elegant">
        <div aria-hidden className="absolute -top-24 -right-24 w-[26rem] h-[26rem] bg-primary-soft/20 blob animate-blob" />
        <div aria-hidden className="absolute -bottom-32 -left-20 w-[22rem] h-[22rem] bg-accent/20 blob-2 animate-blob" />

        <div className="relative max-w-3xl">
          <h2 className="font-display text-3xl md:text-5xl leading-tight">
            Você não precisa atravessar tudo sozinho.
          </h2>
          <p className="mt-6 text-primary-foreground/85 text-base md:text-lg leading-relaxed max-w-2xl">
            A terapia pode ser um espaço para nomear dores, compreender caminhos e
            construir formas mais cuidadosas de se relacionar consigo e com a própria
            história.
          </p>
          <a
            href="https://wa.me/5521981075885"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-9 inline-flex w-full sm:w-auto items-center justify-center gap-3 px-7 py-4 rounded-full bg-background text-foreground font-medium shadow-soft hover:-translate-y-0.5 hover:shadow-elegant transition-soft"
          >
            <MessageCircle size={20} className="text-whatsapp" />
            Falar com Douglas pelo WhatsApp
          </a>
          <p className="mt-4 flex items-start gap-2 text-sm text-primary-foreground/80">
            <MapPin size={16} className="mt-0.5 shrink-0" />
            <span>Rua Cardoso de Moraes, nº 61</span>
          </p>
        </div>
      </div>
    </div>
  </section>
);

export default CTA;
