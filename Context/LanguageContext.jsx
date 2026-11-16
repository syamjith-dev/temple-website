
"use client";

import {
  createContext,
  useContext,
  useState,
} from "react";
import { usePathname, useRouter } from "next/navigation";

const LanguageContext = createContext(undefined);

export const LanguageProvider = ({ children }) => {
  const pathname = usePathname();
  const router = useRouter();

  const language = pathname.startsWith("/en") ? "en" : "ml";

  const changeLanguage = (lang) => {
    if (lang === language) return;

    if (lang === "en") {
      router.push("/en");
    } else {
      router.push("/");
    }
  };

  return (
    <LanguageContext.Provider value={{ language, changeLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error("useLanguage must be used inside LanguageProvider");
  }

  return context;
};
