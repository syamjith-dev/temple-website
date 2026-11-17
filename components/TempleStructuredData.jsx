
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "HinduTemple",
      "@id": "https://sreevarahamoorthy.netlify.app/#temple",
      name: "Sree Varahamoorthy Temple",
      alternateName: [
        "Sree Varaha Moorthy Temple",
        "Panniyoor Sree Varahamoorthy Temple",
        "ശ്രീ വരാഹമൂർത്തി ക്ഷേത്രം",
        "പന്നിയൂർ ശ്രീ വരാഹമൂർത്തി ക്ഷേത്രം",
      ],
      url: "https://sreevarahamoorthy.netlify.app/",
      description:
        "Sree Varahamoorthy Temple at Panniyoor, Thuluvangad, Kannur, Kerala, India.",
      inLanguage: ["ml-IN", "en-IN"],
      address: {
        "@type": "PostalAddress",
        streetAddress: "Panniyoor, Thuluvangad",
        addressLocality: "Kannur",
        addressRegion: "Kerala",
        postalCode: "670142",
        addressCountry: "IN",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 11.8745,
        longitude: 75.3704,
      },
      image: [
        "https://sreevarahamoorthy.netlify.app/images/templeicon.webp",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://sreevarahamoorthy.netlify.app/#website",
      url: "https://sreevarahamoorthy.netlify.app/",
      name: "Sree Varahamoorthy Temple",
      alternateName: "ശ്രീ വരാഹമൂർത്തി ക്ഷേത്രം",
      inLanguage: ["ml-IN", "en-IN"],
      about: {
        "@id": "https://sreevarahamoorthy.netlify.app/#temple",
      },
    },
  ],
};

export default function TempleStructuredData() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(structuredData),
      }}
    />
  );
}
