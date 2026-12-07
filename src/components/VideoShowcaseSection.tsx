"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Film } from "lucide-react";
import { VIDEO_REELS } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

export default function VideoShowcaseSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!sectionRef.current || !trackRef.current) return;

    // Auto-play videos smoothly when section enters viewport
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          videoRefs.current.forEach((vid) => {
            if (!vid) return;
            if (entry.isIntersecting) {
              vid.play().catch(() => {});
            } else {
              vid.pause();
            }
          });
        });
      },
      { threshold: 0.1 }
    );
    observer.observe(sectionRef.current);

    if (prefersReduced) {
      return () => observer.disconnect();
    }

    const ctx = gsap.context(() => {
      const track = trackRef.current!;
      const getScrollDistance = () =>
        Math.max(400, track.scrollWidth - window.innerWidth + 80);

      // Pure automated horizontal scroll-to-left filmstrip (Desktop + Phone)
      const horizTween = gsap.to(track, {
        x: () => -getScrollDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: () => `+=${getScrollDistance() * 1.15}`,
          pin: true,
          anticipatePin: 1,
          refreshPriority: 3,
          scrub: 0.65,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progressBarRef.current) {
              progressBarRef.current.style.transform = `scaleX(${Math.max(0.05, self.progress)})`;
            }
            const idx = Math.min(
              VIDEO_REELS.length - 1,
              Math.round(self.progress * (VIDEO_REELS.length - 1))
            );
            setActiveIndex((prev) => (prev === idx ? prev : idx));
          },
        },
      });

      // Subtle continuous 3D scale & tilt focus as each video glides to the left
      gsap.utils.toArray<HTMLElement>(".reel-slide").forEach((slide, i) => {
        gsap.fromTo(
          slide,
          {
            scale: i === 0 ? 1 : 0.9,
            rotateY: i === 0 ? 0 : 8,
            y: i === 0 ? 0 : 22,
          },
          {
            scale: 1,
            rotateY: 0,
            y: 0,
            ease: "none",
            scrollTrigger: {
              trigger: slide,
              containerAnimation: horizTween,
              start: "left 92%",
              end: "center 52%",
              scrub: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => {
      observer.disconnect();
      ctx.revert();
    };
  }, []);

  const currentReel = VIDEO_REELS[activeIndex];

  return (
    <section
      id="reels"
      ref={sectionRef}
      className="relative z-20 flex h-[100svh] flex-col justify-between overflow-hidden border-t bg-[#F1ECEA]/95 py-20 hairline md:py-22"
    >
      {/* Top Editorial Header (Purely Informational — Zero Buttons) */}
      <div className="mx-auto flex w-full max-w-[1400px] items-end justify-between gap-4 px-5 md:px-10">
        <div>
          <p className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-[#5C6270] uppercase">
            <Film className="h-3.5 w-3.5 text-[#7DA3BB]" />
            <span>Completed Websites · Scroll-Driven Reel</span>
          </p>
          <h2 className="mt-1.5 text-3xl font-semibold tracking-[-0.03em] text-[#1F2430] md:text-5xl">
            Live Builds{" "}
            <span className="font-serif font-normal italic text-[#7DA3BB]">
              in Motion
            </span>
          </h2>
        </div>

        <div className="flex flex-col items-end gap-2">
          <div className="font-mono text-xs tracking-widest text-[#1F2430]">
            <span>{currentReel.index}</span>
            <span className="mx-1.5 opacity-35">/</span>
            <span className="opacity-55">0{VIDEO_REELS.length}</span>
          </div>
          <div className="h-1 w-28 overflow-hidden rounded-full bg-[#1F2430]/12 sm:w-44">
            <div
              ref={progressBarRef}
              className="h-full w-full origin-left rounded-full bg-[#1F2430]"
              style={{ transform: "scaleX(0.05)" }}
            />
          </div>
        </div>
      </div>

      {/* Horizontal Automated Scroll-to-Left Cinema Filmstrip */}
      <div className="my-auto w-full overflow-visible py-4 [perspective:1400px]">
        <div
          ref={trackRef}
          className="flex w-max items-center gap-6 px-5 will-change-transform md:gap-10 md:px-12"
        >
          {VIDEO_REELS.map((reel, idx) => (
            <article
              key={reel.id}
              className="reel-slide w-[84vw] shrink-0 overflow-hidden rounded-[24px] border border-[#1F2430]/14 bg-[#12141B] text-[#F1ECEA] shadow-[0_32px_70px_-28px_rgba(18,20,27,0.42)] will-change-transform sm:w-[70vw] lg:w-[58vw] lg:max-w-[780px]"
            >
              {/* Minimal Cinema Chrome Header */}
              <div className="flex items-center justify-between border-b border-[#F1ECEA]/10 bg-[#181B24] px-4 py-2.5">
                <div className="flex items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: reel.accent }}
                  />
                  <span className="font-mono text-[11px] text-[#F1ECEA]/75">
                    {reel.index} · {reel.title}
                  </span>
                </div>
                <span className="font-mono text-[10px] tracking-wider text-[#F1ECEA]/50 uppercase">
                  {reel.subtitle}
                </span>
              </div>

              {/* Clean Full-Bleed Auto-Playing Video (Zero Overlay Buttons) */}
              <div className="relative aspect-[16/9] w-full bg-[#0D1017]">
                <video
                  ref={(el) => {
                    videoRefs.current[idx] = el;
                  }}
                  src={reel.src}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  className="h-full w-full object-cover"
                />
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Bottom Live Caption Bar */}
      <div className="mx-auto flex w-full max-w-[1400px] items-center justify-between gap-4 px-5 font-mono text-[11px] text-[#5C6270] md:px-10">
        <span>
          Now showing:{" "}
          <strong className="text-[#1F2430]">{currentReel.title}</strong> —{" "}
          {currentReel.subtitle}
        </span>
        <span className="hidden tracking-[0.16em] uppercase sm:inline">
          Keep scrolling ←
        </span>
      </div>
    </section>
  );
}
