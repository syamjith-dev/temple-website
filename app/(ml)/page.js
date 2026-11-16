
import TempleHome from "@/components/TempleHome";

export const metadata = {
  title: "ശ്രീ വരാഹമൂർത്തി ക്ഷേത്രം | തുളുവങ്ങാട്, കണ്ണൂർ",
  description:
    "തുളുവങ്ങാട്, കണ്ണൂരിലെ ശ്രീ വരാഹമൂർത്തി ക്ഷേത്രത്തിന്റെ ചരിത്രം, പൂജകൾ, വഴിപാടുകൾ, ഉത്സവങ്ങൾ, ദർശന സമയം എന്നിവ അറിയാം.",

  alternates: {
    canonical: "/",
    languages: {
      "ml-IN": "/",
      "en-IN": "/en",
      "x-default": "/",
    },
  },
};


export default function Home() {
  return <TempleHome />;
}
