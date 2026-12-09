import { useLayoutEffect, useRef } from "react";
import gallaryImgData from "../data/Gallary-img-data";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLanguage } from "../Context/LanguageContext";

gsap.registerPlugin(ScrollTrigger);

const Ulsavam = () => {

  const { language } = useLanguage();

  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const descriptionRef = useRef(null);
  const galleryRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (reduceMotion) return;

      const images = galleryRef.current.children;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
      });

      tl.fromTo(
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
        }
      )
        .fromTo(
          descriptionRef.current,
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
          "-=0.4"
        )
        .fromTo(
          images,
          {
            opacity: 0,
            y: 45,
            scale: 0.96,
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
            stagger: 0.15,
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
      id="festival"
      className="flex w-full flex-col items-center bg-[#F6F1E7] px-6 py-20 md:px-10 lg:py-28"
    >
      {/* Heading */}
      <div
        ref={headingRef}
        className="flex flex-col items-center text-center"
      >
        <span className="font-body text-xs font-semibold uppercase tracking-[0.35em] text-[#A67C32]">
          05 — Ulsavam
        </span>

        <h2 className="mt-5 font-malayalam text-3xl font-semibold text-[#302417] sm:text-4xl md:text-5xl">
          { language === "ml" ? "ഉത്സവം" : "Festival"}
        </h2>

        {/* Decorative Line */}
        <div className="mt-7 flex items-center gap-3">
          <span className="h-px w-12 bg-[#A67C32]/50" />

          <span className="h-1.5 w-1.5 rotate-45 bg-[#A67C32]" />

          <span className="h-px w-12 bg-[#A67C32]/50" />
        </div>
      </div>

      {/* Description */}
      <p
        ref={descriptionRef}
        className="mt-8 max-w-3xl text-center font-malayalam text-base font-medium leading-8 text-[#5B4A38] sm:text-lg sm:leading-9"
      >
        
        {
          language === "ml" ? `പന്നിയൂർ ശ്രീ വരാഹമൂർത്തി ക്ഷേത്രത്തിൽ പ്രധാനമായും അരങ്ങേറുന്നത്
        തിടമ്പ്‌നൃത്തം ആണ്. ഏപ്രിൽ മാസാവസാനമാണ് ഉത്സവം അരങ്ങേറുന്നത്.` : `The main event at the Panniyoor Sree Varahamurthy Temple is the Thidambu 
          Nritham. The festival takes place at the end of April.`
        }
      </p>

      {/* Gallery */}
      <div
        ref={galleryRef}
        className="mt-12 grid w-full max-w-6xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
      >
        {gallaryImgData.map((img, index) => (
          <div
            key={index}
            className="group relative overflow-hidden rounded-2xl"
          >
            <img
              src={img.imgSrc}
              alt={`പന്നിയൂർ ശ്രീ വരാഹമൂർത്തി ക്ഷേത്രം ഉത്സവം ${index + 1}`}
              loading="lazy"
              decoding="async"
              className="rounded-2xl h-full w-full object-cover transition-transform duration-700 
              ease-out group-hover:scale-105"
            />

            {/* Subtle overlay */}
            <div className="absolute inset-0 bg-[#302417]/0 transition-all duration-500 
            group-hover:bg-[#302417]/10" />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Ulsavam;