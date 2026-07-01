import { useEffect, useState } from "react";
import { Mail, Phone, MapPin, MessageCircle, Send, Linkedin, Twitter, Github } from "lucide-react";
import { Layout } from "@/components/Layout";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { SITE } from "@/lib/site";

export default function Contact() {
  const [sent, setSent] = useState(false);
  useEffect(() => {
    document.title = "Let's Talk — Contact VirtualVue";
  }, []);

  return (
    <Layout>
      <section className="container-page py-20 md:py-28">
        <SectionHeading
          eyebrow="Let's talk"
          title="Ready to build something amazing?"
          description="Tell us about your project. We typically reply within one business day."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-5">
          <Reveal className="lg:col-span-3">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="rounded-2xl glass-card p-7 md:p-10"
            >
              <div className="grid gap-5 md:grid-cols-2">
                <Field label="Full name" name="name" placeholder="Jane Cooper" required />
                <Field label="Email" name="email" type="email" placeholder="jane@company.com" required />
                <Field label="Company" name="company" placeholder="Acme Inc." />
                <Field label="Budget" name="budget" placeholder="$5k – $25k" />
              </div>
              <div className="mt-5">
                <label className="block text-sm font-medium text-foreground">Project details</label>
                <textarea
                  name="message"
                  rows={5}
                  required
                  placeholder="What are you trying to build, and what's the goal?"
                  className="mt-2 w-full rounded-xl glass-input px-4 py-3 text-sm placeholder:text-muted-foreground"
                />
              </div>
              <button
                type="submit"
                className="group mt-6 inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background shadow-elegant transition-all hover:gap-3 cursor-pointer"
              >
                {sent ? "Thanks — we'll be in touch" : "Send message"}
                <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>
            </form>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-2">
            <div className="flex h-full flex-col gap-4">
              <ContactCard icon={Mail} label="Email" value={SITE.email} href={`mailto:${SITE.email}`} />
              <ContactCard icon={Phone} label="Phone" value={SITE.phone} href={`tel:${SITE.phone.replace(/\s|\(|\)|-/g, "")}`} />
              <ContactCard
                icon={MessageCircle}
                label="WhatsApp"
                value="Chat with us instantly"
                href={`https://wa.me/${SITE.whatsapp}`}
              />
              <ContactCard icon={MapPin} label="Location" value="Pune, Maharashtra, India" />

              <div className="mt-2 rounded-2xl glass-card p-6">
                <h4 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Follow us</h4>
                <div className="mt-4 flex gap-3">
                  {[Linkedin, Twitter, Github].map((Icon, i) => (
                    <a
                      key={i}
                      href="#"
                      aria-label="Social"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full glass-tag transition-all hover:border-white/30 hover:text-white"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-12">
          <div className="overflow-hidden rounded-2xl glass-card">
            <iframe
              title="VirtualVue location"
              src="https://www.google.com/maps?q=Pune,Maharashtra,India&output=embed"
              className="h-[360px] w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </Reveal>
      </section>

      <a
        href={`https://wa.me/${SITE.whatsapp}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-6 right-6 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-foreground text-background shadow-elegant transition-transform hover:scale-105"
      >
        <MessageCircle className="h-6 w-6" />
      </a>
    </Layout>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  required,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-foreground">{label}</label>
      <input
        type={type}
        name={name}
        required={required}
        placeholder={placeholder}
        className="mt-2 w-full rounded-xl glass-input px-4 py-3 text-sm placeholder:text-muted-foreground"
      />
    </div>
  );
}

function ContactCard({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  href?: string;
}) {
  const inner = (
    <div className="flex items-center gap-4 rounded-2xl glass-card glass-card-hover p-5">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl glass-icon">
        <Icon className="h-5 w-5" />
      </div>
      <div className="min-w-0">
        <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</div>
        <div className="mt-0.5 truncate text-sm font-medium text-foreground">{value}</div>
      </div>
    </div>
  );
  return href ? (
    <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
      {inner}
    </a>
  ) : (
    inner
  );
}