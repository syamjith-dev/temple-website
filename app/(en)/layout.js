
import "../globals.css";
import Providers from "../providers";
import TempleStructuredData from "@/components/TempleStructuredData";

export const metadata = {
  metadataBase: new URL("https://sreevarahamoorthy.netlify.app"),

  title: "Sree Varahamoorthy Temple | Thuluvangad, Kannur",

  description:
    "Discover Sree Varahamoorthy Temple in Thuluvangad, Kannur, Kerala. Explore its history, poojas, offerings, festivals and temple timings.",

  authors: [
    { name: "Sree Varahamoorthy Temple, Kannur" },
  ],

  alternates: {
    canonical: "/en",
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
    title: "Sree Varahamoorthy Temple | Thuluvangad, Kannur",
    description:
      "Explore the history, poojas, offerings and festivals of Sree Varahamoorthy Temple in Thuluvangad, Kannur, Kerala.",
    url: "/en",
    locale: "en_IN",
    alternateLocale: ["ml_IN"],
    images: [
      {
        url: "/images/temple-2.webp",
        alt: "Sree Varahamoorthy Temple, Kannur",
      },
    ],
  },
};

export default function EnglishLayout({ children }) {
  return (
    <html lang="en-IN">
      <body>
        <TempleStructuredData />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
