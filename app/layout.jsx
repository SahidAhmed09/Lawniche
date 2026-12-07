import "./route.css";
import { Onest, Schibsted_Grotesk } from "next/font/google";
import { site } from "../data/site";
import { Intro, IntroScript } from "../components/Intro";

const display = Schibsted_Grotesk({ subsets: ["latin"], variable: "--f-display", display: "swap" });
const text = Onest({ subsets: ["latin"], variable: "--f-text", display: "swap" });

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Lawniche Guwahati | Insolvency, Legal, CA & CS Firm", template: "%s | Lawniche" },
  description: site.description,
  applicationName: site.name,
  // Set these in Vercel once the search consoles issue verification codes.
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION,
    other: process.env.NEXT_PUBLIC_BING_VERIFICATION ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_VERIFICATION } : {},
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large" } },
};

export const viewport = { width: "device-width", initialScale: 1, themeColor: "#062c51" };

export default function RootLayout({ children }) {
  return (
    <html lang={site.lang} className={`${display.variable} ${text.variable}`} suppressHydrationWarning>
      <body>
        <IntroScript />
        <Intro />
        {children}
      </body>
    </html>
  );
}
