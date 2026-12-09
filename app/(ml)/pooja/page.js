
import PoojaDetails from "@/components/PoojaDetails";

export const metadata = {
  title: "പൂജകളും വഴിപാടുകളും | Sree Varahamoorthy Temple",
  description:
    "പന്നിയൂർ ശ്രീ വരാഹമൂർത്തി ക്ഷേത്രത്തിലെ പൂജകൾ, വഴിപാടുകൾ, അവയുടെ നിരക്കുകൾ എന്നിവ അറിയാം. Sree Varahamoorthy Temple, Kannur.",

  alternates: {
    canonical: "/pooja",
  },

  openGraph: {
    type: "website",
    title: "പൂജകളും വഴിപാടുകളും | Sree Varahamoorthy Temple",
    description:
      "ശ്രീ വരാഹമൂർത്തി ക്ഷേത്രത്തിലെ പൂജകളുടെയും വഴിപാടുകളുടെയും വിവരങ്ങളും നിരക്കുകളും.",
    url: "/pooja",
  },
};

export default function PoojaPage() {
  return <PoojaDetails />;
}
