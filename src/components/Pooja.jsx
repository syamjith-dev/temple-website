import { useLayoutEffect, useRef } from "react";
import PoojaData from "../data/Pooja-data";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLanguage } from "../Context/LanguageContext";

gsap.registerPlugin(ScrollTrigger);

const Pooja = () => {

  const { language } = useLanguage();

  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const gridRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (reduceMotion) return;

      const cards = gridRef.current.children;

      gsap.fromTo(
        headingRef.current,
        {
          opacity: 0,
          y: 30,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        }
      );

      gsap.fromTo(
        cards,
        {
          opacity: 0,
          y: 40,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="pooja"
      className="flex w-full flex-col items-center bg-[#F6F1E7] px-6 py-20 md:px-10 lg:py-28"
    >
      {/* Heading */}
      <div
        ref={headingRef}
        className="flex flex-col items-center text-center"
      >
        <span className="font-body text-xs font-semibold uppercase tracking-[0.35em] text-[#A67C32]">
          03 — Pooja
        </span>

        <h2 className="mt-5 font-malayalam text-3xl font-semibold text-[#302417] sm:text-4xl md:text-5xl">
          { language === "ml" ? "പ്രധാന പൂജകളും വഴിപാടുകളും" : "Main Poojas and Offerings"}
        </h2>

        {/* Decorative Line */}
        <div className="mt-7 flex items-center gap-3">
          <span className="h-px w-12 bg-[#A67C32]/50" />

          <span className="h-1.5 w-1.5 rotate-45 bg-[#A67C32]" />

          <span className="h-px w-12 bg-[#A67C32]/50" />
        </div>
      </div>

      {/* Pooja Cards */}
      <div
        ref={gridRef}
        className="mt-12 grid w-full max-w-6xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
      >
        {PoojaData.map((pooja, index) => (
          <div
            key={index}
            className="group flex min-h-32 items-center justify-center border border-[#A67C32]/25 
            bg-[#F6F1E7] px-6 text-center transition-all duration-500 hover:-translate-y-2 
            hover:border-[#A67C32]/70 hover:bg-[#EFE5D3] rounded-2xl shadow-md"
          >
            <div className="flex flex-col items-center">
              <span className="mb-4 h-1.5 w-1.5 rotate-45 bg-[#A67C32] transition-transform duration-500 group-hover:rotate-90" />

              <p className="font-malayalam text-base font-medium leading-7 text-[#4B3A29] transition-colors duration-300 group-hover:text-[#8F6827]">
                {language === "ml" ? pooja.ml : pooja.en}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Pooja;