import { useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ShieldCheck, Zap, Layers, ArrowRight } from "lucide-react";
import { Layout } from "@/components/Layout";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { CTASection } from "@/components/CTASection";
import { SERVICES } from "@/lib/services";
import Beams from "@/components/Beams";

export default function Index() {
  useEffect(() => {
    document.title = "VirtualVue — Websites, Software, AI & Cloud for Modern Businesses";
  }, []);
  return (
    <Layout>
      <Hero />
      <ServicesPreview />
      <WhyVirtualVue />
      <CTASection />
    </Layout>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden bg-black -mt-16 md:-mt-20 h-svh flex items-center">
      {/* Beams Background inside Hero only (covers the Galaxy background at the top) */}
      <div className="absolute inset-0 w-full h-full z-0 pointer-events-none">
        <Beams
          beamWidth={3}
          beamHeight={30}
          beamNumber={20}
          lightColor="#ffffff"
          speed={2}
          noiseIntensity={1.75}
          scale={0.2}
          rotation={30}
        />
      </div>

      <div className="container-page relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-4xl text-center"
        >
          <h1 className="font-display text-4xl font-bold tracking-tight text-balance text-white md:text-7xl drop-shadow-lg">
            Connecting Every Business to the Internet
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base text-zinc-200 text-balance md:text-lg drop-shadow">
            We build modern digital solutions that help businesses grow, automate, and stand out online.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition-all hover:bg-zinc-200"
            >
              Let's Talk
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              Our Services
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function ServicesPreview() {
  return (
    <section id="services" className="container-page py-20 md:py-28">
      <SectionHeading
        eyebrow="What we do"
        title="Everything your business needs to win online"
        description="One partner across web, software, AI, cloud, automation and marketing — built to enterprise standards."
      />
      <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((s, i) => (
          <Reveal key={s.slug} delay={i * 0.06}>
            <div className="group relative h-full overflow-hidden rounded-2xl glass-card glass-card-hover p-7">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl glass-icon text-white transition-colors group-hover:bg-white group-hover:text-black">
                <s.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold tracking-tight">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.description}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function WhyVirtualVue() {
  const features = [
    { icon: ShieldCheck, title: "Enterprise-grade security", text: "Hardened code, audited dependencies, secure infra by default." },
    { icon: Zap, title: "Fast delivery", text: "Tight feedback loops and 2-week sprints get you live faster." },
    { icon: Layers, title: "Scalable architecture", text: "Built to handle your next 10x without a rewrite." },
  ];
  return (
    <section className="container-page py-20 md:py-28">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div>
          <SectionHeading
            eyebrow="Why VirtualVue"
            title="A serious partner for businesses that mean business."
            description="We combine the discipline of an enterprise team with the speed of a modern studio — so you get reliability without slowing down."
            align="left"
          />
        </div>
        <div className="grid gap-4">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.08}>
              <div className="flex gap-4 rounded-2xl glass-card glass-card-hover p-6">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl glass-icon text-white">
                  <f.icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold">{f.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{f.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}