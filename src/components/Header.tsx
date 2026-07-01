import { Link, NavLink } from "react-router-dom";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/work", label: "Our Work" },
  { to: "/contact", label: "Let's Talk" },
] as const;

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed inset-x-0 top-0 z-50 flex justify-center p-4 transition-all duration-300 md:p-6 pointer-events-none">
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={`w-full max-w-5xl pointer-events-auto rounded-2xl border border-white/10 bg-black/50 px-4 shadow-lg backdrop-blur-xl transition-all duration-300 md:px-6 ${
          scrolled ? "py-2 bg-black/75 shadow-elegant" : "py-3"
        }`}
      >
        <div className="flex h-12 items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5">
            <img src="/virtualvue-logo.png" alt="VirtualVue" className="h-7 w-7 md:h-8 md:w-8" />
            <span className="font-display text-base font-bold tracking-tight text-white md:text-lg">
              VirtualVue
            </span>
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            {nav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  `group relative rounded-md px-3 py-1.5 text-xs font-semibold uppercase tracking-wider transition-colors hover:text-white ${
                    isActive ? "text-white" : "text-zinc-400"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {item.label}
                    <span
                      className={`absolute inset-x-3 -bottom-0.5 h-0.5 origin-left rounded-full bg-accent transition-transform duration-300 group-hover:scale-x-100 ${
                        isActive ? "scale-x-100" : "scale-x-0"
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <Link
            to="/contact"
            className="hidden items-center rounded-full bg-white px-5 py-2 text-xs font-bold text-black shadow-soft transition-all hover:bg-zinc-200 md:inline-flex"
          >
            Get Consultation
          </Link>

          <button
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md text-white hover:bg-white/10 md:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden border-t border-white/5 bg-transparent md:hidden"
            >
              <div className="flex flex-col gap-1 py-4">
                {nav.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    onClick={() => setOpen(false)}
                    end={item.to === "/"}
                    className={({ isActive }) =>
                      `rounded-md px-3 py-2.5 text-sm font-semibold uppercase tracking-wider transition-colors hover:bg-white/10 hover:text-white ${
                        isActive ? "bg-white/10 text-white" : "text-zinc-400"
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
                <Link
                  to="/contact"
                  onClick={() => setOpen(false)}
                  className="mt-2 inline-flex items-center justify-center rounded-full bg-white py-2.5 text-sm font-semibold text-black"
                >
                  Get Consultation
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </div>
  );
}