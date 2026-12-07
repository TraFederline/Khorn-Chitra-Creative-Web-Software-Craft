"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Award, Briefcase, GraduationCap } from "lucide-react";
import { assetPath, EXPERIENCES, PROFILE, SKILL_GROUPS } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

export default function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const portalWrapRef = useRef<HTMLDivElement>(null);
  const portalClipRef = useRef<HTMLDivElement>(null);
  const portalImgRef = useRef<HTMLImageElement>(null);
  const portalTextRef = useRef<HTMLDivElement>(null);
  const portalDarkVeilRef = useRef<HTMLDivElement>(null);
  const watermarkRef = useRef<HTMLDivElement>(null);
  const auroraRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      // 1. Pinned Coastal Dawn Sky Portal (Desktop + Mobile!)
      if (
        portalWrapRef.current &&
        portalClipRef.current &&
        portalImgRef.current &&
        portalTextRef.current &&
        portalDarkVeilRef.current
      ) {
        const isMobile = window.innerWidth < 820;
        const portalTl = gsap.timeline({
          scrollTrigger: {
            trigger: portalWrapRef.current,
            start: "top top",
            end: isMobile ? "+=760" : "+=1100",
            pin: true,
            anticipatePin: 1,
            refreshPriority: 2,
            scrub: 0.6,
          },
        });

        portalTl
          .fromTo(
            portalClipRef.current,
            {
              clipPath: isMobile
                ? "inset(16% 8% 16% 8% round 28px)"
                : "inset(20% 22% 20% 22% round 36px)",
            },
            {
              clipPath: "inset(0% 0% 0% 0% round 0px)",
              ease: "power2.inOut",
              duration: 0.5,
            },
            0
          )
          .fromTo(
            portalImgRef.current,
            { scale: 1.24, yPercent: -6 },
            { scale: 1.02, yPercent: 5, ease: "none", duration: 0.85 },
            0
          )
          .fromTo(
            portalTextRef.current,
            { y: 38, scale: 0.94, opacity: 0.15 },
            { y: 0, scale: 1, opacity: 1, duration: 0.38, ease: "power2.out" },
            0.14
          )
          .to(
            portalDarkVeilRef.current,
            { opacity: 0.96, duration: 0.3, ease: "power1.in" },
            0.72
          );
      }

      // 2. Scroll-scrubbed background watermark + ambient midnight aurora sweep
      if (watermarkRef.current) {
        gsap.fromTo(
          watermarkRef.current,
          { xPercent: 18 },
          {
            xPercent: -28,
            ease: "none",
            scrollTrigger: {
              trigger: "#experience-dark",
              start: "top bottom",
              end: "bottom top",
              refreshPriority: 1,
              scrub: 0.7,
            },
          }
        );
      }

      if (auroraRef.current) {
        gsap.fromTo(
          auroraRef.current,
          { xPercent: -22, yPercent: -12, scale: 0.85 },
          {
            xPercent: 26,
            yPercent: 20,
            scale: 1.25,
            ease: "none",
            scrollTrigger: {
              trigger: "#experience-dark",
              start: "top bottom",
              end: "bottom top",
              refreshPriority: 1,
              scrub: 0.8,
            },
          }
        );
      }

      // 3. Continuous scroll-scrubbed 3D depth rise on each Experience & Education card
      gsap.utils.toArray<HTMLElement>(".exp-card-scrub").forEach((card, i) => {
        gsap.fromTo(
          card,
          {
            y: 120 + i * 26,
            rotateX: 16,
            rotateY: i === 0 ? 12 : i === 2 ? -12 : 0,
            rotateZ: i === 0 ? -3.5 : i === 2 ? 3.5 : 0,
            scale: 0.84,
            opacity: 0.12,
          },
          {
            y: 0,
            rotateX: 0,
            rotateY: 0,
            rotateZ: 0,
            scale: 1,
            opacity: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              start: "top 98%",
              end: "center 56%",
              refreshPriority: 1,
              scrub: 0.65,
            },
          }
        );
      });

      // 4. Scroll-scrubbed Technical Architecture header & 4-pillar wave cascade
      gsap.fromTo(
        ".exp-arch-header",
        { x: -56, opacity: 0.15 },
        {
          x: 0,
          opacity: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".exp-arch-header",
            start: "top 98%",
            end: "top 52%",
            refreshPriority: 1,
            scrub: 0.6,
          },
        }
      );

      gsap.utils.toArray<HTMLElement>(".exp-skill-card").forEach((row, i) => {
        gsap.fromTo(
          row,
          {
            y: 52,
            x: i % 2 === 0 ? -24 : 24,
            scale: 0.97,
            opacity: 0.15,
          },
          {
            y: 0,
            x: 0,
            scale: 1,
            opacity: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: row,
              start: "top 98%",
              end: "center 65%",
              refreshPriority: 1,
              scrub: 0.6,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" ref={sectionRef} className="relative z-20">
      {/* Tidewell-Inspired Pinned Expanding Coastal Dawn Sky Window */}
      <div
        ref={portalWrapRef}
        className="relative flex h-[100svh] w-full items-center justify-center overflow-hidden bg-[#F1ECEA]"
      >
        <div
          ref={portalClipRef}
          className="relative h-full w-full overflow-hidden will-change-[clip-path]"
        >
          <img
            ref={portalImgRef}
            src={assetPath("/images/coastal-dawn-backdrop.jpg")}
            alt="Coastal dawn horizon backdrop"
            className="h-full w-full object-cover will-change-transform"
          />

          <div className="absolute inset-0 bg-gradient-to-b from-[#12141B]/25 via-[#12141B]/35 to-[#12141B]/80" />

          <div
            ref={portalDarkVeilRef}
            className="absolute inset-0 bg-[#12141B] opacity-0"
          />

          <div
            ref={portalTextRef}
            className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-[#F1ECEA] will-change-transform"
          >
            <p className="font-mono text-xs tracking-[0.26em] text-[#DDAD95] uppercase">
              Chapter 03 · Real Systems That Run
            </p>
            <h2 className="mt-4 max-w-4xl text-4xl leading-[0.98] font-semibold tracking-[-0.035em] md:text-7xl">
              Grounded in{" "}
              <span className="font-serif font-normal italic text-[#DDAD95]">
                Operations
              </span>{" "}
              &amp; Engineering
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#F1ECEA]/85 md:text-base">
              Before crafting cinematic interfaces, I learned how real businesses
              depend on reliable IT infrastructure, SharePoint workflows, and
              precision warehouse operations.
            </p>
          </div>
        </div>
      </div>

      {/* Deep Midnight Editorial Content Band (#12141B) with Scroll-Scrubbed Motion */}
      <div
        id="experience-dark"
        className="exp-content-grid relative overflow-hidden bg-[#12141B] text-[#F1ECEA]"
      >
        {/* Scroll-scrubbed midnight coastal aurora */}
        <div
          ref={auroraRef}
          aria-hidden="true"
          className="pointer-events-none absolute top-24 left-1/4 h-[520px] w-[520px] rounded-full bg-gradient-to-tr from-[#7DA3BB]/18 via-[#B0AEC6]/14 to-[#DDAD95]/16 blur-[120px] will-change-transform"
        />

        {/* Giant Scroll-Scrubbed Background Editorial Watermark */}
        <div
          ref={watermarkRef}
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-0 -translate-y-1/2 whitespace-nowrap font-sans text-[clamp(6rem,16vw,15rem)] font-bold tracking-[-0.05em] text-[#F1ECEA]/[0.06] uppercase select-none will-change-transform"
        >
          ENGINEERING · OPERATIONS · CRAFT · SYSTEMS
        </div>

        <div className="relative z-10 mx-auto max-w-[1400px] px-5 pt-16 pb-24 md:px-10 md:pt-20 md:pb-32">
          {/* Work Experience + Academic Grounding */}
          <div className="grid grid-cols-1 gap-6 [perspective:1200px] lg:grid-cols-3">
            {EXPERIENCES.map((exp) => (
              <article
                key={exp.id}
                className="exp-card-scrub flex flex-col justify-between rounded-[24px] border border-[#F1ECEA]/12 bg-[#1A1D27]/90 p-7 backdrop-blur-sm transition-colors hover:border-[#F1ECEA]/30 will-change-transform"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] font-medium text-[#12141B]"
                      style={{ backgroundColor: exp.accent }}
                    >
                      <Briefcase className="h-3 w-3" />
                      {exp.period}
                    </span>
                    <span className="font-mono text-[11px] text-[#F1ECEA]/55">
                      {exp.location}
                    </span>
                  </div>

                  <h3 className="mt-5 text-2xl font-semibold tracking-tight text-[#F1ECEA]">
                    {exp.company}
                  </h3>
                  <p className="mt-1 font-serif text-lg italic text-[#F1ECEA]/80">
                    {exp.role}
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-[#F1ECEA]/70">
                    {exp.summary}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-[#F1ECEA]/10 pt-5 text-sm text-[#F1ECEA]/85">
                    {exp.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                          style={{ backgroundColor: exp.accent }}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex items-center gap-2 rounded-xl bg-[#F1ECEA]/6 px-3.5 py-2.5 font-mono text-xs text-[#DDAD95]">
                  <Award className="h-4 w-4 shrink-0" />
                  <span>{exp.badge}</span>
                </div>
              </article>
            ))}

            {/* Academic Card */}
            <article className="exp-card-scrub flex flex-col justify-between rounded-[24px] border border-[#F1ECEA]/12 bg-gradient-to-b from-[#1E2230] to-[#171A24] p-7 transition-colors hover:border-[#F1ECEA]/30 will-change-transform">
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#B0AEC6] px-3 py-1 font-mono text-[11px] font-medium text-[#12141B]">
                    <GraduationCap className="h-3.5 w-3.5" />
                    Education
                  </span>
                  <span className="font-mono text-[11px] text-[#F1ECEA]/55">
                    Cambodia
                  </span>
                </div>

                <h3 className="mt-5 text-2xl font-semibold tracking-tight text-[#F1ECEA]">
                  {PROFILE.university}
                </h3>
                <p className="mt-1 font-serif text-lg italic text-[#B0AEC6]">
                  {PROFILE.major}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-[#F1ECEA]/70">
                  {PROFILE.aboutLong[0]}
                </p>
              </div>

              <div className="mt-6 space-y-3 border-t border-[#F1ECEA]/10 pt-5 font-mono text-xs">
                <div className="flex justify-between">
                  <span className="text-[#F1ECEA]/50">STATUS</span>
                  <span>{PROFILE.studyYear}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#F1ECEA]/50">HORIZON</span>
                  <span className="text-right text-[#B0AEC6]">
                    Master&apos;s Degree
                  </span>
                </div>
              </div>
            </article>
          </div>

          {/* 01–04 Structured Technical Stack Table with Original Brand Logos */}
          <div className="mt-20 border-t pt-14 hairline-dark">
            <div className="exp-arch-header mb-10 flex flex-wrap items-end justify-between gap-4 will-change-transform">
              <div>
                <p className="font-mono text-xs tracking-[0.2em] text-[#B0AEC6] uppercase">
                  Technical Architecture · 01 — 04
                </p>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight md:text-4xl">
                  Languages, Frameworks &amp; Creative Stack
                </h3>
              </div>
              <span className="font-mono text-xs text-[#F1ECEA]/55">
                Advanced in C · C++ · C# · Modern Web Stack
              </span>
            </div>

            <div className="overflow-hidden rounded-[26px] border border-[#F1ECEA]/12 bg-[#171A24]/90 backdrop-blur-sm">
              {/* Desktop Table Header */}
              <div className="hidden grid-cols-12 border-b border-[#F1ECEA]/12 bg-[#F1ECEA]/[0.03] px-7 py-3.5 font-mono text-[10px] tracking-[0.2em] text-[#F1ECEA]/50 uppercase md:grid">
                <div className="col-span-1">No.</div>
                <div className="col-span-3">Discipline</div>
                <div className="col-span-8">Original Technologies &amp; Tools</div>
              </div>

              {/* Rows 01 → 04 */}
              <div className="divide-y divide-[#F1ECEA]/10">
                {SKILL_GROUPS.map((group) => (
                  <div
                    key={group.id}
                    className="exp-skill-card grid grid-cols-1 items-center gap-6 px-5 py-7 transition-colors hover:bg-[#F1ECEA]/[0.025] md:grid-cols-12 md:px-7 md:py-8 will-change-transform"
                  >
                    {/* Index */}
                    <div className="flex items-center gap-3 md:col-span-1">
                      <span
                        className="h-2.5 w-2.5 shrink-0 rounded-full"
                        style={{ backgroundColor: group.accent }}
                      />
                      <span className="font-mono text-lg font-medium text-[#F1ECEA]/85">
                        {group.index}
                      </span>
                    </div>

                    {/* Category & Description */}
                    <div className="md:col-span-3 md:pr-4">
                      <h4 className="text-xl font-semibold tracking-tight text-[#F1ECEA]">
                        {group.label}
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-[#F1ECEA]/55">
                        {group.description}
                      </p>
                    </div>

                    {/* Visual Original Logo Tiles */}
                    <div className="flex flex-wrap gap-3 md:col-span-8">
                      {group.items.map((item) => (
                        <div
                          key={item.name}
                          className="group relative flex items-center gap-3 rounded-2xl border border-[#F1ECEA]/12 bg-[#12141B]/85 py-2.5 pr-4 pl-2.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#F1ECEA]/35 hover:bg-[#1E2230]"
                        >
                          <div
                            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl p-1.5 transition-transform duration-300 group-hover:scale-110 ${
                              item.lightBg
                                ? "bg-[#F1ECEA] shadow-xs"
                                : "bg-[#F1ECEA]/[0.08]"
                            }`}
                          >
                            {item.logo ? (
                              <img
                                src={item.logo}
                                alt={`${item.name} logo`}
                                loading="lazy"
                                className="h-6 w-6 object-contain"
                              />
                            ) : (
                              <span
                                className="font-mono text-[11px] font-semibold"
                                style={{ color: group.accent }}
                              >
                                {item.short ?? item.name.slice(0, 2).toUpperCase()}
                              </span>
                            )}
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="whitespace-nowrap text-sm font-medium text-[#F1ECEA]">
                              {item.name}
                            </span>
                            {item.note && (
                              <span
                                className="rounded-full px-2 py-0.5 font-mono text-[9px] font-semibold text-[#12141B]"
                                style={{ backgroundColor: group.accent }}
                              >
                                {item.note}
                              </span>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
