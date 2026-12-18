import "@fontsource-variable/dm-sans/wght.css";
import "@fontsource-variable/fraunces/wght-italic.css";
import "lenis/dist/lenis.css";
import "./globals.css";
import SmoothScroll from "../components/SmoothScroll";
import { brand } from "../lib/business";
import Header from "../components/Header";
import { Footer } from "../components/Contact";
import { StructuredData } from "../components/Seo";
import { businessSchema, siteUrl } from "../lib/seo";

export const metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: brand,
  formatDetection: { telephone: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-US" data-scroll-behavior="smooth">
      <body>
        <SmoothScroll />
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <StructuredData data={businessSchema} />
      </body>
    </html>
  );
}
