"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDownRight, Sparkles } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

const PIXEL_TILES = [
  { color: "#DDAD95", label: "C++" },
  { color: "#B0AEC6", label: "TS" },
  { color: "#7DA3BB", label: "3D" },
  { color: "#9EB7A8", label: "UI" },
  { color: "#D8B68A", label: "AI" },
];

const ORBIT_LOGOS = [
  {
    name: "C++",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg",
    pos: "-top-3 left-1/2 -translate-x-1/2",
  },
  {
    name: "TypeScript",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg",
    pos: "top-1/4 -right-3",
  },
  {
    name: "React",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",
    pos: "bottom-8 -right-2",
  },
  {
    name: "Next.js",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg",
    pos: "-bottom-3 left-1/2 -translate-x-1/2",
  },
  {
    name: "Three.js",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/threejs/threejs-original.svg",
    pos: "bottom-8 -left-2",
  },
  {
    name: "C#",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/csharp/csharp-original.svg",
    pos: "top-1/4 -left-3",
  },
];

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReduced) return;

      // Opening Tidewell-style entrance choreography
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(".hero-tile", {
        y: 28,
        scale: 0.65,
        rotate: -14,
        opacity: 0,
        stagger: 0.065,
        duration: 0.72,
      })
        .from(
          ".hero-plane",
          {
            x: -160,
            y: 54,
            rotate: -20,
            opacity: 0,
            duration: 1.05,
            ease: "power2.out",
          },
          "-=0.45"
        )
        .from(
          ".hero-line",
          {
            yPercent: 112,
            opacity: 0,
            stagger: 0.1,
            duration: 0.9,
          },
          "-=0.7"
        )
        .from(
          ".hero-portrait-wrap",
          {
            scale: 0.78,
            rotate: -8,
            opacity: 0,
            duration: 1.0,
            ease: "power3.out",
          },
          "-=0.75"
        )
        .from(
          ".hero-meta",
          {
            y: 18,
            opacity: 0,
            stagger: 0.07,
            duration: 0.7,
          },
          "-=0.55"
        );

      // Gentle infinite orbital rotation on the tech-logo halo ring
      gsap.to(".hero-orbit-ring", {
        rotate: 360,
        duration: 28,
        ease: "none",
        repeat: -1,
      });

      gsap.to(".hero-orbit-badge", {
        rotate: -360,
        duration: 28,
        ease: "none",
        repeat: -1,
      });

      // Continuous scroll-scrubbed exit choreography
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.7,
        },
      });

      scrollTl
        .to(".hero-headline-1", { xPercent: -7, opacity: 0.25 }, 0)
        .to(".hero-headline-2", { xPercent: 9, opacity: 0.25 }, 0)
        .to(".hero-headline-3", { xPercent: -5, opacity: 0.25 }, 0)
        .to(
          ".hero-portrait-wrap",
          { y: -64, scale: 0.86, rotate: 10, opacity: 0.12 },
          0
        )
        .to(
          ".hero-plane",
          { x: 220, y: -90, rotate: 18, scale: 1.15, opacity: 0 },
          0
        )
        .to(
          ".hero-tile",
          {
            y: (i: number) => -30 - i * 14,
            rotate: (i: number) => (i % 2 === 0 ? 18 : -18),
            opacity: 0,
          },
          0
        )
        .to(".hero-body-block", { y: -45, opacity: 0.1 }, 0);
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Subtle magnetic cursor follow on the circular portrait
  const handlePortraitMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = portraitRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) / rect.width;
    const dy = (e.clientY - (rect.top + rect.height / 2)) / rect.height;
    gsap.to(el, {
      x: dx * 18,
      y: dy * 18,
      duration: 0.5,
      ease: "power2.out",
    });
  };

  const handlePortraitLeave = () => {
    if (!portraitRef.current) return;
    gsap.to(portraitRef.current, {
      x: 0,
      y: 0,
      duration: 0.7,
      ease: "elastic.out(1, 0.5)",
    });
  };

  const scrollToWorks = () => {
    const el = document.getElementById("works");
    if (!el) return;
    if (window.__lenis) {
      window.__lenis.scrollTo(el, { duration: 1.25 });
    } else {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative z-20 flex min-h-[100svh] flex-col justify-between overflow-hidden px-5 pt-22 pb-6 md:px-10 md:pt-24 md:pb-8"
    >
      {/* Top Editorial Chapter Bar */}
      <div className="mx-auto flex w-full max-w-[1400px] flex-wrap items-center justify-between gap-4 border-b pb-3.5 hairline">
        <div className="flex items-center gap-2.5">
          {PIXEL_TILES.map((tile) => (
            <span
              key={tile.label}
              className="hero-tile inline-flex h-8 w-8 items-center justify-center rounded-lg font-mono text-[10px] font-medium text-[#1F2430] shadow-xs will-change-transform"
              style={{ backgroundColor: tile.color }}
            >
              {tile.label}
            </span>
          ))}
          <span className="hero-meta ml-2 font-mono text-xs tracking-wider text-[#5C6270] uppercase">
            Chapter 01 · Code in Motion
          </span>
        </div>

        {/* Tidewell-inspired flying paper plane motif */}
        <div className="hero-plane hidden items-center gap-3 text-[#5C6270] will-change-transform sm:flex">
          <svg
            width="44"
            height="24"
            viewBox="0 0 42 22"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M2 18L40 2L26 20L19 13L2 18Z"
              stroke="#1F2430"
              strokeWidth="1.25"
              strokeLinejoin="round"
              fill="#F8F5F3"
            />
            <path d="M40 2L19 13" stroke="#1F2430" strokeWidth="1.25" />
          </svg>
          <span className="font-mono text-[11px] tracking-widest uppercase">
            {PROFILE.university.split("(")[0].trim()}
          </span>
        </div>
      </div>

      {/* Main Editorial Display Headline + Circular Portrait with Orbiting Tech Logos */}
      <div className="mx-auto my-auto grid w-full max-w-[1400px] grid-cols-1 items-center gap-8 py-4 lg:grid-cols-12 md:py-6">
        <div className="order-2 lg:order-1 lg:col-span-7">
          <p className="hero-meta mb-3.5 inline-flex items-center gap-2 rounded-full border border-[#1F2430]/12 bg-[#F8F5F3]/85 px-4 py-1 font-mono text-xs text-[#1F2430] backdrop-blur-sm">
            <Sparkles className="h-3.5 w-3.5 text-[#7DA3BB]" />
            <span>{PROFILE.availability}</span>
          </p>

          <h1 className="text-[clamp(2.6rem,6.4vw,5.8rem)] leading-[0.94] font-semibold tracking-[-0.04em] text-[#1F2430]">
            <span className="hero-headline-1 block overflow-hidden pb-1 will-change-transform">
              <span className="hero-line block">Khorn Chitra</span>
            </span>
            <span className="hero-headline-2 block overflow-hidden pb-1.5 will-change-transform">
              <span className="hero-line block font-serif text-[1.06em] font-normal italic text-[#1F2430]/90">
                Creative Web &amp;
              </span>
            </span>
            <span className="hero-headline-3 block overflow-hidden pb-1 will-change-transform">
              <span className="hero-line block">Software Craft.</span>
            </span>
          </h1>

          <div className="hero-body-block will-change-transform">
            <p className="hero-meta mt-4 max-w-xl text-sm leading-relaxed text-[#434957] md:text-base">
              {PROFILE.aboutShort}
            </p>

            <div className="hero-meta mt-6 flex flex-wrap items-center gap-4">
              <button
                onClick={scrollToWorks}
                className="group inline-flex cursor-pointer items-center gap-3 rounded-full bg-[#1F2430] px-6 py-3 text-sm font-medium text-[#F1ECEA] transition-transform duration-300 hover:-translate-y-0.5"
              >
                <span>Explore Selected Works</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </button>
              <a
                href="#experience"
                className="inline-flex items-center gap-2 rounded-full border border-[#1F2430]/20 bg-[#F8F5F3]/85 px-5 py-3 font-mono text-xs tracking-wider text-[#1F2430] uppercase backdrop-blur-sm transition-colors hover:border-[#1F2430]"
              >
                Experience &amp; Stack
              </a>
            </div>
          </div>
        </div>

        {/* Right: Magnetic Circular Portrait Framed by Orbiting Original Tech Logos */}
        <div
          className="hero-portrait-wrap order-1 flex items-center justify-center lg:order-2 lg:col-span-5 will-change-transform"
          onMouseMove={handlePortraitMove}
          onMouseLeave={handlePortraitLeave}
        >
          <div
            ref={portraitRef}
            className="relative flex h-[240px] w-[240px] items-center justify-center sm:h-[300px] sm:w-[300px] lg:h-[330px] lg:w-[330px]"
          >
            {/* Rotating Dashed Orbital Ring + Original Tech Logo Badges */}
            <div className="hero-orbit-ring pointer-events-none absolute inset-0 rounded-full border border-dashed border-[#1F2430]/20">
              {ORBIT_LOGOS.map((item) => (
                <div
                  key={item.name}
                  className={`hero-orbit-badge absolute flex h-9 w-9 items-center justify-center rounded-full border border-[#1F2430]/12 bg-[#F8F5F3]/95 p-2 shadow-md backdrop-blur-sm sm:h-10 sm:w-10 ${item.pos}`}
                >
                  <img
                    src={item.src}
                    alt={`${item.name} logo`}
                    className="h-full w-full object-contain"
                  />
                </div>
              ))}
            </div>

            {/* Inner Coastal Gradient Ring + Crisp Circular Studio Portrait */}
            <div className="relative h-[185px] w-[185px] rounded-full bg-gradient-to-tr from-[#DDAD95] via-[#B0AEC6] to-[#7DA3BB] p-[4px] shadow-[0_28px_70px_-24px_rgba(31,36,48,0.45)] sm:h-[234px] sm:w-[234px] lg:h-[258px] lg:w-[258px]">
              <div className="h-full w-full overflow-hidden rounded-full bg-[#12141B] p-[3px]">
                <img
                  src={PROFILE.avatar}
                  alt={PROFILE.name}
                  className="h-full w-full rounded-full object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Editorial Index Strip */}
      <div className="mx-auto grid w-full max-w-[1400px] grid-cols-2 gap-4 border-t pt-4 hairline md:grid-cols-4">
        <div className="hero-meta">
          <p className="font-mono text-[10px] tracking-[0.18em] text-[#5C6270] uppercase">
            Core Languages
          </p>
          <p className="mt-1 text-sm font-medium text-[#1F2430]">
            C · C++ · C# · TypeScript
          </p>
        </div>
        <div className="hero-meta">
          <p className="font-mono text-[10px] tracking-[0.18em] text-[#5C6270] uppercase">
            Motion &amp; 3D
          </p>
          <p className="mt-1 text-sm font-medium text-[#1F2430]">
            Next.js · GSAP · Three.js · Lenis
          </p>
        </div>
        <div className="hero-meta">
          <p className="font-mono text-[10px] tracking-[0.18em] text-[#5C6270] uppercase">
            Shipped Projects
          </p>
          <p className="mt-1 text-sm font-medium text-[#1F2430]">
            05 Real Software Builds
          </p>
        </div>
        <div className="hero-meta flex items-end justify-start md:justify-end">
          <span className="font-mono text-[11px] tracking-[0.18em] text-[#5C6270] uppercase">
            Scroll to begin story ↓
          </span>
        </div>
      </div>
    </section>
  );
}
