"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, CheckCircle2, Layers } from "lucide-react";
import { PROJECTS } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

export default function WorksSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  // Position all 5 desktop cards smoothly from continuous float focus position (0..4)
  const layoutCards = (focusPos: number) => {
    cardRefs.current.forEach((el, idx) => {
      if (!el) return;
      const offset = idx - focusPos;
      const absOff = Math.abs(offset);

      // True 3D perspective fan + orbital tilt + depth sweep
      const rotateZ = offset * 8.5;
      const rotateY = Math.max(-28, Math.min(28, offset * -14));
      const tx = offset * 52 + Math.sin(offset * 1.1) * 20;
      const ty = absOff * 22 + (offset < 0 ? -absOff * 28 : 0);
      const scale = Math.max(0.76, 1 - absOff * 0.09);
      const opacity = absOff > 3.2 ? 0 : Math.max(0.25, 1 - absOff * 0.25);
      const zIndex = Math.round(50 - absOff * 10);

      el.style.transform = `perspective(1200px) translate3d(${tx}px, ${ty}px, 0) rotateZ(${rotateZ}deg) rotateY(${rotateY}deg) scale(${scale})`;
      el.style.opacity = String(opacity);
      el.style.zIndex = String(zIndex);
    });
  };

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!sectionRef.current || !pinRef.current) return;

    layoutCards(0);
    if (prefersReduced) return;

    const mm = gsap.matchMedia();

    // Desktop: Pinned 3D fanning deck scrubbed continuously across all 5 builds
    mm.add("(min-width: 1024px)", () => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: () => `+=${PROJECTS.length * 520}`,
        pin: pinRef.current,
        anticipatePin: 1,
        refreshPriority: 4,
        scrub: 0.45,
        onUpdate: (self) => {
          const floatPos = self.progress * (PROJECTS.length - 1);
          layoutCards(floatPos);
          if (progressBarRef.current) {
            progressBarRef.current.style.transform = `scaleX(${Math.max(0.04, self.progress)})`;
          }
          const nearest = Math.round(floatPos);
          setActiveIndex((prev) => (prev === nearest ? prev : nearest));
        },
      });
    });

    // Mobile & Tablet (< 1024px): Continuous scroll-scrubbed 3D card entrance + image parallax
    mm.add("(max-width: 1023px)", () => {
      gsap.utils.toArray<HTMLElement>(".mobile-work-card").forEach((card, i) => {
        gsap.fromTo(
          card,
          {
            y: 65,
            scale: 0.9,
            rotateZ: i % 2 === 0 ? -3.5 : 3.5,
            opacity: 0.25,
          },
          {
            y: 0,
            scale: 1,
            rotateZ: 0,
            opacity: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              start: "top 95%",
              end: "top 42%",
              scrub: 0.65,
            },
          }
        );

        const img = card.querySelector<HTMLElement>(".mobile-work-img");
        if (img) {
          gsap.fromTo(
            img,
            { scale: 1.18, yPercent: -6 },
            {
              scale: 1.0,
              yPercent: 6,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        }
      });
    });

    return () => mm.revert();
  }, []);

  const handleSelect = (idx: number) => {
    setActiveIndex(idx);
    layoutCards(idx);
  };

  const activeProject = PROJECTS[activeIndex];

  return (
    <section
      id="works"
      ref={sectionRef}
      className="relative z-20 border-t bg-[#F1ECEA]/88 hairline"
    >
      <div
        ref={pinRef}
        className="mx-auto flex min-h-[100svh] max-w-[1400px] flex-col justify-center px-5 py-20 md:px-10 lg:h-[100svh] lg:overflow-hidden lg:py-16"
      >
        {/* Chapter Header */}
        <div className="mb-8 flex flex-wrap items-end justify-between gap-6 border-b pb-5 hairline">
          <div>
            <p className="font-mono text-xs tracking-[0.2em] text-[#5C6270] uppercase">
              Chapter 02 · From Shore to Product
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-[#1F2430] md:text-5xl">
              Selected{" "}
              <span className="font-serif font-normal italic">Software</span>{" "}
              Works
            </h2>
          </div>

          {/* Index Pills + Continuous Scroll Track */}
          <div className="flex flex-col items-end gap-2.5">
            <div className="hidden flex-wrap items-center gap-2 lg:flex">
              {PROJECTS.map((project, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={project.id}
                    onClick={() => handleSelect(idx)}
                    className={`rounded-full px-3.5 py-1.5 font-mono text-xs transition-all duration-300 ${
                      isSelected
                        ? "bg-[#1F2430] text-[#F1ECEA] shadow-sm"
                        : "border border-[#1F2430]/15 bg-[#F8F5F3] text-[#1F2430]/75 hover:border-[#1F2430]/40"
                    }`}
                  >
                    {project.index}
                  </button>
                );
              })}
            </div>
            <div className="hidden h-1 w-48 overflow-hidden rounded-full bg-[#1F2430]/10 lg:block">
              <div
                ref={progressBarRef}
                className="h-full w-full origin-left rounded-full bg-[#1F2430] transition-transform duration-100"
                style={{ transform: "scaleX(0.04)" }}
              />
            </div>
          </div>
        </div>

        {/* Desktop Continuous Scroll-Scrubbed 3D Fanned Card Deck + Detail Stage */}
        <div className="hidden grid-cols-12 items-center gap-12 lg:grid">
          <div className="relative col-span-6 flex h-[500px] items-center justify-center">
            {PROJECTS.map((project, idx) => (
              <button
                key={project.id}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                type="button"
                onClick={() => handleSelect(idx)}
                aria-label={`Inspect ${project.title}`}
                style={{
                  backgroundColor: project.accent,
                  color: project.inkOnAccent,
                }}
                className="absolute flex h-[455px] w-[370px] flex-col justify-between overflow-hidden rounded-[28px] border border-[#1F2430]/12 p-5 text-left shadow-[0_28px_68px_-24px_rgba(31,36,48,0.34)] will-change-transform"
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-white/55 px-3 py-1 font-mono text-[10px] font-medium tracking-wider uppercase backdrop-blur-xs">
                    {project.index} · {project.category}
                  </span>
                  <span className="font-mono text-xs font-medium opacity-80">
                    {project.year}
                  </span>
                </div>

                <div className="my-3.5 overflow-hidden rounded-[18px] border border-black/10 bg-white/35 shadow-inner">
                  <img
                    src={project.image}
                    alt={`${project.title} preview`}
                    className="h-[220px] w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>

                <div>
                  <h3 className="text-2xl leading-tight font-semibold tracking-[-0.03em]">
                    {project.title}
                  </h3>
                  <p className="mt-0.5 text-xs opacity-80">{project.subtitle}</p>
                </div>

                <div className="mt-3 flex items-center justify-between border-t border-black/10 pt-3">
                  <div>
                    <span className="block font-mono text-[9px] tracking-widest uppercase opacity-65">
                      {project.metricLabel}
                    </span>
                    <span className="text-xs font-semibold">
                      {project.metricValue}
                    </span>
                  </div>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1F2430] text-[#F1ECEA]">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </button>
            ))}
          </div>

          <div className="col-span-6 flex flex-col justify-between rounded-[28px] border border-[#1F2430]/10 bg-[#F8F5F3]/92 p-9 shadow-xs backdrop-blur-md">
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 font-mono text-xs tracking-widest text-[#5C6270] uppercase">
                  <Layers className="h-3.5 w-3.5" />
                  Project {activeProject.index} / 0{PROJECTS.length}
                </span>
                <span
                  className="h-3.5 w-3.5 rounded-full transition-colors duration-300"
                  style={{ backgroundColor: activeProject.accent }}
                />
              </div>

              <h3 className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-[#1F2430]">
                {activeProject.title}
              </h3>
              <p className="mt-1 font-serif text-xl italic text-[#5C6270]">
                {activeProject.subtitle}
              </p>

              <p className="mt-5 text-base leading-relaxed text-[#434957]">
                {activeProject.summary}
              </p>

              <ul className="mt-6 space-y-2.5">
                {activeProject.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-[#1F2430]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#7DA3BB]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 border-t pt-6 hairline">
              <div className="flex flex-wrap gap-2">
                {activeProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full px-3.5 py-1 font-mono text-xs text-[#1F2430]"
                    style={{ backgroundColor: activeProject.accentSoft }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <p className="mt-4 font-mono text-[11px] text-[#5C6270]">
                Keep scrolling to glide through all 5 builds · Click any card to focus.
              </p>
            </div>
          </div>
        </div>

        {/* Mobile / Tablet Scroll-Scrubbed Animated Cards with Image Parallax */}
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:hidden">
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              className="mobile-work-card flex flex-col justify-between overflow-hidden rounded-[26px] border border-[#1F2430]/10 bg-[#F8F5F3] shadow-[0_18px_40px_-20px_rgba(31,36,48,0.22)] will-change-transform"
            >
              <div>
                <div className="relative h-56 w-full overflow-hidden">
                  <img
                    src={project.image}
                    alt={`${project.title} preview`}
                    className="mobile-work-img h-full w-full object-cover will-change-transform"
                  />
                  <span
                    className="absolute top-3 left-3 rounded-full px-3 py-1 font-mono text-[10px] font-medium uppercase shadow-xs"
                    style={{
                      backgroundColor: project.accent,
                      color: project.inkOnAccent,
                    }}
                  >
                    {project.index} · {project.category}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-semibold tracking-tight text-[#1F2430]">
                    {project.title}
                  </h3>
                  <p className="font-serif text-lg italic text-[#5C6270]">
                    {project.subtitle}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#434957]">
                    {project.summary}
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 border-t px-6 py-4 hairline">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full px-3 py-1 font-mono text-[11px] text-[#1F2430]"
                    style={{ backgroundColor: project.accentSoft }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
