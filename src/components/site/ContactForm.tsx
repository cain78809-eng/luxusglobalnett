import { useState } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { MessageCircle, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { WHATSAPP } from "@/lib/data";

const INTERESTS = [
  "Umrah Package",
  "Visa Services",
  "Tour Package",
  "Hajj",
  "Ticket Booking",
  "Hotel Booking",
  "Other",
] as const;

const schema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  phone: z.string().trim().min(5, "Enter a valid phone").max(30),
  email: z.string().trim().email("Enter a valid email").max(255),
  interest: z.enum(INTERESTS),
  message: z.string().trim().max(2000).optional().default(""),
});

const labelClass = "block text-[11px] uppercase tracking-[0.18em] text-primary-foreground/70 font-medium mb-1.5";
const fieldClass =
  "w-full h-12 rounded-lg bg-primary-foreground/[0.06] border border-primary-foreground/20 px-4 text-sm text-primary-foreground placeholder:text-primary-foreground/45 focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/40 hover:border-primary-foreground/35 transition";

export function ContactForm() {
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    interest: "Umrah Package" as (typeof INTERESTS)[number],
    message: "",
  });

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const parsed = schema.safeParse(form);
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Please check the form");
      return;
    }
    setSubmitting(true);
    const { error } = await supabase.from("inquiries").insert(parsed.data);
    setSubmitting(false);
    if (error) {
      toast.error("Something went wrong. Please try again.");
      return;
    }
    toast.success("Thanks! We'll be in touch shortly.");
    setForm({ name: "", phone: "", email: "", interest: "Umrah Package", message: "" });
  }

  return (
    <section className="py-20">
      <div className="mx-auto max-w-5xl px-6">
        <div className="rounded-3xl bg-primary text-primary-foreground p-6 sm:p-10 md:p-14 relative overflow-hidden">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-gold/20 blur-3xl" aria-hidden="true" />
          <div className="absolute -left-16 -bottom-24 h-72 w-72 rounded-full bg-gold/10 blur-3xl" aria-hidden="true" />

          <div className="relative grid gap-10 lg:grid-cols-[1fr_1.2fr] items-start">
            <div>
              <div className="text-xs uppercase tracking-[0.24em] text-gold font-semibold">Contact Us</div>
              <h2 className="mt-2 font-display text-3xl md:text-4xl font-semibold leading-tight tracking-tight">
                Plan Your Next Journey With Us
              </h2>
              <p className="mt-3 text-primary-foreground/75 max-w-md">
                Tell us where you want to go — Umrah, visa, or a tour — and our team will get back to you with the best options.
              </p>
              <a
                href={WHATSAPP}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center gap-2 text-sm text-gold hover:text-gold/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-md px-1 py-0.5 transition"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Prefer WhatsApp? Chat with us directly
              </a>
            </div>

            <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2" noValidate>
              <div className="sm:col-span-2">
                <label htmlFor="c-name" className={labelClass}>Full name</label>
                <input
                  id="c-name"
                  type="text"
                  autoComplete="name"
                  required
                  maxLength={100}
                  placeholder="e.g. Ayesha Khan"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className={fieldClass}
                />
              </div>
              <div>
                <label htmlFor="c-phone" className={labelClass}>Phone / WhatsApp</label>
                <input
                  id="c-phone"
                  type="tel"
                  autoComplete="tel"
                  required
                  maxLength={30}
                  placeholder="+92 3XX XXXXXXX"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className={fieldClass}
                />
              </div>
              <div>
                <label htmlFor="c-email" className={labelClass}>Email</label>
                <input
                  id="c-email"
                  type="email"
                  autoComplete="email"
                  required
                  maxLength={255}
                  placeholder="you@email.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className={fieldClass}
                />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="c-interest" className={labelClass}>Interested in</label>
                <div className="relative">
                  <select
                    id="c-interest"
                    value={form.interest}
                    onChange={(e) => setForm({ ...form, interest: e.target.value as (typeof INTERESTS)[number] })}
                    className={fieldClass + " appearance-none pr-11 cursor-pointer"}
                  >
                    {INTERESTS.map((i) => (
                      <option key={i} value={i} className="bg-primary text-primary-foreground">{i}</option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gold" aria-hidden="true" />
                </div>
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="c-message" className={labelClass}>Message <span className="normal-case tracking-normal text-primary-foreground/50">(optional)</span></label>
                <textarea
                  id="c-message"
                  rows={4}
                  maxLength={2000}
                  placeholder="Tell us more about your travel plans…"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className={fieldClass + " h-auto py-3 resize-y min-h-[120px] leading-relaxed"}
                />
              </div>
              <div className="sm:col-span-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-1">
                <p className="text-xs text-primary-foreground/60">
                  By submitting, you agree to be contacted about your inquiry.
                </p>
                <Button
                  type="submit"
                  disabled={submitting}
                  className="w-full sm:w-auto h-12 px-8 bg-gold text-gold-foreground hover:bg-gold/90 font-semibold shadow-lg shadow-gold/10 focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-primary disabled:opacity-70"
                >
                  {submitting ? "Sending…" : "Send Inquiry"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
