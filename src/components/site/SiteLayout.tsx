import type { ReactNode } from "react";
import { TopBar } from "./TopBar";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { WhatsAppFab } from "./WhatsAppFab";

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <TopBar />
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <WhatsAppFab />
    </div>
  );
}

export function PageHeader({ eyebrow, title, subtitle }: { eyebrow?: string; title: string; subtitle?: string }) {
  return (
    <section className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-6 py-16 md:py-24">
        {eyebrow && <div className="text-xs uppercase tracking-[0.24em] text-gold mb-3">{eyebrow}</div>}
        <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold max-w-3xl">{title}</h1>
        {subtitle && <p className="mt-4 text-base md:text-lg text-primary-foreground/75 max-w-2xl">{subtitle}</p>}
      </div>
    </section>
  );
}
