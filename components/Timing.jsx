import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLanguage } from "../Context/LanguageContext";

gsap.registerPlugin(ScrollTrigger);

const Timing = () => {

  const { language } = useLanguage();


  const sectionRef = useRef(null);
  const contentRef = useRef(null);
  const labelRef = useRef(null);
  const headingRef = useRef(null);
  const timeRef = useRef(null);
  const noteRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (reduceMotion) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
      });

      tl.fromTo(
        contentRef.current,
        {
          opacity: 0,
          y: 50,
        },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
        }
      )
        .fromTo(
          labelRef.current,
          {
            opacity: 0,
            y: 15,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: "power2.out",
          },
          "-=0.6"
        )
        .fromTo(
          headingRef.current,
          {
            opacity: 0,
            y: 25,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
          },
          "-=0.4"
        )
        .fromTo(
          timeRef.current,
          {
            opacity: 0,
            y: 25,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
          },
          "-=0.4"
        )
        .fromTo(
          noteRef.current,
          {
            opacity: 0,
            y: 15,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: "power2.out",
          },
          "-=0.4"
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="timing"
      className="flex min-h-[55vh] w-full items-center justify-center bg-[#EFE5D3] px-6 py-20 md:px-10 lg:py-28"
    >
      <div
        ref={contentRef}
        className="w-full max-w-3xl text-center"
      >
        {/* Section Label */}
        <span
          ref={labelRef}
          className="font-body text-xs font-semibold uppercase tracking-[0.35em] text-[#A67C32]"
        >
          04 — Temple Timings
        </span>

        {/* Heading */}
        <h2
          ref={headingRef}
          className="mt-5 font-malayalam text-3xl font-semibold text-[#302417] sm:text-4xl md:text-5xl"
        >
          {language === "ml" ? "നട തുറക്കൽ" : "Opening and closing"}
        </h2>

        {/* Decorative Line */}
        <div className="mx-auto mt-7 flex items-center justify-center gap-3">
          <span className="h-px w-12 bg-[#A67C32]/50" />

          <span className="h-1.5 w-1.5 rotate-45 bg-[#A67C32]" />

          <span className="h-px w-12 bg-[#A67C32]/50" />
        </div>

        {/* Timing */}
        <div
          ref={timeRef}
          className="mx-auto mt-10 max-w-xl border-y border-[#A67C32]/30 py-8"
        >
          <p className="font-malayalam text-lg font-medium leading-9 text-[#4B3A29] sm:text-xl">
            {language === "ml" ? "ഞായറാഴ്ച" : "Sunday"}
          </p>

          <p className="mt-2 font-display text-2xl font-semibold tracking-wide text-[#8F6827] sm:text-3xl">
            7:00 AM — 10:30 AM
          </p>

          <p
            ref={noteRef}
            className="mt-4 font-malayalam text-base leading-8 text-[#5B4A38]"
          >
            {language === "ml" ? "അതു കഴിഞ്ഞ് അന്നദാനം" : "Then the food is served"}
          </p>
        </div>
      </div>
    </section>
  );
};

export default Timing;