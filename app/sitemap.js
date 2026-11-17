
import { MetadataRoute } from "next";

export default function sitemap() {
  const baseUrl = "https://sreevarahamoorthy.netlify.app";

  return [
    {
      url: `${baseUrl}/`,
      changeFrequency: "monthly",
      priority: 1,
      alternates: {
        languages: {
          "ml-IN": `${baseUrl}/`,
          "en-IN": `${baseUrl}/en`,
        },
      },
    },
    {
      url: `${baseUrl}/en`,
      changeFrequency: "monthly",
      priority: 0.9,
      alternates: {
        languages: {
          "ml-IN": `${baseUrl}/`,
          "en-IN": `${baseUrl}/en`,
        },
      },
    },
  ];
}
