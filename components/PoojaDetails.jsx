
"use client";

import { useState } from "react";
import Link from "next/link";
import PoojaData from "../data/Pooja-data";
import { useLanguage } from "../Context/LanguageContext";
import Footer from "./Footer";
import { Phone } from "lucide-react";

const PoojaDetails = () => {
  const { language: contextLanguage } = useLanguage();
  const [language, setLanguage] = useState(contextLanguage);

  return (
    <>
      <main className="min-h-screen bg-[#F6F1E7] px-6 py-16 md:px-10 lg:py-15">
        <div className="mx-auto w-full max-w-6xl">

          {/* Top Bar: Back Link & Language Switcher */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href={language === "ml" ? "/#pooja" : "/en#pooja"}
              className="group inline-flex items-center gap-2 font-body text-sm font-medium text-[#8F6827] transition-colors hover:text-[#302417]"
            >
              <span className="text-lg transition-transform duration-300 group-hover:-translate-x-1">
                ←
              </span>

              {language === "ml" ? "ഹോം പേജിലേക്ക്" : "Back to Home"}
            </Link>

            <div
              role="group"
              aria-label="Language selector"
              className="flex items-center rounded-full border border-[#A67C32]/40 bg-[#F6F1E7]/90 p-1 shadow-sm"
            >
              <button
                type="button"
                onClick={() => setLanguage("ml")}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all duration-300 ${language === "ml"
                  ? "bg-[#302417] text-[#F5EBDD]"
                  : "text-[#5B4A38] hover:text-[#A67C32]"
                  }`}
              >
                മലയാളം
              </button>

              <button
                type="button"
                onClick={() => setLanguage("en")}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all duration-300 ${language === "en"
                  ? "bg-[#302417] text-[#F5EBDD]"
                  : "text-[#5B4A38] hover:text-[#A67C32]"
                  }`}
              >
                English
              </button>
            </div>
          </div>

          {/* Page Heading */}
          <header className="mt-12 flex flex-col items-center text-center">
            <span className="font-body text-xs font-semibold uppercase tracking-[0.35em] text-[#A67C32]">
              Sree Varahamoorthy Temple
            </span>

            <h1 className="mt-5 font-malayalam text-3xl font-semibold text-[#302417] sm:text-4xl md:text-5xl">
              {language === "ml"
                ? "പൂജകളും വഴിപാടുകളും"
                : "Poojas and Offerings"}
            </h1>

            <div
              aria-hidden="true"
              className="mt-7 flex items-center gap-3"
            >
              <span className="h-px w-12 bg-[#A67C32]/50" />
              <span className="h-1.5 w-1.5 rotate-45 bg-[#A67C32]" />
              <span className="h-px w-12 bg-[#A67C32]/50" />
            </div>

            <p className="mt-6 max-w-2xl font-malayalam text-sm leading-7 text-[#75634E] sm:text-base">
              {language === "ml"
                ? "ക്ഷേത്രത്തിൽ നടത്തപ്പെടുന്ന പ്രധാന പൂജകളുടെയും വഴിപാടുകളുടെയും വിവരങ്ങളും നിരക്കുകളും താഴെ നൽകുന്നു."
                : "Find the details and listed rates of the poojas and offerings available at the temple."}
            </p>
          </header>

          {/* Pooja List */}
          <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PoojaData.map((pooja, index) => (
              <article
                key={pooja.id}
                className="group flex min-h-36 flex-col justify-between rounded-2xl border border-[#A67C32]/20 bg-white/50 p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#A67C32]/60 hover:bg-[#EFE5D3] hover:shadow-md"
              >
                <div className="flex items-start gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#A67C32]/30 font-body text-xs font-semibold text-[#A67C32]">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <h2 className="font-malayalam text-base font-medium leading-7 text-[#4B3A29] transition-colors duration-300 group-hover:text-[#8F6827]">
                    {language === "ml" ? pooja.ml : pooja.en}
                  </h2>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#A67C32]/15 pt-4">
                  <span className="font-body text-xs uppercase tracking-wider text-[#9A8872]">
                    {language === "ml" ? "നിരക്ക്" : "Rate"}
                  </span>

                  <span className="font-body text-lg font-semibold text-[#A67C32]">
                    ₹{pooja.price.toLocaleString("en-IN")}
                  </span>
                </div>
              </article>
            ))}
          </div>

          {/* Note */}
          <div className="mt-12 rounded-xl border border-[#A67C32]/20 bg-[#EFE5D3]/60 px-6 
          py-5 text-center flex flex-col items-center gap-6">
            <p className="font-malayalam text-sm leading-7 text-[#75634E]">
              {language === "ml"
                ? "വഴിപാടുകളുടെ നിരക്കുകളെക്കുറിച്ചും മറ്റ് വിവരങ്ങളെക്കുറിച്ചും കൂടുതൽ അറിയാൻ ക്ഷേത്രവുമായി നേരിട്ട് ബന്ധപ്പെടുക."
                : "For confirmation of offering rates and further details, please contact the temple directly."}
            </p>
            <a href="tel:+919544448138" className="text-md font-bold border border-[#9b6e3c] 
            bg-[#A67C32] rounded-full px-5 py-2 flex gap-2 items-center hover:scale-105
            transition-all duration-500 ">
              <Phone className="text-[#ffffff]"/>
              {language === "ml"
                ? "ബന്ധപ്പെടുക"
                : "Contact"}
            </a>
          </div>

          {/* Back to Home */}
          <div className="mt-12 flex justify-center">
            <Link
              href={language === "ml" ? "/" : "/en"}
              className="rounded-full bg-[#A67C32] px-8 py-3 font-body text-sm font-semibold uppercase tracking-wider text-white transition-all duration-300 hover:bg-[#805A22]"
            >
              {language === "ml" ? "ഹോം പേജിലേക്ക് മടങ്ങുക" : "Back to Home"}
            </Link>
          </div>
        </div>

      </main>
      <Footer />
    </>
  );
};

export default PoojaDetails;
