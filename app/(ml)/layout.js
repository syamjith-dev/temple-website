
import "../globals.css";
import Providers from "../providers";

export const metadata = {
  metadataBase: new URL("https://sreevarahamoorthy.netlify.app"),
  openGraph: {
    type: "website",
    siteName: "Sree Varahamoorthy Temple",
  },
};

export default function MalayalamLayout({ children }) {
  return (
    <html lang="ml-IN">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
