import { Menu, X, Clock3 } from "lucide-react";
import { useState } from "react";
import LanguageSelector from "./LanguageSelector";
import { useLanguage } from "../Context/LanguageContext";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const { language } = useLanguage();

  const navLinks = [
    { ml: "ചരിത്രം", en: "History", href: "#history" },
    { ml: "ദൈവം", en: "God", href: "#about" },
    { ml: "പൂജകൾ", en: "Pooja", href: "#pooja" },
    { ml: "ഉത്സവം", en: "Festival", href: "#festival" },
    { ml: "ബന്ധപ്പെടുക", en: "Contact", href: "#contact" },
  ];

  return (
    <header className="absolute top-0  z-50 h-15 w-full  bg-[#00000032] backdrop-blur-2xl">
      <nav className="h-15 mx-auto flex max-w-375 items-center justify-between px-6 py-6 md:px-10 lg:px-14">

        {/* Logo */}
        <a href="#home" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center text-[#ffa200]">
            <svg viewBox="0 0 64 64" fill="none" className="h-10 w-10">
              <path d="M32 5L24 14H40L32 5Z" stroke="currentColor" strokeWidth="1.7" />
              <path d="M19 17H45V24H19V17Z" stroke="currentColor" strokeWidth="1.7" />
              <path d="M14 27H50V56H14V27Z" stroke="currentColor" strokeWidth="1.7" />
              <path d="M22 27V56M32 27V56M42 27V56" stroke="currentColor" strokeWidth="1.5" />
              <path d="M10 56H54" stroke="currentColor" strokeWidth="2" />
            </svg>
          </div>

          <span className="font-display text-xl font-semibold tracking-wide text-[#ffffff] 
          md:text-2xl">
            {language === "ml"
              ? "ശ്രീ വരാഹമൂർത്തി ക്ഷേത്രം"
              : "Sree Varahamoorthy Temple"}
          </span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link, index) => (
            <a
              key={link.name}
              href={link.href}
              className={`relative font-body text-sm text-[#ffffff] transition-colors duration-300 font-bold
                hover:text-[#ffb700] ${index === 0 ? "text-[#000000]" : ""
                }`}
            >
              {language === "ml" ? link.ml : link.en}
            </a>
          ))}

          <LanguageSelector />
        </div>

        {/* Mobile Button */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex h-11 w-11 items-center justify-center border border-[#a67c32]/60 
          bg-white text-[#302417] backdrop-blur-sm lg:hidden rounded-md"
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="mx-5 border border-[#a67c32]/30 bg-[#f6f1e7]/95 px-6 py-5 shadow-lg backdrop-blur-md lg:hidden">
          <div className="flex flex-col">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className=" text-center border-b border-[#a67c32]/15 py-4 font-body text-sm text-[#302417] transition-colors hover:text-[#a67c32]"
              >
                {language === "ml" ? link.ml : link.en}
              </a>
            ))}

            <LanguageSelector />
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;