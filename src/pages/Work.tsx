import { useEffect } from "react";
import { Layout } from "@/components/Layout";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { CTASection } from "@/components/CTASection";

const projects = [
  {
    name: "Northwind Commerce",
    desc: "A modern headless e-commerce platform replacing a legacy Magento stack — 4× faster page loads and 32% lift in conversion.",
    tech: ["Next.js", "Stripe", "Postgres", "Vercel"],
    gradient: "from-[oklch(0.62_0.18_255)] to-[oklch(0.35_0.15_265)]",
  },
  {
    name: "Atlas AI Assistant",
    desc: "An internal LLM-powered knowledge assistant trained on 12k+ documents. Cut customer-support resolution time by 41%.",
    tech: ["LangChain", "OpenAI", "Pinecone", "FastAPI"],
    gradient: "from-[oklch(0.2_0.02_260)] to-[oklch(0.45_0.18_255)]",
  },
  {
    name: "FleetOps Dashboard",
    desc: "Realtime logistics dashboard for a regional fleet operator. Replaced 7 spreadsheets with one source of truth.",
    tech: ["React", "TanStack", "Supabase", "Mapbox"],
    gradient: "from-[oklch(0.5_0.18_240)] to-[oklch(0.2_0.04_260)]",
  },
  {
    name: "Brightline Studio",
    desc: "A premium agency website with custom CMS, animation system and SEO architecture — ranks page-one for 22 target keywords.",
    tech: ["TanStack Start", "Sanity", "Motion"],
    gradient: "from-[oklch(0.7_0.12_250)] to-[oklch(0.3_0.08_265)]",
  },
  {
    name: "Aurora Automations",
    desc: "An invoice and approvals automation pipeline. Saves the finance team 38 hours per week.",
    tech: ["n8n", "Postgres", "OpenAI", "Slack API"],
    gradient: "from-[oklch(0.55_0.2_260)] to-[oklch(0.2_0.04_260)]",
  },
  {
    name: "Verdant Health",
    desc: "HIPAA-aware patient portal with secure messaging, scheduling and telemed integration. Launched in 9 weeks.",
    tech: ["React Native", "AWS", "HL7 FHIR"],
    gradient: "from-[oklch(0.4_0.14_245)] to-[oklch(0.18_0.03_260)]",
  },
];

export default function Work() {
  useEffect(() => {
    document.title = "Our Work — Case Studies & Portfolio | VirtualVue";
  }, []);
  return (
    <Layout>
      <section className="container-page py-20 md:py-28">
        <SectionHeading
          eyebrow="Our work"
          title="Selected projects we've shipped."
          description="A snapshot of the websites, software and AI systems we've built for clients — measurable outcomes, not just pretty pixels."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.05}>
              <article className="group h-full overflow-hidden rounded-2xl glass-card glass-card-hover">
                <div className={`relative aspect-[16/10] overflow-hidden bg-gradient-to-br ${p.gradient}`}>
                  <div className="absolute inset-0 bg-grid opacity-20" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="font-display text-2xl font-bold text-white/90 drop-shadow md:text-3xl">
                      {p.name}
                    </span>
                  </div>
                </div>
                <div className="p-7">
                  <h3 className="font-display text-xl font-semibold">{p.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {p.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-full glass-tag px-2.5 py-1 text-xs font-medium"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <CTASection />
    </Layout>
  );
}