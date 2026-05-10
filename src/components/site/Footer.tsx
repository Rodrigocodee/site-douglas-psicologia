const Footer = () => (
  <footer className="border-t border-border/60 bg-surface-soft">
    <div className="container py-10 md:py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
      <div className="flex items-start gap-3">
        <span className="w-10 h-10 rounded-full bg-primary text-primary-foreground grid place-items-center font-display text-lg">
          d
        </span>
        <div className="leading-tight">
          <p className="font-display text-foreground text-base">Douglas Ferreira Psicologia</p>
          <p className="mt-1 text-sm text-muted-foreground">Psicólogo Clínico — CRP 05/86780</p>
          <p className="mt-3 text-sm text-muted-foreground">
            E-mail:{" "}
            <a href="mailto:douglasferreira.psi@gmail.com" className="hover:text-primary transition-soft">
              douglasferreira.psi@gmail.com
            </a>
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            WhatsApp:{" "}
            <a href="https://wa.me/5521981075885" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-soft">
              +55 21 98107-5885
            </a>
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            Local: Rua Cardoso de Moraes, nº 61
          </p>
        </div>
      </div>

      <p className="text-xs text-muted-foreground md:text-right">
        © 2026 Todos os direitos reservados.
      </p>
    </div>
  </footer>
);

export default Footer;
