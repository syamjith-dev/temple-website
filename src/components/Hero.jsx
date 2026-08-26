import { useLayoutEffect, useRef } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import heroImage from "../assets/images/hero-img.png";
import { useLanguage } from "../Context/LanguageContext";

gsap.registerPlugin(ScrollTrigger);

function Hero() {

  const { language } = useLanguage();

  const heroRef = useRef(null);
  const imageRef = useRef(null);
  const contentRef = useRef(null);
  const omRef = useRef(null);
  const headingRef = useRef(null);
  const locationRef = useRef(null);
  const buttonRef = useRef(null);
  const scrollRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (reduceMotion) {
        gsap.set(
          [
            omRef.current,
            headingRef.current,
            locationRef.current,
            buttonRef.current,
            scrollRef.current,
          ],
          {
            opacity: 1,
            y: 0,
            scale: 1,
          }
        );

        return;
      }

      // -----------------------------
      // HERO ENTRANCE ANIMATION
      // -----------------------------

      const introTimeline = gsap.timeline({
        defaults: {
          ease: "power3.out",
        },
      });

      introTimeline
        .fromTo(
          omRef.current,
          {
            opacity: 0,
            y: 25,
            scale: 0.8,
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
          }
        )
        .fromTo(
          headingRef.current,
          {
            opacity: 0,
            y: 45,
          },
          {
            opacity: 1,
            y: 0,
            duration: 1,
          },
          "-=0.35"
        )
        .fromTo(
          locationRef.current,
          {
            opacity: 0,
            y: 20,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
          },
          "-=0.5"
        )
        .fromTo(
          buttonRef.current,
          {
            opacity: 0,
            y: 20,
            scale: 0.96,
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.7,
          },
          "-=0.4"
        )
        .fromTo(
          scrollRef.current,
          {
            opacity: 0,
          },
          {
            opacity: 1,
            duration: 0.7,
          },
          "-=0.2"
        );

      // -----------------------------
      // INITIAL IMAGE ZOOM
      // -----------------------------

      gsap.fromTo(
        imageRef.current,
        {
          scale: 1.08,
        },
        {
          scale: 1,
          duration: 2.8,
          ease: "power2.out",
        }
      );

      // -----------------------------
      // SCROLL PARALLAX
      // -----------------------------

      gsap.to(imageRef.current, {
        yPercent: 8,
        scale: 1.04,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });

      // -----------------------------
      // CONTENT SCROLL EFFECT
      // -----------------------------

      gsap.to(contentRef.current, {
        yPercent: -18,
        opacity: 0,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "70% top",
          scrub: 1,
        },
      });

      // -----------------------------
      // SCROLL INDICATOR
      // -----------------------------

      gsap.to(scrollRef.current, {
        y: 8,
        opacity: 0.45,
        duration: 1.2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, heroRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative min-h-screen w-full overflow-hidden"
    >
      {/* Hero Image */}
      <div
        ref={imageRef}
        className="absolute inset-0 bg-cover bg-center will-change-transform"
        style={{ backgroundImage: `url(${heroImage})` }}
      />

      {/* Warm Overlay */}
      <div className="absolute inset-0 bg-[#000000]/30" />

      {/* Bottom Dark Gradient */}
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-[#302417]/55 to-transparent" />

      {/* Hero Content */}
      <div
        ref={contentRef}
        className="relative z-10 flex min-h-screen items-center justify-center px-5 text-center will-change-transform"
      >
        <div className="flex w-full max-w-7xl flex-col items-center">

          {/* Om */}
          <div
            ref={omRef}
            className="mb-7 flex items-center gap-5 text-[#ffa200]"
          >
            <span className="hidden h-px w-16 bg-[#ffa200] sm:block" />

            <span className="font-display text-4xl leading-none">
              ॐ
            </span>

            <span className="hidden h-px w-16 bg-[#ffa200] sm:block" />
          </div>

          {/* Main Heading */}
          <h1
            ref={headingRef}
            className="max-w-6xl font-display text-4xl uppercase  tracking-[0.08em] 
            text-[#FFF7E8] drop-shadow-[0_3px_4px_rgba(35,20,12,0.75)] sm:text-6xl md:text-7xl 
            lg:text-8xl xl:text-[5rem]"
          >
            {language === "ml"
              ? "ശ്രീ വരാഹമൂർത്തി ക്ഷേത്രം"
              : "Sree Varahamoorthy Temple"}
          </h1>

          {/* Location */}
          <p
            ref={locationRef}
            className="mt-7 font-display text-[10px] font-bold uppercase tracking-[0.25em] text-[#F3DFC0] 
            sm:text-base md:tracking-[0.35em]" 
          >
            { language === "ml" ? "പന്നിയൂർ" : "Panniyoor"}
            <span className="mx-2">•</span>
            { language === "ml" ? "തുളുവങ്ങാട്" : "Thuluvangadu"}
            <span className="mx-2">•</span>
            { language === "ml" ? "കണ്ണൂർ" : "Kannur"}
          </p>

          {/* CTA */}
          <a
            ref={buttonRef}
            href="#about"
            className="group mt-9 flex items-center gap-3 rounded-xl bg-[#ff9900] px-7 py-3 font-display text-lg text-[#000000] transition-all duration-500 hover:bg-[#cb5805] hover:text-white"
          >
            <span>{ language === "ml" ? "കൂടുതൽ അറിയുക" : "Know more"}</span>

            <ArrowRight
              size={17}
              strokeWidth={1.5}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <a
        ref={scrollRef}
        href="#about"
        className="absolute bottom-7 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center will-change-transform"
      >
        <div className="flex h-14 w-7 items-start justify-center rounded-full border border-white/80 pt-2">
          <span className="h-2 w-1.5 animate-bounce rounded-full bg-white" />
        </div>

        <span className="mt-3 font-display text-sm tracking-wide text-white">
          Scroll Down
        </span>

        <ChevronDown
          size={15}
          strokeWidth={1}
          className="mt-1 text-white"
        />
      </a>
    </section>
  );
}

export default Hero;