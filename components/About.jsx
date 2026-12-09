
"use client";

import Image from "next/image";
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLanguage } from "../Context/LanguageContext";

gsap.registerPlugin(ScrollTrigger);

const heroImage = "/images/temple-1.webp";

const About = () => {
  const { language } = useLanguage();

  const sectionRef = useRef(null);
  const imageRef = useRef(null);
  const contentRef = useRef(null);
  const labelRef = useRef(null);
  const headingRef = useRef(null);
  const lineRef = useRef(null);
  const paragraphRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (reduceMotion) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          toggleActions: "play none none reverse",
        },
      });

      // Image reveal
      tl.fromTo(
        imageRef.current,
        {
          opacity: 0,
          x: -60,
          scale: 1.08,
        },
        {
          opacity: 1,
          x: 0,
          scale: 1,
          duration: 1.2,
          ease: "power3.out",
        }
      )

        // Text container
        .fromTo(
          contentRef.current,
          {
            opacity: 0,
            x: 60,
          },
          {
            opacity: 1,
            x: 0,
            duration: 1,
            ease: "power3.out",
          },
          "-=0.9"
        )

        // Label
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

        // Heading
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

        // Decorative line
        .fromTo(
          lineRef.current,
          {
            scaleX: 0,
          },
          {
            scaleX: 1,
            duration: 0.7,
            ease: "power2.out",
          },
          "-=0.4"
        )

        // Paragraph
        .fromTo(
          paragraphRef.current,
          {
            opacity: 0,
            y: 20,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
          },
          "-=0.3"
        );

      // Subtle image parallax
      gsap.to(imageRef.current, {
        yPercent: -5,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      aria-labelledby="about-heading"
      className="flex w-full items-center justify-center overflow-hidden bg-[#F6F1E7] px-6 py-20 md:px-10 lg:py-28"
    >
      <div className="grid w-full max-w-6xl grid-cols-1 md:grid-cols-2">

        {/* Temple Image */}
        <div
          ref={imageRef}
          className="relative h-[55vh] overflow-hidden rounded-md will-change-transform md:h-[70vh]"
        >
          <Image
            src={heroImage}
            alt={
              language === "ml"
                ? "ശ്രീ വരാഹമൂർത്തി ക്ഷേത്രം, പന്നിയൂർ, കണ്ണൂർ"
                : "Sree Varahamoorthy Temple at Panniyoor, Kannur, Kerala"
            }
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-center"
            priority={false}
          />
        </div>

        {/* Content */}
        <div
          ref={contentRef}
          className="flex h-auto min-h-[55vh] flex-col justify-center px-5 py-12 text-center md:min-h-[70vh] md:px-12 lg:px-16"
        >
          {/* Section Label */}
          <span
            ref={labelRef}
            className="font-body text-xs font-semibold uppercase tracking-[0.35em] text-[#A67C32]"
          >
            02 — Deity
          </span>

          {/* Heading */}
          <h2
            ref={headingRef}
            id="about-heading"
            className="mt-5 font-malayalam text-3xl font-semibold text-[#302417] sm:text-4xl md:text-5xl"
          >
            {language === "ml"
              ? "ശ്രീ വരാഹമൂർത്തി"
              : "Sree Varahamoorthy"}
          </h2>

          {/* Decorative Line */}
          <div
            ref={lineRef}
            aria-hidden="true"
            className="mx-auto mt-7 flex origin-center items-center gap-3"
          >
            <span className="h-px w-12 bg-[#A67C32]/50" />

            <span className="h-1.5 w-1.5 rotate-45 bg-[#A67C32]" />

            <span className="h-px w-12 bg-[#A67C32]/50" />
          </div>

          {/* Description */}
          <p
            ref={paragraphRef}
            className="mx-auto mt-8 max-w-xl font-malayalam text-base font-medium leading-8 text-[#5B4A38] sm:text-lg sm:leading-9"
          >
            {language === "ml"
              ? "ഭൂമിയെ രക്ഷിച്ച വരാഹാവതാരമായ ശ്രീ വരാഹമൂർത്തി ഉഗ്രസ്വഭാവവും കരുണയും ഒരുപോലെ ഉള്ള ദൈവമാണെന്നാണ് വിശ്വാസം. ശുദ്ധമായ ഭക്തിയോടെ പ്രാർത്ഥിക്കുന്ന ഭക്തർക്ക് ദൈവാനുഗ്രഹം ലഭിക്കുമെന്നാണ് വിശ്വാസം."
              : "Lord Varahamurthy is worshipped as the Varaha incarnation of Lord Vishnu, who rescued the Earth. Devotees regard the deity as both powerful and compassionate and seek divine blessings through sincere prayers."}
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
