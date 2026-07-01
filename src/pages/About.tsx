import { useEffect } from "react";
import {
  Target,
  Compass,
  Briefcase,
  Cpu,
  Rocket,
  Layers,
  ShieldCheck,
  LifeBuoy,
} from "lucide-react";
import { Layout } from "@/components/Layout";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { CTASection } from "@/components/CTASection";

export default function About() {
  useEffect(() => {
    document.title = "About VirtualVue — Modern Digital Engineering Studio";
  }, []);
  return (
    <Layout>
      <section className="container-page py-20 md:py-28">
        <SectionHeading
          eyebrow="About us"
          title="We engineer the digital backbone of modern businesses."
          description="VirtualVue is a digital engineering studio helping startups, local businesses and growing companies build software that performs — without the enterprise overhead."
        />
      </section>

      <section className="container-page pb-8">
        <div className="grid gap-5 md:grid-cols-3">
          {[
            { icon: Briefcase, title: "Who we are", text: "A multidisciplinary team of engineers, designers and strategists obsessed with quality, speed and outcomes." },
            { icon: Target, title: "Our mission", text: "To make world-class digital products accessible to every ambitious business — not just the Fortune 500." },
            { icon: Compass, title: "Our vision", text: "A future where every business — large or small — runs on intelligent, beautifully crafted software." },
          ].map((c, i) => (
            <Reveal key={c.title} delay={i * 0.08}>
              <div className="h-full rounded-2xl glass-card glass-card-hover p-7">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl glass-icon">
                  <c.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-display text-xl font-semibold">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container-page py-20 md:py-28">
        <SectionHeading
          eyebrow="Why choose us"
          title="Why VirtualVue"
          description="Six reasons businesses keep choosing VirtualVue as their long-term digital partner."
        />
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {[
            { icon: Briefcase, title: "Business focused", text: "Every decision tied to revenue, retention or efficiency — not vanity tech." },
            { icon: Cpu, title: "Modern technology", text: "Type-safe stacks, edge infra and AI-native tooling, applied with discipline." },
            { icon: Rocket, title: "Fast delivery", text: "Most engagements ship a usable v1 within weeks, not quarters." },
            { icon: Layers, title: "Scalable architecture", text: "Designed today for the workload you'll have in two years." },
            { icon: ShieldCheck, title: "Secure solutions", text: "Security and privacy baked into the foundation, not bolted on later." },
            { icon: LifeBuoy, title: "Long-term support", text: "Predictable maintenance retainers so your product keeps compounding." },
          ].map((f, i) => (
            <Reveal key={f.title} delay={i * 0.05}>
              <div className="group relative h-full overflow-hidden rounded-2xl glass-card glass-card-hover p-7">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl glass-icon text-white transition-colors group-hover:bg-white group-hover:text-black">
                  <f.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <CTASection />
    </Layout>
  );
}