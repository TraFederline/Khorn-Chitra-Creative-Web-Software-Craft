"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ArrowRight, Sparkles } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { playCloudPartSfx, playIntroChime } from "@/lib/introAudio";

const SPOKEN_INTRO =
  "Welcome to my interactive portfolio. I am Khorn Chitra, a Creative Web Developer and aspiring Software Engineer from Cambodia. Step inside to explore my real-time 3D web craft, C, C++, and C# foundations, and five shipped software projects.";

const WORDS = SPOKEN_INTRO.split(" ");

export default function IntroLoader() {
  const [visible, setVisible] = useState(true);
  const [exiting, setExiting] = useState(false);
  const [stage, setStage] = useState<1 | 2>(1);
  const [revealedCount, setRevealedCount] = useState(0);
  const [showStartBtn, setShowStartBtn] = useState(false);

  const overlayRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const scene1Ref = useRef<HTMLDivElement>(null);
  const cloudLeftRef = useRef<HTMLDivElement>(null);
  const cloudRightRef = useRef<HTMLDivElement>(null);
  const snowCanvasRef = useRef<HTMLCanvasElement>(null);
  const fallbackTimerRef = useRef<number | null>(null);
  const boundarySeenRef = useRef(false);

  // Lock page scroll while intro is active
  useEffect(() => {
    if (!visible) return;
    document.body.style.overflow = "hidden";
    window.__lenis?.stop();

    return () => {
      document.body.style.overflow = "";
      window.__lenis?.start();
    };
  }, [visible]);

  // Festive Christmas snowfall + golden starlight canvas background
  useEffect(() => {
    if (!visible) return;
    const canvas = snowCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", onResize);

    const flakes = Array.from({ length: 85 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 1.2 + Math.random() * 2.8,
      vy: 0.35 + Math.random() * 0.95,
      vx: (Math.random() - 0.5) * 0.45,
      alpha: 0.25 + Math.random() * 0.65,
      gold: Math.random() < 0.28,
      phase: Math.random() * Math.PI * 2,
    }));

    let rafId = 0;
    let tick = 0;

    const draw = () => {
      rafId = window.requestAnimationFrame(draw);
      tick += 0.015;
      ctx.clearRect(0, 0, width, height);

      for (const f of flakes) {
        if (!prefersReduced) {
          f.y += f.vy;
          f.x += f.vx + Math.sin(tick + f.phase) * 0.35;
          if (f.y > height + 10) {
            f.y = -10;
            f.x = Math.random() * width;
          }
          if (f.x > width + 10) f.x = -10;
          if (f.x < -10) f.x = width + 10;
        }

        const twinkle = 0.72 + Math.sin(tick * 2.4 + f.phase) * 0.28;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = f.gold
          ? `rgba(221, 173, 149, ${f.alpha * twinkle})`
          : `rgba(241, 236, 234, ${f.alpha * twinkle})`;
        ctx.fill();
      }
    };

    draw();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
    };
  }, [visible]);

  const stopVoice = () => {
    if (fallbackTimerRef.current) {
      window.clearInterval(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  };

  // Scene 1: ONLY Profile portrait -> then "Creative Web Developer · Cambodia" + "Khorn Chitra" -> fade to Scene 2
  useEffect(() => {
    if (!visible || stage !== 1 || !scene1Ref.current) return;

    playIntroChime();

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      const t = window.setTimeout(() => setStage(2), 1200);
      return () => window.clearTimeout(t);
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        onComplete: () => setStage(2),
      });

      tl.from(".intro-ring", {
        scale: 0.55,
        opacity: 0,
        duration: 1.05,
        ease: "back.out(1.4)",
      })
        .from(
          ".intro-role",
          {
            y: 22,
            opacity: 0,
            duration: 0.7,
          },
          "+=0.25"
        )
        .from(
          ".intro-name",
          {
            y: 28,
            opacity: 0,
            duration: 0.85,
          },
          "-=0.4"
        )
        .to(
          scene1Ref.current,
          {
            y: -26,
            opacity: 0,
            duration: 0.65,
            ease: "power2.in",
          },
          "+=1.05"
        );
    }, scene1Ref);

    return () => ctx.revert();
  }, [visible, stage]);

  // Scene 2: AI Agent Voice + Word-by-Word synchronized reveal -> Let's Start button
  useEffect(() => {
    if (!visible || stage !== 2) return;

    boundarySeenRef.current = false;
    setRevealedCount(1);
    setShowStartBtn(false);

    const wordStarts: number[] = [];
    let cursor = 0;
    for (const w of WORDS) {
      wordStarts.push(cursor);
      cursor += w.length + 1;
    }

    fallbackTimerRef.current = window.setInterval(() => {
      if (boundarySeenRef.current) return;
      setRevealedCount((prev) => {
        const next = prev + 1;
        if (next >= WORDS.length) {
          if (fallbackTimerRef.current) {
            window.clearInterval(fallbackTimerRef.current);
            fallbackTimerRef.current = null;
          }
          setShowStartBtn(true);
          return WORDS.length;
        }
        return next;
      });
    }, 280);

    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      try {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(
          SPOKEN_INTRO.replace("C#", "C sharp")
        );
        utter.lang = "en-US";
        utter.rate = 0.98;
        utter.pitch = 1.02;

        const voices = window.speechSynthesis.getVoices();
        const preferred =
          voices.find(
            (v) =>
              /en/i.test(v.lang) &&
              /natural|google|aria|samantha/i.test(v.name)
          ) || voices.find((v) => /en/i.test(v.lang));
        if (preferred) utter.voice = preferred;

        utter.onboundary = (event) => {
          if (event.name !== "word") return;
          boundarySeenRef.current = true;
          const charIdx = event.charIndex;
          let idx = 0;
          for (let i = 0; i < wordStarts.length; i++) {
            if (wordStarts[i] <= charIdx) idx = i;
            else break;
          }
          setRevealedCount((prev) => Math.max(prev, idx + 1));
        };

        utter.onend = () => {
          setRevealedCount(WORDS.length);
          setShowStartBtn(true);
        };

        window.speechSynthesis.speak(utter);
      } catch {
        // Fallback cadence timer handles word reveal
      }
    }

    return () => {
      stopVoice();
    };
  }, [visible, stage]);

  // Symmetrical Center-Parting Clouds Transition + Sound Effect
  const handleEnterSite = () => {
    if (exiting) return;
    setExiting(true);
    stopVoice();
    playCloudPartSfx();

    if (
      !overlayRef.current ||
      !cloudLeftRef.current ||
      !cloudRightRef.current ||
      !backdropRef.current ||
      !contentRef.current
    ) {
      setVisible(false);
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => {
        setVisible(false);
        document.body.style.overflow = "";
        window.__lenis?.start();
        window.__lenis?.scrollTo(0, { immediate: true });
      },
    });

    // 1. Fade intro text cleanly & swell both cloud halves inward to meet equally at center
    tl.to(
      contentRef.current,
      {
        opacity: 0,
        scale: 0.94,
        duration: 0.38,
        ease: "power2.in",
      },
      0
    )
      .fromTo(
        cloudLeftRef.current,
        { xPercent: -95, opacity: 0 },
        { xPercent: 0, opacity: 1, duration: 0.55, ease: "power2.out" },
        0.05
      )
      .fromTo(
        cloudRightRef.current,
        { xPercent: 95, opacity: 0 },
        { xPercent: 0, opacity: 1, duration: 0.55, ease: "power2.out" },
        0.05
      )
      // 2. Once clouds fill the center, dissolve dark backdrop so the live portfolio sits right behind
      .to(
        backdropRef.current,
        {
          opacity: 0,
          duration: 0.25,
          ease: "none",
        },
        0.55
      )
      // 3. Part both clouds equally to left and right, unveiling the website
      .to(
        cloudLeftRef.current,
        {
          xPercent: -115,
          opacity: 0.15,
          duration: 1.25,
          ease: "power3.inOut",
        },
        0.65
      )
      .to(
        cloudRightRef.current,
        {
          xPercent: 115,
          opacity: 0.15,
          duration: 1.25,
          ease: "power3.inOut",
        },
        0.65
      );
  };

  if (!visible) return null;

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-label="Welcome introduction"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden text-[#F1ECEA]"
    >
      {/* Midnight Festive Backdrop (fades away once clouds cover center) */}
      <div
        ref={backdropRef}
        className="absolute inset-0 bg-[radial-gradient(circle_at_top,_#1C2538_0%,_#111521_55%,_#0B0E17_100%)]"
      >
        <canvas
          ref={snowCanvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[-18%] left-1/2 h-[420px] w-[620px] -translate-x-1/2 rounded-full bg-gradient-to-b from-[#DDAD95]/22 via-[#7DA3BB]/14 to-transparent blur-[110px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[-18%] left-1/2 h-[340px] w-[540px] -translate-x-1/2 rounded-full bg-[#9EB7A8]/16 blur-[110px]"
        />
      </div>

      {/* Interactive Content Layer */}
      <div
        ref={contentRef}
        className="relative z-10 flex h-full w-full flex-col items-center justify-center px-6"
      >
        {/* Top Bar: Season Tag + Skip Intro */}
        <div className="absolute inset-x-0 top-0 flex items-center justify-between px-6 py-5 md:px-10 md:py-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#F1ECEA]/15 bg-[#F1ECEA]/[0.06] px-3.5 py-1.5 font-mono text-[11px] tracking-wider text-[#DDAD95] uppercase backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Season&apos;s Greetings · 2026</span>
          </div>

          <button
            type="button"
            onClick={handleEnterSite}
            className="cursor-pointer rounded-full border border-[#F1ECEA]/20 bg-[#F1ECEA]/10 px-4 py-1.5 font-mono text-[11px] tracking-widest text-[#F1ECEA]/85 uppercase backdrop-blur-md transition-colors hover:bg-[#F1ECEA] hover:text-[#12141B]"
          >
            Skip Intro
          </button>
        </div>

        {/* SECTION 1: Profile Portrait -> Creative Web Developer Cambodia -> Khorn Chitra */}
        {stage === 1 && (
          <div
            ref={scene1Ref}
            className="flex max-w-xl flex-col items-center text-center"
          >
            <div className="intro-ring relative flex h-44 w-44 items-center justify-center sm:h-52 sm:w-52">
              <div className="absolute inset-0 animate-spin rounded-full border border-dashed border-[#DDAD95]/50 [animation-duration:22s]" />
              <div className="relative h-40 w-40 rounded-full bg-gradient-to-tr from-[#DDAD95] via-[#B0AEC6] to-[#7DA3BB] p-[3px] shadow-[0_0_65px_rgba(221,173,149,0.34)] sm:h-48 sm:w-48">
                <div className="h-full w-full overflow-hidden rounded-full bg-[#12141B] p-[2px]">
                  <img
                    src={PROFILE.avatar}
                    alt={PROFILE.name}
                    className="h-full w-full rounded-full object-cover object-top"
                  />
                </div>
              </div>
            </div>

            <p className="intro-role mt-7 font-mono text-xs tracking-[0.26em] text-[#7DA3BB] uppercase">
              Creative Web Developer · Cambodia
            </p>
            <h1 className="intro-name mt-2 text-4xl font-semibold tracking-[-0.03em] text-[#F1ECEA] sm:text-6xl">
              {PROFILE.name}
            </h1>
          </div>
        )}

        {/* SECTION 2: Synchronized Word-by-Word AI Voice Reveal + Let's Start */}
        {stage === 2 && (
          <div className="flex max-w-3xl flex-col items-center text-center">
            <div className="mb-7 flex items-center gap-3 rounded-full border border-[#F1ECEA]/15 bg-[#F1ECEA]/[0.06] py-1.5 pr-4 pl-1.5 backdrop-blur-md">
              <img
                src={PROFILE.logoAvatar}
                alt={PROFILE.name}
                className="h-8 w-8 rounded-full object-cover"
              />
              <span className="font-mono text-[11px] tracking-widest text-[#DDAD95] uppercase">
                AI Guide · {PROFILE.name}
              </span>
            </div>

            <p className="min-h-[160px] text-2xl leading-[1.45] font-medium tracking-[-0.02em] text-[#F1ECEA] sm:text-4xl">
              {WORDS.slice(0, revealedCount).map((word, idx) => {
                const isLatest = idx === revealedCount - 1;
                const isWelcome = idx < 5;
                return (
                  <span
                    key={`${word}-${idx}`}
                    className={`mr-[0.28em] inline-block transition-all duration-300 ${
                      isWelcome ? "font-serif italic text-[#DDAD95]" : ""
                    } ${
                      isLatest
                        ? "translate-y-0 scale-100 opacity-100"
                        : "opacity-90"
                    }`}
                  >
                    {word}
                  </span>
                );
              })}
            </p>

            <div
              className={`mt-10 transition-all duration-700 ${
                showStartBtn
                  ? "translate-y-0 opacity-100"
                  : "pointer-events-none translate-y-4 opacity-0"
              }`}
            >
              <button
                type="button"
                onClick={handleEnterSite}
                className="group inline-flex cursor-pointer items-center gap-3 rounded-full bg-[#F1ECEA] px-9 py-4 text-sm font-semibold text-[#12141B] shadow-[0_14px_40px_-10px_rgba(241,236,234,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#DDAD95]"
              >
                <span>Let&apos;s Start</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        )}

        {/* Bottom Progress Dots */}
        <div className="absolute bottom-7 flex items-center gap-2.5">
          <span
            className={`h-1.5 rounded-full transition-all duration-500 ${
              stage === 1 ? "w-7 bg-[#DDAD95]" : "w-1.5 bg-[#F1ECEA]/30"
            }`}
          />
          <span
            className={`h-1.5 rounded-full transition-all duration-500 ${
              stage === 2 ? "w-7 bg-[#DDAD95]" : "w-1.5 bg-[#F1ECEA]/30"
            }`}
          />
        </div>
      </div>

      {/* Symmetrical Left Cloud Curtain */}
      <div
        ref={cloudLeftRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-20 w-[62vw] opacity-0 will-change-transform"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#F1ECEA] via-[#F7F3F0] to-[#EAE3DE]/90" />
        {/* Soft billowing cloud puffs along the center seam */}
        <div className="absolute -top-16 -right-24 h-72 w-72 rounded-full bg-[#F8F5F3] blur-xl" />
        <div className="absolute top-[18%] -right-28 h-80 w-80 rounded-full bg-[#EDE6E1] blur-2xl" />
        <div className="absolute top-[42%] -right-24 h-80 w-80 rounded-full bg-[#F8F5F3] blur-xl" />
        <div className="absolute bottom-[12%] -right-28 h-76 w-76 rounded-full bg-[#E4E7EE] blur-2xl" />
        <div className="absolute -bottom-16 -right-20 h-72 w-72 rounded-full bg-[#F1ECEA] blur-xl" />
      </div>

      {/* Symmetrical Right Cloud Curtain */}
      <div
        ref={cloudRightRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-20 w-[62vw] opacity-0 will-change-transform"
      >
        <div className="absolute inset-0 bg-gradient-to-l from-[#F1ECEA] via-[#F7F3F0] to-[#EAE3DE]/90" />
        {/* Mirror billowing cloud puffs along the center seam */}
        <div className="absolute -top-16 -left-24 h-72 w-72 rounded-full bg-[#F8F5F3] blur-xl" />
        <div className="absolute top-[18%] -left-28 h-80 w-80 rounded-full bg-[#EDE6E1] blur-2xl" />
        <div className="absolute top-[42%] -left-24 h-80 w-80 rounded-full bg-[#F8F5F3] blur-xl" />
        <div className="absolute bottom-[12%] -left-28 h-76 w-76 rounded-full bg-[#E4E7EE] blur-2xl" />
        <div className="absolute -bottom-16 -left-20 h-72 w-72 rounded-full bg-[#F1ECEA] blur-xl" />
      </div>
    </div>
  );
}
