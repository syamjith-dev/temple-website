
import TempleHome from "@/components/TempleHome";

export const metadata = {
  title: "Sree Varahamoorthy Temple | Thuluvangad, Kannur",
  description:
    "Discover Sree Varahamoorthy Temple in Thuluvangad, Kannur, Kerala. Explore its history, poojas, offerings, festivals and temple timings.",

  alternates: {
    canonical: "/en",
    languages: {
      "ml-IN": "/",
      "en-IN": "/en",
      "x-default": "/",
    },
  },
};

export default function EnglishHome() {
  return <TempleHome />;
}
