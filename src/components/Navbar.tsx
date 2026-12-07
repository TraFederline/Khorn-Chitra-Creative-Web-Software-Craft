"use client";

import { useEffect, useState } from "react";
import { PROFILE } from "@/data/portfolio";

const NAV_LINKS = [
  { id: "hero", label: "Story" },
  { id: "works", label: "Works" },
  { id: "reels", label: "Reels" },
  { id: "experience", label: "Experience" },
  { id: "manifesto", label: "Manifesto" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [active, setActive] = useState("hero");
  const [darkBand, setDarkBand] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const max = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      setProgress(Math.min(1, Math.max(0, y / max)));

      const expEl = document.getElementById("experience");
      if (expEl) {
        const rect = expEl.getBoundingClientRect();
        setDarkBand(rect.top <= -180 && rect.bottom >= 72);
      }

      const threshold = window.innerHeight * 0.38;
      let current = "hero";
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (el && el.getBoundingClientRect().top <= threshold) {
          current = link.id;
        }
      }
      setActive(current);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleJump = (id: string) => {
    if (id === "hero") {
      if (window.__lenis) {
        window.__lenis.scrollTo(0, { duration: 1.0, force: true });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }
    const el = document.getElementById(id);
    if (!el) return;
    if (window.__lenis) {
      window.__lenis.scrollTo(el, { duration: 1.2, force: true });
    } else {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-5 py-4 md:px-10 md:py-6">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4">
        {/* Circular Portrait Logo & Wordmark */}
        <button
          onClick={() => handleJump("hero")}
          className={`group flex items-center gap-3 text-left transition-colors duration-300 ${
            darkBand ? "text-[#F1ECEA]" : "text-[#1F2430]"
          }`}
          aria-label="Scroll to top"
        >
          <span
            className={`relative h-10 w-10 overflow-hidden rounded-full border shadow-sm transition-all duration-300 group-hover:scale-105 ${
              darkBand
                ? "border-[#DDAD95]/75 bg-[#12141B]"
                : "border-[#1F2430]/20 bg-[#F8F5F3]"
            }`}
          >
            <img
              src={PROFILE.logoAvatar}
              alt={`${PROFILE.name} logo`}
              className="h-full w-full rounded-full object-cover"
            />
          </span>
          <span className="hidden flex-col sm:flex">
            <span className="text-xs font-semibold tracking-[0.16em] uppercase">
              {PROFILE.name}
            </span>
            <span className="font-mono text-[10px] opacity-65">
              Cambodia · Creative Dev
            </span>
          </span>
        </button>

        {/* Center Floating Pill */}
        <nav
          aria-label="Primary navigation"
          className={`hidden items-center gap-1 rounded-full border px-1.5 py-1.5 backdrop-blur-md transition-colors duration-300 md:flex ${
            darkBand
              ? "border-[#F1ECEA]/15 bg-[#12141B]/75 text-[#F1ECEA]"
              : "border-[#1F2430]/12 bg-[#F8F5F3]/75 text-[#1F2430]"
          }`}
        >
          {NAV_LINKS.map((link) => {
            const isActive = active === link.id;
            return (
              <button
                key={link.id}
                onClick={() => handleJump(link.id)}
                className={`rounded-full px-4 py-1.5 text-xs font-medium tracking-wide transition-all duration-300 ${
                  isActive
                    ? darkBand
                      ? "bg-[#F1ECEA] text-[#12141B]"
                      : "bg-[#1F2430] text-[#F1ECEA]"
                    : "opacity-70 hover:opacity-100"
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* Right Scroll Progress & Availability */}
        <div
          className={`flex items-center gap-3 transition-colors duration-300 ${
            darkBand ? "text-[#F1ECEA]" : "text-[#1F2430]"
          }`}
        >
          <div className="hidden items-center gap-2 font-mono text-[11px] opacity-75 lg:flex">
            <span className="h-2 w-2 rounded-full bg-[#9EB7A8]" />
            <span>{Math.round(progress * 100).toString().padStart(2, "0")}%</span>
          </div>
          <button
            onClick={() => handleJump("contact")}
            className={`rounded-full border px-4 py-2 font-mono text-[11px] font-medium tracking-wider uppercase transition-all duration-300 ${
              darkBand
                ? "border-[#F1ECEA]/25 bg-[#F1ECEA]/10 text-[#F1ECEA] hover:bg-[#F1ECEA] hover:text-[#12141B]"
                : "border-[#1F2430]/20 bg-[#F8F5F3]/80 text-[#1F2430] hover:bg-[#1F2430] hover:text-[#F1ECEA]"
            }`}
          >
            Let&apos;s Talk
          </button>
        </div>
      </div>
    </header>
  );
}
