
"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLanguage } from "../Context/LanguageContext";

gsap.registerPlugin(ScrollTrigger);

const History = () => {
  const { language } = useLanguage();

  const sectionRef = useRef(null);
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
        .fromTo(
          paragraphRef.current,
          {
            opacity: 0,
            y: 20,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: "power3.out",
          },
          "-=0.3"
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="history"
      aria-labelledby="history-heading"
      className="flex min-h-[70vh] w-full items-center justify-center bg-[#F6F1E7] px-6 py-24 md:px-10 lg:py-32"
    >
      <div
        ref={contentRef}
        className="w-full max-w-4xl text-center"
      >
        {/* Section Label */}
        <span
          ref={labelRef}
          className="font-body text-xs font-semibold uppercase tracking-[0.35em] text-[#A67C32]"
        >
          01 — History
        </span>

        {/* Heading */}
        <h2
          ref={headingRef}
          id="history-heading"
          className="mt-5 font-malayalam text-3xl font-semibold leading-tight text-[#302417] sm:text-4xl md:text-5xl"
        >
          {language === "ml" ? "ക്ഷേത്ര ചരിത്രം" : "Temple History"}
        </h2>

        {/* Decorative Line */}
        <div
          ref={lineRef}
          className="mx-auto mt-7 flex items-center justify-center gap-3"
          aria-hidden="true"
        >
          <span className="h-px w-12 bg-[#A67C32]/50" />

          <span className="h-1.5 w-1.5 rotate-45 bg-[#A67C32]" />

          <span className="h-px w-12 bg-[#A67C32]/50" />
        </div>

        {/* History Content */}
        <p
          ref={paragraphRef}
          className="mx-auto mt-9 max-w-3xl font-malayalam text-base font-medium leading-8 text-[#5B4A38] sm:text-lg sm:leading-9"
        >
          {language === "ml" ? (
            <>
              സഹസ്രാബ്ദത്തിലധികം പഴക്കമുള്ളതും ഋഷിവര്യന്മാരാൽ സംപൂജ്യവുമായ
              സ്ഥലത്ത് ശ്രേഷ്‌ഠന്മാരായ തുളു വർഗ്ഗക്കാരുടെ ആഗമനാവസരത്തിൽ
              ഋഷിവര്യന്മാരുമായുള്ള കൂടിക്കാഴ്‌ചയിൽ ദേവസത്ത് പ്രകൃത്യാത്തന്നെ
              ആവിർഭവിക്കുകയും, പ്രസ്തുത മഹത്വത്താൽ തുളുവൻകാട് എന്ന മാഹാത്മ്യത
              സിദ്ധിക്കുകയും ഈ പുണ്യാത്മാക്കളാൽ വൈഷണവാംശമായി ശ്രീ
              വരാഹമൂർത്തിയെ ആരാധിക്കുകയും ചെയ്തു‌.
              {" "}
              Sree Varahamoorthy Temple, Panniyoor, Thuluvangadu, Kannur,
              Kerala എന്നറിയപ്പെടുന്ന ഈ ക്ഷേത്രത്തിന്റെ ചരിത്രവും പാരമ്പര്യവും
              തലമുറകളായി കൈമാറിവരുന്നു.
            </>
          ) : (
            <>
              At a place that is more than a thousand years old and revered
              by sages, the arrival of the noble Tulu people is associated
              with the emergence of the divine presence through their
              encounter with the sages. Owing to this sacred significance,
              the place came to be known as Thuluvankadu. The pious souls
              worshipped Lord Varahamurthy in the Vaishnava tradition.
              {" "}
              Sree Varahamoorthy Temple is located at Panniyoor,
              Thuluvangadu, Kannur, Kerala.
            </>
          )}
        </p>
      </div>
    </section>
  );
};

export default History;
