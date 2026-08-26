import { Menu, X, Clock3 } from "lucide-react";
import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "ചരിത്രം", href: "#history" },
    { name: "ദൈവം ", href: "#about" },
    { name: "പൂജകൾ ", href: "#pooja" },
    { name: "ഉത്സവം", href: "#ulsavam" },
    { name: "ബന്ധപ്പെടുക", href: "#contact" },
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
            ശ്രീ വരാഹമൂർത്തി ക്ഷേത്രം
          </span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link, index) => (
            <a
              key={link.name}
              href={link.href}
              className={`relative font-body text-sm text-[#ffffff] transition-colors duration-300 font-bold
                hover:text-[#ffb700] ${
                index === 0 ? "text-[#000000]" : ""
              }`}
            >
              {link.name}
            </a>
          ))}

          {/* Temple Timings */}
          <a
            href="#timing"
            className="flex items-center gap-2 rounded-md bg-[#ffaa17] px-5 py-3 font-body text-sm text-[#302417] 
            transition-all duration-300 hover:bg-[#d78d02] hover:text-white "
          >
            <Clock3 size={16} strokeWidth={1.5} />
            Temple Timings
          </a>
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
                {link.name}
              </a>
            ))}

            <a
              href="#timings"
              onClick={() => setMenuOpen(false)}
              className="mt-4 flex items-center justify-center gap-2 border border-[#a67c32] px-5 py-3 font-body text-sm text-[#302417]"
            >
              <Clock3 size={16} />
              Temple Timings
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;