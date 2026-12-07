"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUp, ArrowUpRight, Mail, MapPin } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

const CONTACT_CARDS = [
  {
    label: "Email",
    value: PROFILE.links.emailDisplay,
    href: PROFILE.links.email,
    accent: "#DDAD95",
  },
  {
    label: "GitHub",
    value: PROFILE.links.githubDisplay,
    href: PROFILE.links.github,
    accent: "#B0AEC6",
  },
  {
    label: "LinkedIn",
    value: PROFILE.links.linkedinDisplay,
    href: PROFILE.links.linkedin,
    accent: "#7DA3BB",
  },
  {
    label: "Telegram",
    value: PROFILE.links.telegramDisplay,
    href: PROFILE.links.telegram,
    accent: "#9EB7A8",
  },
];

export default function ContactSection() {
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !footerRef.current) return;

    const ctx = gsap.context(() => {
      // Scroll-scrubbed converging display headline
      gsap.fromTo(
        ".contact-line-1",
        { xPercent: -8, opacity: 0.25 },
        {
          xPercent: 0,
          opacity: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 92%",
            end: "top 35%",
            scrub: 0.6,
          },
        }
      );

      gsap.fromTo(
        ".contact-line-2",
        { xPercent: 8, opacity: 0.25 },
        {
          xPercent: 0,
          opacity: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 92%",
            end: "top 35%",
            scrub: 0.6,
          },
        }
      );

      // Scroll-scrubbed 3D staggered fan-in for all 4 contact cards (Desktop + Phone)
      gsap.utils.toArray<HTMLElement>(".contact-card-scrub").forEach((card, i) => {
        gsap.fromTo(
          card,
          {
            y: 56 + i * 12,
            rotateZ: i % 2 === 0 ? -4 : 4,
            scale: 0.9,
            opacity: 0.2,
          },
          {
            y: 0,
            rotateZ: 0,
            scale: 1,
            opacity: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              start: "top 98%",
              end: "top 64%",
              scrub: 0.6,
            },
          }
        );
      });

      // Scroll-scrubbed expanding bottom hairline rule
      gsap.fromTo(
        ".contact-divider",
        { scaleX: 0.08 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ".contact-divider",
            start: "top 98%",
            end: "top 75%",
            scrub: 0.5,
          },
        }
      );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      id="contact"
      ref={footerRef}
      className="relative z-20 overflow-hidden border-t bg-[#F1ECEA]/95 px-5 pt-24 pb-12 hairline md:px-10 md:pt-32"
    >
      <div className="mx-auto max-w-[1400px]">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs tracking-[0.2em] text-[#5C6270] uppercase">
              Chapter 05 · Start a Conversation
            </p>
            <h2 className="mt-4 text-4xl leading-[0.98] font-semibold tracking-[-0.035em] text-[#1F2430] md:text-7xl">
              <span className="contact-line-1 block will-change-transform">
                Let&apos;s build something
              </span>
              <span className="contact-line-2 block will-change-transform">
                <span className="font-serif font-normal italic text-[#7DA3BB]">
                  memorable
                </span>{" "}
                together.
              </span>
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#434957]">
              Whether it&apos;s a brand website with bespoke motion, a Next.js
              web application, or a software engineering collaboration in
              Cambodia and beyond—I&apos;d love to hear about it.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={PROFILE.links.email}
                className="inline-flex items-center gap-3 rounded-full bg-[#1F2430] px-7 py-3.5 text-sm font-medium text-[#F1ECEA] transition-transform duration-300 hover:-translate-y-0.5"
              >
                <Mail className="h-4 w-4" />
                <span>Send a Message</span>
              </a>
              <span className="inline-flex items-center gap-2 font-mono text-xs text-[#5C6270]">
                <MapPin className="h-3.5 w-3.5" />
                {PROFILE.location} · GMT+7
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5">
            {CONTACT_CARDS.map((card) => (
              <a
                key={card.label}
                href={card.href}
                target={card.href.startsWith("http") ? "_blank" : undefined}
                rel={card.href.startsWith("http") ? "noreferrer" : undefined}
                className="contact-card-scrub group flex flex-col justify-between rounded-[22px] border border-[#1F2430]/10 bg-[#F8F5F3] p-6 transition-colors duration-300 hover:border-[#1F2430]/30 will-change-transform"
              >
                <div className="flex items-center justify-between">
                  <span
                    className="h-3 w-3 rounded-full"
                    style={{ backgroundColor: card.accent }}
                  />
                  <ArrowUpRight className="h-4 w-4 text-[#5C6270] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#1F2430]" />
                </div>
                <div className="mt-8">
                  <span className="block font-mono text-[10px] tracking-widest text-[#5C6270] uppercase">
                    {card.label}
                  </span>
                  <span className="mt-1 block truncate text-sm font-medium text-[#1F2430]">
                    {card.value}
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Expanding Hairline + Footer Bar */}
        <div className="contact-divider mt-20 h-px w-full origin-left bg-[#1F2430]/15 will-change-transform" />
        <div className="flex flex-wrap items-center justify-between gap-4 pt-8">
          <p className="font-mono text-xs text-[#5C6270]">
            © {new Date().getFullYear()} {PROFILE.name} · Built with Next.js,
            TypeScript, Tailwind CSS, GSAP &amp; Three.js.
          </p>
          <button
            onClick={scrollTop}
            className="inline-flex items-center gap-2 rounded-full border border-[#1F2430]/15 bg-[#F8F5F3] px-4 py-2 font-mono text-xs text-[#1F2430] transition-colors hover:bg-[#1F2430] hover:text-[#F1ECEA]"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
