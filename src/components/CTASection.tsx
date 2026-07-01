import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Reveal } from "./Reveal";

export function CTASection() {
  return (
    <section className="container-page py-20 md:py-28">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl glass-card px-6 py-16 text-white shadow-elegant md:px-16 md:py-24">
          <div className="relative mx-auto max-w-2xl text-center">
            <h2 className="font-display text-3xl font-bold tracking-tight text-balance text-white md:text-5xl">
              Ready to build something amazing?
            </h2>
            <p className="mt-4 text-base text-zinc-300 text-balance md:text-lg">
              Let&apos;s scope your project in a free 30-minute consultation. No pitch, just a clear plan.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition-all hover:gap-3 hover:bg-zinc-200"
              >
                Get Free Consultation
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                to="/work"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                View Our Work
              </Link>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}