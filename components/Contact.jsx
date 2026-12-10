import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLanguage } from "../Context/LanguageContext";
import { Phone } from "lucide-react";
import { SocialLinksData, SocialIcon } from "../data/Social-links-data";

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {

  const { language } = useLanguage();

  const sectionRef = useRef(null);
  const contentRef = useRef(null);
  const mapRef = useRef(null);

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
          x: -40,
        },
        {
          opacity: 1,
          x: 0,
          duration: 0.9,
          ease: "power3.out",
        }
      ).fromTo(
        mapRef.current,
        {
          opacity: 0,
          x: 40,
        },
        {
          opacity: 1,
          x: 0,
          duration: 0.9,
          ease: "power3.out",
        },
        "-=0.7"
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="w-full overflow-hidden bg-[#EFE5D3] px-6 py-20 md:px-10 lg:py-28"
    >
      {/* Heading */}
      <div className="mx-auto flex max-w-6xl flex-col items-center text-center">
        <span className="font-body text-xs font-semibold uppercase tracking-[0.35em] text-[#A67C32]">
          06 — Contact
        </span>

        <h2 className="mt-5 font-malayalam text-3xl font-semibold text-[#302417] sm:text-4xl md:text-5xl">
          {language === "ml" ? "ബന്ധപ്പെടുക" : "Contact"}
        </h2>

        {/* Decorative Line */}
        <div className="mt-7 flex items-center gap-3">
          <span className="h-px w-12 bg-[#A67C32]/50" />

          <span className="h-1.5 w-1.5 rotate-45 bg-[#A67C32]" />

          <span className="h-px w-12 bg-[#A67C32]/50" />
        </div>
      </div>

      {/* Contact Content */}
      <div className="mx-auto mt-12 grid w-full max-w-6xl grid-cols-1 gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">

        {/* Information */}
        <div
          ref={contentRef}
          className="flex flex-col justify-center"
        >
          <p className="font-malayalam text-base leading-8 text-[#5B4A38] sm:text-lg sm:leading-9">
            
            {
              language === "ml" ? `ക്ഷേത്രത്തിലേക്ക് എത്തിച്ചേരുന്നതിനും കൂടുതൽ വിവരങ്ങൾ
            അറിയുന്നതിനും താഴെ നൽകിയിരിക്കുന്ന വിവരങ്ങൾ ഉപയോഗിക്കാം.` : `The information given below can be used to reach the temple and get more 
              information.`
            }
          </p>

          <div className="mt-8 border-t border-[#A67C32]/25">

            {/* Address */}
            <div className="border-b border-[#A67C32]/25 py-5">
              <span className="font-body text-xs font-semibold uppercase tracking-[0.2em] text-[#A67C32]">
                Address
              </span>

              <p className="mt-2 font-malayalam text-base leading-8 text-[#302417] sm:text-lg">
                {language === "ml" ? "പന്നിയൂർ, തുളുവങ്ങാട്," : "Panniyoor, Thuluvangadu"}
                <br />
                {language === "ml" ? "കണ്ണൂർ – 670142" : "Kannur - 670142"}
              </p>
            </div>

            {/* Travel */}
            <div className="border-b border-[#A67C32]/25 py-5">
              <span className="font-body text-xs font-semibold uppercase tracking-[0.2em] text-[#A67C32]">
                How to Reach
              </span>

              <p className="mt-2 font-malayalam text-base leading-8 text-[#302417] sm:text-lg">
                {language === 'ml' ? "കണ്ണൂർ നഗരത്തിൽ നിന്ന് റോഡ് സൗകര്യം"
                : "Road access from kannur city"}
              </p>
            </div>

            {/* Phone */}
            <div className="border-b border-[#A67C32]/25 py-5">
              <span className="font-body text-xs font-semibold uppercase tracking-[0.2em] text-[#A67C32]">
                Phone
              </span>

              <p className="mt-2 font-display text-lg tracking-wide text-[#573918] flex gap-2
              font-bold">
               <Phone className="text-[#75634E]"/> 954 444 8138
              </p>
            </div>

            {/* Social Links */}
            <div className="py-5">
              <div className="flex items-center gap-3.5">
                {SocialLinksData.map((social) => (
                  <a
                    key={social.id}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer me"
                    aria-label={language === "ml" ? social.ml : social.en}
                    title={language === "ml" ? social.ml : social.en}
                    className="group flex h-12 w-12 items-center justify-center rounded-full border border-[#A67C32]/35 bg-[#F6F1E7] text-[#8F6827] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#A67C32] hover:bg-[#A67C32] hover:text-[#F6F1E7] hover:shadow-[0_10px_24px_-10px_rgba(166,124,50,0.65)]"
                  >
                    <SocialIcon
                      id={social.id}
                      className="h-5 w-5 transition-transform duration-300 group-hover:scale-110"
                    />
                  </a>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* Map */}
        <div
          ref={mapRef}
          className="overflow-hidden rounded-xl border border-[#A67C32]/25 bg-[#F6F1E7] p-2"
        >
          <iframe
            title="Panniyoor Temple Location Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1011462.5584753497!2d75.0821287965987!3d11.458736019399879!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba440d6762fffff%3A0xe8485378d364fd!2sSree%20Varahamoorthy%20Temple%2C%20Panniyoor%2C%20Thuluvankadu!5e1!3m2!1sen!2sin!4v1774246057683!5m2!1sen!2sin"
            width="100%"
            height="420"
            className="block w-full rounded-lg border-0"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

      </div>
    </section>
  );
};

export default Contact;