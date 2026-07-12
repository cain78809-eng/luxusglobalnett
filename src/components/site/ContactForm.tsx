import { useState } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { MessageCircle } from "lucide-react";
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

  const fieldClass =
    "w-full h-12 rounded-lg bg-primary-foreground/[0.06] border border-primary-foreground/20 px-4 text-sm text-primary-foreground placeholder:text-primary-foreground/50 focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/30 transition";

  return (
    <section className="py-20">
      <div className="mx-auto max-w-5xl px-6">
        <div className="rounded-3xl bg-primary text-primary-foreground p-8 md:p-14 relative overflow-hidden">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-gold/20 blur-3xl" aria-hidden="true" />
          <div className="absolute -left-16 -bottom-24 h-72 w-72 rounded-full bg-gold/10 blur-3xl" aria-hidden="true" />

          <div className="relative grid gap-10 lg:grid-cols-[1fr_1.2fr] items-start">
            <div>
              <div className="text-xs uppercase tracking-[0.24em] text-gold font-semibold">Contact Us</div>
              <h2 className="mt-2 font-display text-3xl md:text-4xl font-semibold leading-tight">
                Plan Your Next Journey With Us
              </h2>
              <p className="mt-3 text-primary-foreground/75 max-w-md">
                Tell us where you want to go — Umrah, visa, or a tour — and our team will get back to you with the best options.
              </p>
              <a
                href={WHATSAPP}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center gap-2 text-sm text-gold hover:text-gold/80 transition"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Prefer WhatsApp? Chat with us directly
              </a>
            </div>

            <form onSubmit={onSubmit} className="grid gap-3 sm:grid-cols-2" noValidate>
              <div className="sm:col-span-2">
                <label htmlFor="c-name" className="sr-only">Full name</label>
                <input
                  id="c-name"
                  type="text"
                  required
                  maxLength={100}
                  placeholder="Full name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className={fieldClass}
                />
              </div>
              <div>
                <label htmlFor="c-phone" className="sr-only">Phone / WhatsApp</label>
                <input
                  id="c-phone"
                  type="tel"
                  required
                  maxLength={30}
                  placeholder="Phone / WhatsApp"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className={fieldClass}
                />
              </div>
              <div>
                <label htmlFor="c-email" className="sr-only">Email</label>
                <input
                  id="c-email"
                  type="email"
                  required
                  maxLength={255}
                  placeholder="you@email.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className={fieldClass}
                />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="c-interest" className="sr-only">Interested in</label>
                <select
                  id="c-interest"
                  value={form.interest}
                  onChange={(e) => setForm({ ...form, interest: e.target.value as (typeof INTERESTS)[number] })}
                  className={fieldClass + " appearance-none pr-10 bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2212%22 height=%2212%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%23E1BE78%22 stroke-width=%222%22><polyline points=%226 9 12 15 18 9%22/></svg>')] bg-no-repeat bg-[right_1rem_center]"}
                >
                  {INTERESTS.map((i) => (
                    <option key={i} value={i} className="bg-primary text-primary-foreground">{i}</option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="c-message" className="sr-only">Message</label>
                <textarea
                  id="c-message"
                  rows={4}
                  maxLength={2000}
                  placeholder="Tell us more about your travel plans..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className={fieldClass + " h-auto py-3 resize-y min-h-[112px]"}
                />
              </div>
              <div className="sm:col-span-2">
                <Button
                  type="submit"
                  disabled={submitting}
                  className="w-full sm:w-auto h-12 px-8 bg-gold text-gold-foreground hover:bg-gold/90 font-semibold"
                >
                  {submitting ? "Sending..." : "Send Inquiry"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
