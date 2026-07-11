import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageHeader } from "@/components/site/SiteLayout";
import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin, MessageCircle } from "lucide-react";
import { PHONE, EMAIL, ADDRESS, WHATSAPP } from "@/lib/data";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Luxus Global Travel & Tours — Karachi" },
      { name: "description", content: "Get in touch with Luxus Global Travel & Tours in Karachi. Phone, email, WhatsApp and inquiry form." },
      { property: "og:title", content: "Contact — Luxus Global" },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <SiteLayout>
      <PageHeader eyebrow="Contact" title="Plan your next journey with us." subtitle="Send an inquiry or reach us directly — we typically respond within a few hours during business hours." />

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6 grid gap-12 lg:grid-cols-[1.3fr_1fr]">
          <form className="rounded-2xl bg-card border border-border p-8 space-y-5" onSubmit={(e) => e.preventDefault()}>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Full name" placeholder="Your name" />
              <Field label="Email" type="email" placeholder="you@email.com" />
              <Field label="Phone" placeholder="03xx-xxxxxxx" />
              <Field label="Service" as="select" options={["Visa", "Package", "Umrah / Hajj", "Flights / Hotels", "Events"]} />
            </div>
            <label className="block">
              <div className="text-[10px] uppercase tracking-widest text-muted-foreground mb-1.5 font-medium">Message</div>
              <textarea rows={5} className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm" placeholder="Tell us where you'd like to go, how many travellers and preferred dates." />
            </label>
            <div className="flex flex-wrap gap-3">
              <Button type="submit" className="bg-primary hover:bg-primary/90">Send inquiry</Button>
              <Button asChild variant="outline"><a href={WHATSAPP} target="_blank" rel="noreferrer"><MessageCircle className="h-4 w-4 mr-2" /> WhatsApp</a></Button>
            </div>
          </form>

          <aside className="space-y-6">
            <ContactRow icon={<MapPin className="h-5 w-5" />} title="Visit us" value={ADDRESS} />
            <ContactRow icon={<Phone className="h-5 w-5" />} title="Call us" value={PHONE} href={`tel:${PHONE}`} />
            <ContactRow icon={<Mail className="h-5 w-5" />} title="Email us" value={EMAIL} href={`mailto:${EMAIL}`} />
            <div className="rounded-2xl overflow-hidden border border-border aspect-[4/3]">
              <iframe
                title="Karachi map"
                src="https://www.openstreetmap.org/export/embed.html?bbox=67.02%2C24.85%2C67.06%2C24.89&layer=mapnik"
                className="w-full h-full"
                loading="lazy"
              />
            </div>
          </aside>
        </div>
      </section>
    </SiteLayout>
  );
}

function ContactRow({ icon, title, value, href }: { icon: React.ReactNode; title: string; value: string; href?: string }) {
  const inner = (
    <div className="flex gap-4 rounded-2xl bg-card border border-border p-5 hover:border-primary/40 transition">
      <div className="h-10 w-10 rounded-xl bg-primary/10 text-primary grid place-items-center shrink-0">{icon}</div>
      <div className="min-w-0">
        <div className="text-[10px] uppercase tracking-widest text-muted-foreground">{title}</div>
        <div className="mt-1 font-medium text-sm break-words">{value}</div>
      </div>
    </div>
  );
  return href ? <a href={href}>{inner}</a> : inner;
}

function Field({ label, placeholder, type = "text", as, options }: { label: string; placeholder?: string; type?: string; as?: "select"; options?: string[] }) {
  return (
    <label className="block">
      <div className="text-[10px] uppercase tracking-widest text-muted-foreground mb-1.5 font-medium">{label}</div>
      {as === "select" ? (
        <select className="w-full h-11 rounded-lg border border-input bg-background px-3 text-sm">
          {options?.map((o) => <option key={o}>{o}</option>)}
        </select>
      ) : (
        <input type={type} placeholder={placeholder} className="w-full h-11 rounded-lg border border-input bg-background px-3 text-sm" />
      )}
    </label>
  );
}
