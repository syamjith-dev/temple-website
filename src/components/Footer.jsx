import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { useLanguage } from "../Context/LanguageContext";

const Footer = () => {
  const footerRef = useRef(null);

  const { language } = useLanguage();

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (reduceMotion) return;

      gsap.fromTo(
        footerRef.current,
        {
          opacity: 0,
          y: 25,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: undefined,
        }
      );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={footerRef}
      className="w-full bg-[#302417] px-6 py-12 text-center"
    >
      <div className="mx-auto flex max-w-6xl flex-col items-center">

        {/* Om */}
        <span className="font-display text-3xl text-[#A67C32]">
          ॐ
        </span>

        {/* Temple Name */}
        <p className="mt-4 font-malayalam text-lg font-medium text-[#F5EBDD] sm:text-xl">
          {language === 'ml' ? "പന്നിയൂർ ശ്രീ വരാഹമൂർത്തി ക്ഷേത്രം" 
          : "Panniyur Sree Varahamurthy Temple"}
        </p>

        {/* Decorative Line */}
        <div className="mt-5 flex items-center gap-3">
          <span className="h-px w-10 bg-[#A67C32]/50" />

          <span className="h-1.5 w-1.5 rotate-45 bg-[#A67C32]" />

          <span className="h-px w-10 bg-[#A67C32]/50" />
        </div>

        {/* Copyright */}
        <p className="mt-5 font-body text-xs tracking-wide text-[#CBBBA3]">
          {language === 'ml' ? "© പന്നിയൂർ ശ്രീ വരാഹമൂർത്തി ക്ഷേത്രം" 
          : "© Panniyur Sree Varahamurthy Temple"}
        </p>

      </div>
    </footer>
  );
};

export default Footer;