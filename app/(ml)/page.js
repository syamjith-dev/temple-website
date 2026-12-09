import TempleHome from "@/components/TempleHome";

export const metadata = {
  title: "ശ്രീ വരാഹമൂർത്തി ക്ഷേത്രം | Sree Varahamoorthy Temple, Kannur",
  description:
    "തുളുവങ്ങാട്, കണ്ണൂരിലെ ശ്രീ വരാഹമൂർത്തി ക്ഷേത്രം (Sree Varahamoorthy Temple, Kannur). ക്ഷേത്ര ചരിത്രം, പൂജകൾ, വഴിപാടുകൾ, ഉത്സവങ്ങൾ, ദർശന സമയം, ക്ഷേത്രത്തിലേക്കുള്ള വഴി എന്നിവ അറിയാം.",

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