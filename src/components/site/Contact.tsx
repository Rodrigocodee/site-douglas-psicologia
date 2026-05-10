import { Mail, Phone, BadgeCheck, MapPin, MessageCircle } from "lucide-react";

const Contact = () => (
  <section id="contato" className="py-16 md:py-20 lg:py-24 bg-background">
    <div className="container grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
      <div className="reveal">
        <span className="text-xs uppercase tracking-[0.22em] text-accent font-medium">Contato</span>
        <h2 className="mt-3 font-display text-3xl md:text-4xl lg:text-5xl text-foreground leading-tight">
          Entre em contato
        </h2>
        <p className="mt-6 text-muted-foreground leading-relaxed max-w-lg">
          Para informações sobre atendimento, disponibilidade de horários ou agendamento,
          entre em contato pelo WhatsApp ou e-mail.
        </p>

        <a
          href="https://wa.me/5521981075885"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex w-full sm:w-auto items-center justify-center gap-3 px-7 py-4 rounded-full bg-primary text-primary-foreground font-medium shadow-soft hover:shadow-elegant hover:-translate-y-0.5 transition-soft"
        >
          <MessageCircle size={20} />
          Agendar atendimento pelo WhatsApp
        </a>

        <p className="mt-4 flex items-start gap-2 text-sm text-muted-foreground">
          <MapPin size={16} className="mt-0.5 shrink-0 text-accent" />
          <span>Rua Cardoso de Moraes, nº 61</span>
        </p>
      </div>

      <div className="reveal grid gap-4">
        <a
          href="https://wa.me/5521981075885"
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center gap-5 bg-card rounded-2xl p-6 border border-border/60 shadow-card hover:shadow-soft hover:-translate-y-0.5 transition-soft"
        >
          <span className="w-12 h-12 rounded-xl bg-whatsapp/10 text-whatsapp grid place-items-center group-hover:bg-whatsapp group-hover:text-whatsapp-foreground transition-soft">
            <Phone size={20} />
          </span>
          <div>
            <p className="text-xs uppercase tracking-wider text-muted-foreground">WhatsApp</p>
            <p className="font-display text-lg text-foreground">+55 21 98107-5885</p>
          </div>
        </a>

        <a
          href="mailto:douglasferreira.psi@gmail.com"
          className="group flex items-center gap-5 bg-card rounded-2xl p-6 border border-border/60 shadow-card hover:shadow-soft hover:-translate-y-0.5 transition-soft"
        >
          <span className="w-12 h-12 rounded-xl bg-primary/10 text-primary grid place-items-center group-hover:bg-primary group-hover:text-primary-foreground transition-soft">
            <Mail size={20} />
          </span>
          <div>
            <p className="text-xs uppercase tracking-wider text-muted-foreground">E-mail</p>
            <p className="font-display text-lg text-foreground break-all">douglasferreira.psi@gmail.com</p>
          </div>
        </a>

        <div className="flex items-center gap-5 bg-surface-soft rounded-2xl p-6 border border-border/50">
          <span className="w-12 h-12 rounded-xl bg-accent/15 text-accent grid place-items-center">
            <BadgeCheck size={20} />
          </span>
          <div>
            <p className="text-xs uppercase tracking-wider text-muted-foreground">Registro profissional</p>
            <p className="font-display text-lg text-foreground">CRP 05/86780</p>
          </div>
        </div>

        <div className="flex items-center gap-5 bg-surface-soft rounded-2xl p-6 border border-border/50">
          <span className="w-12 h-12 rounded-xl bg-primary/10 text-primary grid place-items-center">
            <MapPin size={20} />
          </span>
          <div>
            <p className="text-xs uppercase tracking-wider text-muted-foreground">Local</p>
            <p className="font-display text-lg text-foreground">Rua Cardoso de Moraes, nº 61</p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default Contact;
