import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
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

  const [activeIndex, setActiveIndex] = useState(null);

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
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }
      )
        .fromTo(
          descriptionRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" },
          "-=0.4"
        )
        .fromTo(
          images,
          { opacity: 0, y: 40, scale: 0.97 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.75,
            stagger: 0.12,
            ease: "power3.out",
          },
          "-=0.3"
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setActiveIndex(null);
      } else if (e.key === "ArrowRight") {
        setActiveIndex((prev) => (prev + 1) % gallaryImgData.length);
      } else if (e.key === "ArrowLeft") {
        setActiveIndex(
          (prev) => (prev - 1 + gallaryImgData.length) % gallaryImgData.length
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeIndex]);

  const activeImage = activeIndex !== null ? gallaryImgData[activeIndex] : null;

  return (
    <section
      ref={sectionRef}
      id="festival"
      aria-labelledby="ulsavam-heading"
      itemScope
      itemType="https://schema.org/ImageGallery"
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

        <h2
          id="ulsavam-heading"
          itemProp="name"
          className="mt-5 font-malayalam text-3xl font-semibold text-[#302417] sm:text-4xl md:text-5xl"
        >
          {language === "ml" ? "ഉത്സവം" : "Festival & Gallery"}
        </h2>

        {/* Decorative Line */}
        <div
          aria-hidden="true"
          className="mt-7 flex items-center gap-3"
        >
          <span className="h-px w-12 bg-[#A67C32]/50" />
          <span className="h-1.5 w-1.5 rotate-45 bg-[#A67C32]" />
          <span className="h-px w-12 bg-[#A67C32]/50" />
        </div>
      </div>

      {/* Description */}
      <p
        ref={descriptionRef}
        itemProp="description"
        className="mt-8 max-w-3xl text-center font-malayalam text-base font-medium leading-8 text-[#5B4A38] sm:text-lg sm:leading-9"
      >
        {language === "ml"
          ? `പന്നിയൂർ ശ്രീ വരാഹമൂർത്തി ക്ഷേത്രത്തിൽ പ്രധാനമായും അരങ്ങേറുന്നത്
        തിടമ്പ്‌നൃത്തം ആണ്. ഏപ്രിൽ മാസാവസാനമാണ് ഉത്സവം അരങ്ങേറുന്നത്.`
          : `The main event at the Panniyoor Sree Varahamurthy Temple is the Thidambu 
          Nritham. The festival takes place at the end of April.`}
      </p>

      {/* Premium Masonry Gallery */}
      <div
        ref={galleryRef}
        className="mt-14 w-full max-w-6xl columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3"
      >
        {gallaryImgData.map((img, index) => {
          const altText = language === "ml" ? img.altMl : img.altEn;
          const captionText = language === "ml" ? img.captionMl : img.captionEn;

          return (
            <figure
              key={img.imgSrc}
              itemProp="associatedMedia"
              itemScope
              itemType="https://schema.org/ImageObject"
              className="group break-inside-avoid overflow-hidden rounded-2xl border border-[#A67C32]/25 bg-[#EFE5D3]/60 p-2 shadow-[0_12px_30px_-15px_rgba(48,36,23,0.28)] transition-all duration-500 hover:-translate-y-1 hover:border-[#A67C32]/70 hover:shadow-[0_20px_42px_-15px_rgba(166,124,50,0.45)]"
            >
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`${captionText} — ${language === "ml" ? "വലുതായി കാണുക" : "View full image"}`}
                className="relative block w-full cursor-pointer overflow-hidden rounded-xl text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A67C32]"
              >
                <Image
                  src={img.imgSrc}
                  alt={altText}
                  width={img.width}
                  height={img.height}
                  itemProp="contentUrl"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  quality={75}
                  className="h-auto w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />

                {/* Subtle Gradient & Caption Reveal */}
                <div className="pointer-events-none absolute inset-0 flex flex-col justify-between bg-linear-to-t from-[#1D150D]/80 via-[#1D150D]/15 to-transparent p-4 opacity-0 transition-opacity duration-400 group-hover:opacity-100">
                  <div className="flex justify-end">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#F5EBDD]/35 bg-[#1D150D]/60 text-[#F5EBDD] backdrop-blur-sm">
                      <Expand size={14} strokeWidth={1.75} />
                    </span>
                  </div>

                  <div>
                    <span className="font-body text-[10px] font-semibold uppercase tracking-[0.25em] text-[#E6C27A]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <figcaption
                      itemProp="caption"
                      className="mt-1 font-malayalam text-sm font-medium text-[#FFF7E8]"
                    >
                      {captionText}
                    </figcaption>
                  </div>
                </div>
              </button>
            </figure>
          );
        })}
      </div>

      {/* Lightbox Modal */}
      {activeImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={language === "ml" ? activeImage.captionMl : activeImage.captionEn}
          onClick={() => setActiveIndex(null)}
          className="fixed inset-0 z-9999 flex items-center justify-center bg-[#100D0A]/92 p-4 backdrop-blur-md sm:p-8"
        >
          <button
            type="button"
            onClick={() => setActiveIndex(null)}
            aria-label={language === "ml" ? "അടയ്ക്കുക" : "Close"}
            className="absolute top-5 right-5 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#A67C32]/40 bg-[#1D150D]/80 text-[#F5EBDD] transition-colors hover:border-[#A67C32] hover:bg-[#A67C32] hover:text-[#1D150D]"
          >
            <X size={20} />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setActiveIndex(
                (activeIndex - 1 + gallaryImgData.length) % gallaryImgData.length
              );
            }}
            aria-label={language === "ml" ? "മുമ്പത്തെ ചിത്രം" : "Previous image"}
            className="absolute left-3 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#A67C32]/40 bg-[#1D150D]/80 text-[#F5EBDD] transition-colors hover:border-[#A67C32] hover:bg-[#A67C32] hover:text-[#1D150D] sm:left-6"
          >
            <ChevronLeft size={22} />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[90vh] max-w-5xl flex-col items-center"
          >
            <Image
              src={activeImage.imgSrc}
              alt={language === "ml" ? activeImage.altMl : activeImage.altEn}
              width={activeImage.width}
              height={activeImage.height}
              sizes="90vw"
              quality={85}
              className="max-h-[78vh] w-auto rounded-xl border border-[#A67C32]/30 object-contain shadow-2xl"
            />

            <div className="mt-4 flex items-center gap-4 text-center">
              <span className="font-body text-xs font-semibold tracking-[0.2em] text-[#C89D4C]">
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(gallaryImgData.length).padStart(2, "0")}
              </span>
              <span className="h-3 w-px bg-[#A67C32]/40" />
              <p className="font-malayalam text-sm text-[#F5EBDD] sm:text-base">
                {language === "ml" ? activeImage.captionMl : activeImage.captionEn}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setActiveIndex((activeIndex + 1) % gallaryImgData.length);
            }}
            aria-label={language === "ml" ? "അടുത്ത ചിത്രം" : "Next image"}
            className="absolute right-3 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#A67C32]/40 bg-[#1D150D]/80 text-[#F5EBDD] transition-colors hover:border-[#A67C32] hover:bg-[#A67C32] hover:text-[#1D150D] sm:right-6"
          >
            <ChevronRight size={22} />
          </button>
        </div>
      )}
    </section>
  );
};

export default Ulsavam;
