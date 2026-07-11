import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Linkedin, Youtube, Mail, Phone, MapPin } from "lucide-react";
import { PHONE, EMAIL, ADDRESS } from "@/lib/data";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-24 bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-6 py-16 grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="relative h-10 w-10 rounded-full bg-gold text-gold-foreground grid place-items-center font-display text-lg font-semibold">L</div>
            <div className="leading-tight">
              <div className="font-display text-lg font-semibold">Luxus Global</div>
              <div className="text-[10px] uppercase tracking-[0.18em] text-primary-foreground/70">Travel & Tours (Pvt) Ltd</div>
            </div>
          </div>
          <p className="mt-5 text-sm text-primary-foreground/70 leading-relaxed max-w-sm">
            Karachi-based full-service travel company — visas, flights, hotels, tours and Hajj & Umrah, delivered with a single point of contact.
          </p>
          <div className="mt-6 flex gap-2">
            {[Facebook, Instagram, Linkedin, Youtube].map((Icon, i) => (
              <a key={i} href="#" aria-label="social" className="h-9 w-9 rounded-full border border-primary-foreground/20 grid place-items-center hover:bg-gold hover:text-gold-foreground hover:border-gold transition">
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <FooterCol title="Packages" links={[
          ["Domestic", "/packages"],
          ["International", "/packages"],
          ["Group Tours", "/packages"],
          ["Hajj", "/hajj-umrah"],
          ["Umrah", "/hajj-umrah"],
          ["Ramzan Umrah", "/hajj-umrah"],
        ]} />

        <FooterCol title="Visas" links={[
          ["All Countries", "/visas"],
          ["Dubai Visa", "/visas"],
          ["UK Visa", "/visas"],
          ["USA Visa", "/visas"],
          ["Schengen Visa", "/visas"],
          ["Canada Visa", "/visas"],
        ]} />

        <FooterCol title="Company" links={[
          ["About Us", "/about"],
          ["Blogs", "/blogs"],
          ["Career", "/career"],
          ["Events", "/events"],
          ["Terms & Conditions", "/contact"],
          ["Privacy Policy", "/contact"],
        ]} />

        <div>
          <h4 className="font-display text-base font-semibold text-gold">Contact</h4>
          <ul className="mt-4 space-y-3 text-sm text-primary-foreground/80">
            <li className="flex gap-2.5"><MapPin className="h-4 w-4 shrink-0 mt-0.5 text-gold" /><span>{ADDRESS}</span></li>
            <li className="flex gap-2.5"><Phone className="h-4 w-4 shrink-0 mt-0.5 text-gold" /><a href={`tel:${PHONE}`}>{PHONE}</a></li>
            <li className="flex gap-2.5"><Mail className="h-4 w-4 shrink-0 mt-0.5 text-gold" /><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-primary-foreground/10">
        <div className="mx-auto max-w-7xl px-6 py-5 flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-primary-foreground/60">
          <div>© {year} Luxus Global Travel & Tours (Pvt) Ltd. All rights reserved.</div>
          <div className="flex gap-5">
            <Link to="/contact" className="hover:text-gold">Privacy</Link>
            <Link to="/contact" className="hover:text-gold">Terms</Link>
            <Link to="/contact" className="hover:text-gold">FAQ</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: Array<[string, string]> }) {
  return (
    <div>
      <h4 className="font-display text-base font-semibold text-gold">{title}</h4>
      <ul className="mt-4 space-y-2.5 text-sm text-primary-foreground/80">
        {links.map(([label, to]) => (
          <li key={label}><Link to={to} className="hover:text-gold transition">{label}</Link></li>
        ))}
      </ul>
    </div>
  );
}
