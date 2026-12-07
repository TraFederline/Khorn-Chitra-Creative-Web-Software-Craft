"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MOTION_STUDIES } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

export default function ManifestoSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !sectionRef.current || !trackRef.current) {
      return;
    }

    const mm = gsap.matchMedia();

    // Desktop: Pinned horizontal scroll ribbon + kinetic word waves + popping pastel stickers
    mm.add("(min-width: 1024px)", () => {
      const track = trackRef.current!;
      const getScrollAmount = () => -(track.scrollWidth - window.innerWidth + 140);

      const horizTl = gsap.to(track, {
        x: getScrollAmount,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: () => `+=${Math.max(1500, track.scrollWidth - window.innerWidth + 240)}`,
          pin: true,
          anticipatePin: 1,
          refreshPriority: 0,
          scrub: 0.65,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (barRef.current) {
              barRef.current.style.transform = `scaleX(${Math.max(0.03, self.progress)})`;
            }
          },
        },
      });

      gsap.utils.toArray<HTMLElement>(".manifesto-word").forEach((word, i) => {
        gsap.fromTo(
          word,
          { y: i % 2 === 0 ? 34 : -34, skewX: i % 2 === 0 ? -5 : 5, opacity: 0.45 },
          {
            y: i % 2 === 0 ? -18 : 18,
            skewX: 0,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: word,
              containerAnimation: horizTl,
              start: "left 96%",
              end: "right 12%",
              scrub: true,
            },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>(".manifesto-sticker").forEach((card, i) => {
        gsap.fromTo(
          card,
          { y: i % 2 === 0 ? 58 : -58, rotate: i % 2 === 0 ? -11 : 11, scale: 0.84 },
          {
            y: i % 2 === 0 ? -28 : 28,
            rotate: i % 2 === 0 ? 6 : -6,
            scale: 1.02,
            ease: "none",
            scrollTrigger: {
              trigger: card,
              containerAnimation: horizTl,
              start: "left 95%",
              end: "right 10%",
              scrub: true,
            },
          }
        );
      });
    });

    // Phone & Tablet (< 1024px): Opposing scroll-scrubbed kinetic headline rows + popping pastel stickers!
    mm.add("(max-width: 1023px)", () => {
      gsap.fromTo(
        ".mobile-manifesto-row-1",
        { xPercent: -10 },
        {
          xPercent: 8,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.6,
          },
        }
      );

      gsap.fromTo(
        ".mobile-manifesto-row-2",
        { xPercent: 10 },
        {
          xPercent: -8,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.6,
          },
        }
      );

      gsap.utils.toArray<HTMLElement>(".mobile-manifesto-card").forEach((card, i) => {
        gsap.fromTo(
          card,
          {
            y: 52,
            rotateZ: i % 2 === 0 ? -5 : 5,
            scale: 0.88,
            opacity: 0.2,
          },
          {
            y: 0,
            rotateZ: i % 2 === 0 ? -1.2 : 1.2,
            scale: 1,
            opacity: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              start: "top 95%",
              end: "top 48%",
              scrub: 0.6,
            },
          }
        );
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="manifesto"
      ref={sectionRef}
      className="relative z-20 overflow-hidden bg-[#F1ECEA]/92 py-24 lg:flex lg:min-h-[100svh] lg:flex-col lg:justify-center lg:py-0"
    >
      <div className="mx-auto flex w-full max-w-[1400px] items-center justify-between gap-4 px-5 md:px-10">
        <p className="font-mono text-xs tracking-[0.2em] text-[#5C6270] uppercase">
          Chapter 04 · Design That Moves People
        </p>
        <div className="hidden h-1 w-40 overflow-hidden rounded-full bg-[#1F2430]/12 lg:block">
          <div
            ref={barRef}
            className="h-full w-full origin-left rounded-full bg-[#1F2430]"
            style={{ transform: "scaleX(0.03)" }}
          />
        </div>
      </div>

      {/* Desktop Horizontal Ribbon (Tidewell-inspired Manifesto with Kinetic Words & Floating Stickers) */}
      <div className="mt-10 hidden overflow-visible lg:block">
        <div
          ref={trackRef}
          className="flex w-max items-center gap-16 pl-10 pr-24 will-change-transform"
        >
          <span className="manifesto-word inline-block text-[clamp(4.5rem,9vw,8.5rem)] leading-none font-semibold tracking-[-0.04em] text-[#1F2430] uppercase will-change-transform">
            Build With{" "}
            <span className="font-serif font-normal italic text-[#7DA3BB]">
              Clarity
            </span>
          </span>

          <div
            className="manifesto-sticker w-72 rounded-[22px] border border-[#1F2430]/10 p-6 shadow-md will-change-transform"
            style={{ backgroundColor: MOTION_STUDIES[0].color }}
          >
            <span className="font-mono text-[10px] tracking-widest uppercase opacity-70">
              Motion Study 01
            </span>
            <h3 className="mt-1 text-2xl font-semibold text-[#1F2430]">
              {MOTION_STUDIES[0].title}
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[#1F2430]/80">
              {MOTION_STUDIES[0].focus}
            </p>
          </div>

          <span className="manifesto-word inline-block text-[clamp(4.5rem,9vw,8.5rem)] leading-none font-semibold tracking-[-0.04em] text-[#1F2430] uppercase will-change-transform">
            Animate With{" "}
            <span className="font-serif font-normal italic text-[#DDAD95]">
              Purpose
            </span>
          </span>

          <div className="flex items-center gap-6">
            {MOTION_STUDIES.slice(1, 4).map((study, i) => (
              <div
                key={study.title}
                className="manifesto-sticker w-60 rounded-[20px] border border-[#1F2430]/10 p-5 shadow-md will-change-transform"
                style={{ backgroundColor: study.color }}
              >
                <span className="font-mono text-[10px] tracking-widest uppercase opacity-70">
                  Motion Study 0{i + 2}
                </span>
                <h3 className="mt-1 text-xl font-semibold text-[#1F2430]">
                  {study.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#1F2430]/80">
                  {study.focus}
                </p>
              </div>
            ))}
          </div>

          <span className="manifesto-word inline-block text-[clamp(4.5rem,9vw,8.5rem)] leading-none font-semibold tracking-[-0.04em] text-[#1F2430] uppercase will-change-transform">
            Engineer For{" "}
            <span className="font-serif font-normal italic text-[#B0AEC6]">
              People.
            </span>
          </span>

          <div className="flex items-center gap-6">
            {MOTION_STUDIES.slice(4).map((study, i) => (
              <div
                key={study.title}
                className="manifesto-sticker w-64 rounded-[20px] border border-[#1F2430]/10 p-5 shadow-md will-change-transform"
                style={{ backgroundColor: study.color }}
              >
                <span className="font-mono text-[10px] tracking-widest uppercase opacity-70">
                  Motion Study 0{i + 5}
                </span>
                <h3 className="mt-1 text-xl font-semibold text-[#1F2430]">
                  {study.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#1F2430]/80">
                  {study.focus}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile / Tablet Kinetic Scroll-Scrubbed Manifesto */}
      <div className="mx-auto mt-8 max-w-[1400px] overflow-hidden px-5 md:px-10 lg:hidden">
        <div className="space-y-1">
          <div className="mobile-manifesto-row-1 text-4xl leading-[1.02] font-semibold tracking-[-0.03em] text-[#1F2430] uppercase will-change-transform md:text-6xl">
            Build With{" "}
            <span className="font-serif font-normal italic text-[#7DA3BB]">
              Clarity
            </span>
          </div>
          <div className="mobile-manifesto-row-2 text-4xl leading-[1.02] font-semibold tracking-[-0.03em] text-[#1F2430] uppercase will-change-transform md:text-6xl">
            Animate With{" "}
            <span className="font-serif font-normal italic text-[#DDAD95]">
              Purpose
            </span>
          </div>
        </div>
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {MOTION_STUDIES.map((study, i) => (
            <div
              key={study.title}
              className="mobile-manifesto-card rounded-2xl border border-[#1F2430]/10 p-5 shadow-sm will-change-transform"
              style={{ backgroundColor: study.color }}
            >
              <span className="font-mono text-[10px] tracking-widest uppercase opacity-70">
                Motion Study 0{i + 1}
              </span>
              <h3 className="mt-1 text-xl font-semibold text-[#1F2430]">
                {study.title}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#1F2430]/80">
                {study.focus}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Subcaption */}
      <div className="mx-auto mt-12 w-full max-w-[1400px] px-5 md:px-10">
        <p className="max-w-2xl font-mono text-xs leading-relaxed text-[#5C6270]">
          Inspired by studying 6 interactive web craft references from MotionSites.ai —
          translating scroll choreography, 3D spatial continuity, and crisp frontend
          architecture into real Cambodian web products.
        </p>
      </div>
    </section>
  );
}
