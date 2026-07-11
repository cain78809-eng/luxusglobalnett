import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WHATSAPP } from "@/lib/data";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/visas", label: "Visas" },
  { to: "/packages", label: "Packages" },
  { to: "/hajj-umrah", label: "Hajj & Umrah" },
  { to: "/events", label: "Events" },
  { to: "/blogs", label: "Blogs" },
  { to: "/career", label: "Career" },
  { to: "/contact", label: "Contact" },
] as const;

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all bg-primary text-primary-foreground ${
        scrolled ? "shadow-md border-b border-primary-foreground/10" : ""
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 h-16 flex items-center justify-between gap-6">
        <Link to="/" className="flex items-center gap-2.5 shrink-0">
          <div className="relative h-9 w-9 rounded-full bg-gold text-gold-foreground grid place-items-center font-display text-lg font-semibold">
            L
          </div>
          <div className="leading-tight">
            <div className="font-display text-base font-semibold tracking-tight text-gold">Luxus Global</div>
            <div className="text-[10px] uppercase tracking-[0.18em] text-primary-foreground/70">Travel & Tours</div>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="px-3 py-2 text-sm text-primary-foreground/85 hover:text-gold transition-colors relative border-b-2 border-transparent hover:border-gold"
              activeProps={{ className: "text-gold font-medium border-b-2 border-gold" }}
              activeOptions={{ exact: item.to === "/" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild size="sm" className="hidden md:inline-flex bg-gold text-gold-foreground hover:bg-gold/90">
            <a href={WHATSAPP} target="_blank" rel="noreferrer">Book on WhatsApp</a>
          </Button>
          <button
            aria-label="Menu"
            className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-md hover:bg-primary-foreground/10"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-primary-foreground/10 bg-primary">
          <div className="px-6 py-3 flex flex-col">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="py-2.5 text-sm text-primary-foreground/85"
                activeProps={{ className: "text-gold font-medium" }}
                activeOptions={{ exact: item.to === "/" }}
              >
                {item.label}
              </Link>
            ))}
            <Button asChild size="sm" className="mt-3 bg-gold text-gold-foreground hover:bg-gold/90">
              <a href={WHATSAPP} target="_blank" rel="noreferrer">Book on WhatsApp</a>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
