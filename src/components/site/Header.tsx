import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const logoSrc = "/logo.svg";

const NAV = [
  { href: "#inicio", label: "Início" },
  { href: "#sobre", label: "Sobre" },
  { href: "#atendimento", label: "Atendimento" },
  { href: "#trajetoria", label: "Trajetória" },
  { href: "#missao", label: "Missão" },
  { href: "#contato", label: "Contato" },
];

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-soft ${
        scrolled
          ? "bg-background/85 backdrop-blur-md border-b border-border/60"
          : "bg-transparent"
      }`}
    >
      <div className="container flex items-center justify-between h-16 md:h-20 gap-3">
        <a href="#inicio" className="flex min-w-0 items-center gap-2.5 group">
          <img
            src={logoSrc}
            alt="Logo Douglas Ferreira Psicologia"
            width={52}
            height={52}
            className="h-11 sm:h-12 w-auto shrink-0 object-contain transition-soft group-hover:scale-105"
          />
          <span className="min-w-0 leading-tight">
            <span className="block truncate font-display text-[0.95rem] sm:text-base text-foreground">Douglas Ferreira Psicologia</span>
            <span className="block truncate text-[10px] sm:text-[11px] tracking-wider uppercase text-muted-foreground">Psicólogo Clínico · CRP 05/86780</span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-7">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="text-sm text-foreground/80 hover:text-primary transition-soft relative after:content-[''] after:absolute after:left-0 after:-bottom-1.5 after:h-px after:w-0 after:bg-primary hover:after:w-full after:transition-all after:duration-500"
            >
              {n.label}
            </a>
          ))}
        </nav>

        <a
          href="https://wa.me/5521981075885"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:inline-flex items-center px-5 py-2.5 rounded-full bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 shadow-soft transition-soft"
        >
          Agendar
        </a>

        <button
          aria-label="Abrir menu"
          className="md:hidden p-2 rounded-full hover:bg-muted transition-soft"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-background/95 backdrop-blur-md border-t border-border/60 animate-fade-in">
          <nav className="container flex flex-col py-4">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="py-3 text-foreground/85 hover:text-primary transition-soft"
              >
                {n.label}
              </a>
            ))}
            <a
              href="https://wa.me/5521981075885"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center justify-center px-5 py-3 rounded-full bg-primary text-primary-foreground text-sm font-medium"
            >
              Agendar pelo WhatsApp
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
