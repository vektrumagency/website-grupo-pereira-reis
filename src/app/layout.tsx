import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import { Providers } from "@/components/providers";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { BRAND, CONTACT, SERVICES, SITE_URL } from "@/lib/content";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

const TITLE = "APR 360° Capital Group";
const DESCRIPTION =
  "Projetos e construção, mediação imobiliária, investimento imobiliário e capital e financiamento, reunidos num só grupo.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${TITLE} · ${BRAND.tagline}`, template: `%s · ${TITLE}` },
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_PT",
    siteName: TITLE,
    title: TITLE,
    description: DESCRIPTION,
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  name: TITLE,
  slogan: BRAND.tagline,
  url: SITE_URL,
  email: CONTACT.email,
  telephone: CONTACT.phone,
  founder: { "@type": "Person", name: "André Pereira dos Reis" },
  areaServed: "PT",
  knowsAbout: SERVICES.map((s) => s.title),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt" className={manrope.variable}>
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Providers>{children}</Providers>
        <WhatsAppButton />
      </body>
    </html>
  );
}
