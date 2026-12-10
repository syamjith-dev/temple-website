
import "../globals.css";
import Providers from "../providers";
import TempleStructuredData from "@/components/TempleStructuredData";

export const metadata = {
  metadataBase: new URL("https://sreevarahamoorthy.netlify.app"),

  title: "ശ്രീ വരാഹമൂർത്തി ക്ഷേത്രം | തുളുവങ്ങാട്, കണ്ണൂർ",

  description:
    "പന്നിയൂർ ശ്രീ വരാഹമൂർത്തി ക്ഷേത്രം, തുളുവങ്ങാട്, കണ്ണൂർ, കേരളം. ക്ഷേത്ര ചരിത്രം, പൂജകൾ, വഴിപാടുകൾ, ഉത്സവം, ഗാലറി എന്നിവ അറിയാം.",

  authors: [
    { name: "Sree Varahamoorthy Temple, Kannur" },
  ],

  alternates: {
    canonical: "/",
    languages: {
      "ml-IN": "/",
      "en-IN": "/en",
      "x-default": "/",
    },
  },

  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon-512.png", type: "image/png", sizes: "512x512" },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-icon.png",
  },

  openGraph: {
    type: "website",
    siteName: "Sree Varahamoorthy Temple",
    title: "ശ്രീ വരാഹമൂർത്തി ക്ഷേത്രം | തുളുവങ്ങാട്, കണ്ണൂർ",
    description:
      "പന്നിയൂർ, തുളുവങ്ങാട്, കണ്ണൂരിലെ ശ്രീ വരാഹമൂർത്തി ക്ഷേത്രത്തിന്റെ ചരിത്രം, പൂജകൾ, വഴിപാടുകൾ, ഉത്സവം എന്നിവ അറിയാം.",
    url: "/",
    locale: "ml_IN",
    alternateLocale: ["en_IN"],
    images: [
      {
        url: "/images/temple-2.webp",
        alt: "Sree Varahamoorthy Temple, Kannur",
      },
    ],
  },
};

export default function MalayalamLayout({ children }) {
  return (
    <html lang="ml-IN">
      <body>
        <TempleStructuredData />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
