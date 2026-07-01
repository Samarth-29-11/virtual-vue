import type { ReactNode } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { GlobalBackground } from "./GlobalBackground";

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="relative flex min-h-screen flex-col">
      <GlobalBackground />
      <div className="relative z-10 flex min-h-screen flex-col">
        <Header />
        <main className="flex-1 pt-16 md:pt-20">{children}</main>
        <Footer />
      </div>
    </div>
  );
}