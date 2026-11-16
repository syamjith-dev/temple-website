
import "../globals.css";
import Providers from "../providers";

export const metadata = {
  metadataBase: new URL("https://sreevarahamoorthy.netlify.app"),
  openGraph: {
    type: "website",
    siteName: "Sree Varahamoorthy Temple",
  },
};

export default function EnglishLayout({ children }) {
  return (
    <html lang="en-IN">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
