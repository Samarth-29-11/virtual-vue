import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import { Layout } from "@/components/Layout";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { CTASection } from "@/components/CTASection";
import { SERVICES } from "@/lib/services";

export default function Services() {
  useEffect(() => {
    document.title = "Services — Websites, Software, AI, Cloud & Automation | VirtualVue";
  }, []);
  return (
    <Layout>
      <section className="container-page py-20 md:py-28">
        <SectionHeading
          eyebrow="Services"
          title="Everything we do, in one place."
          description="From your first landing page to enterprise-grade software, AI and automation — VirtualVue covers the full stack."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {SERVICES.map((s, i) => (
            <Reveal key={s.slug} delay={i * 0.05}>
              <div className="group relative h-full overflow-hidden rounded-2xl glass-card glass-card-hover p-8">
                <div className="flex items-start gap-5">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl glass-icon text-white transition-colors group-hover:bg-white group-hover:text-black">
                    <s.icon className="h-6 w-6" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display text-xl font-semibold tracking-tight">{s.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.description}</p>
                    <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                      {s.features.map((f) => (
                        <li key={f} className="flex items-center gap-2 text-sm text-foreground">
                          <Check className="h-4 w-4 text-accent" />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            to="/contact"
            className="group inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background shadow-soft transition-all hover:gap-3"
          >
            Discuss your project
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </section>

      <CTASection />
    </Layout>
  );
}