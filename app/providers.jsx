
"use client";

import { LanguageProvider } from "@/Context/LanguageContext";

export default function Providers({ children }) {
  return (
    <LanguageProvider>
      {children}
    </LanguageProvider>
  );
}
