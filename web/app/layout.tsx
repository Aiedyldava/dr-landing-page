import type { Metadata } from "next";
import { info, siteMeta } from "@/lib/content";
import localFont from "next/font/local";
import "./globals.css";
import "./hero.css";
import "./sections.css";
import "./services.css";
import "./work.css";
import "./method.css";
import "./studio.css";
import "./contact.css";
import { LanguageProvider } from "@/components/providers/language-provider";
import { MotionSettingsProvider } from "@/components/providers/motion-settings";

const headline = localFont({
  src: "./fonts/MozillaHeadline.woff2",
  variable: "--font-headline",
  weight: "200 700",
  display: "swap",
});
const jakarta = localFont({
  src: "./fonts/PlusJakartaSans.woff2",
  variable: "--font-jakarta",
  weight: "200 800",
  display: "swap",
});

const { title, description } = siteMeta.id;
const company = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Aetheris",
  legalName: info.legalName,
  url: info.websiteHref,
  logo: new URL("/studio/logo-dark.webp", info.websiteHref).href,
  email: info.email,
  telephone: info.whatsapp,
  address: info.address,
};
export const metadata: Metadata = {
  metadataBase: new URL(info.websiteHref),
  alternates: { canonical: "/" },
  title,
  description,
  openGraph: {
    type: "website",
    title,
    description,
    siteName: "Aetheris",
    locale: "id_ID",
    alternateLocale: "en_US",
    url: info.websiteHref,
    images: [{ url: "/studio/social.jpg", width: 1200, height: 630, alt: "Aetheris" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/studio/social.jpg"] },
};

// Keep HTTP bookmarks working when the Pages origin cannot enforce HTTPS behind the proxy.
const preferHttps = `
  if (location.protocol === "http:" && ["aetheris.id", "www.aetheris.id"].includes(location.hostname)) {
    location.replace("https://www.aetheris.id" + location.pathname + location.search + location.hash);
  }
`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className={headline.variable + " " + jakarta.variable}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: preferHttps }} />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(company) }}
        />
        <LanguageProvider>
          <MotionSettingsProvider>{children}</MotionSettingsProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
