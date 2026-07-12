import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, Phone, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger, SheetClose } from "@/components/ui/sheet";
import { WHATSAPP, PHONE } from "@/lib/data";
import logo from "@/assets/luxus-logo.jpg.asset.json";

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
      className="fixed inset-x-0 top-3 md:top-5 z-50 px-3 sm:px-4 md:px-6"
      aria-label="Site header"
    >
      <div
        className={`mx-auto flex items-center justify-between gap-2 sm:gap-3 rounded-full bg-primary text-primary-foreground border border-primary-foreground/10 shadow-[0_10px_40px_-10px_rgba(3,34,54,0.45)] transition-all
        ${scrolled ? "h-14 md:h-16 max-w-6xl" : "h-16 md:h-20 max-w-7xl"}
        pl-3 sm:pl-4 pr-2 sm:pr-3`}
      >
        <Link to="/" className="flex items-center shrink-0 min-w-0" aria-label="Luxus Global Travel & Tours — Home">
          <img
            src={logo.url}
            alt="Luxus Global Travel & Tours"
            className={`w-auto object-contain transition-all ${scrolled ? "h-8 md:h-10" : "h-10 md:h-12"}`}
          />
        </Link>

        <nav aria-label="Primary" className="hidden xl:flex items-center gap-0.5 min-w-0">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="px-3 py-2 text-sm text-primary-foreground/85 hover:text-gold transition-colors rounded-full focus-visible:outline-none focus-visible:text-gold focus-visible:ring-2 focus-visible:ring-gold"
              activeProps={{ className: "text-gold font-medium bg-primary-foreground/5" }}
              activeOptions={{ exact: item.to === "/" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <a
            href={WHATSAPP}
            target="_blank"
            rel="noreferrer"
            aria-label="Chat on WhatsApp"
            className="inline-flex h-10 w-10 md:h-11 md:w-11 items-center justify-center rounded-full bg-gold text-gold-foreground hover:bg-gold/90 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
          >
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
          </a>

          <Sheet open={open} onOpenChange={setOpen}>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu-sheet"
              className="inline-flex h-10 w-10 md:h-11 md:w-11 items-center justify-center rounded-full border border-primary-foreground/20 bg-primary-foreground/5 text-primary-foreground hover:bg-primary-foreground/15 hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
            </button>
            <SheetContent
              id="mobile-menu-sheet"
              side="right"
              className="w-[85vw] max-w-sm bg-primary text-primary-foreground border-l border-primary-foreground/10 p-0 z-[60]"
            >

              <SheetHeader className="px-6 pt-6 pb-3 text-left">
                <SheetTitle className="text-primary-foreground font-display text-lg">Menu</SheetTitle>
              </SheetHeader>
              <nav aria-label="Mobile" className="px-3 pb-6">
                <ul className="flex flex-col">
                  {NAV.map((item) => (
                    <li key={item.to}>
                      <SheetClose asChild>
                        <Link
                          to={item.to}
                          className="block px-3 py-3 text-base text-primary-foreground/90 rounded-md hover:bg-primary-foreground/10 hover:text-gold focus-visible:outline-none focus-visible:bg-primary-foreground/10 focus-visible:text-gold"
                          activeProps={{ className: "text-gold font-medium bg-primary-foreground/5" }}
                          activeOptions={{ exact: item.to === "/" }}
                        >
                          {item.label}
                        </Link>
                      </SheetClose>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 space-y-3 px-3">
                  <Button asChild className="w-full h-11 bg-gold text-gold-foreground hover:bg-gold/90">
                    <a href={WHATSAPP} target="_blank" rel="noreferrer">Book on WhatsApp</a>
                  </Button>
                  <a
                    href={`tel:${PHONE}`}
                    className="flex items-center justify-center gap-2 w-full h-11 rounded-md border border-primary-foreground/25 text-sm text-primary-foreground hover:bg-primary-foreground/10"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" /> {PHONE}
                  </a>
                </div>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
