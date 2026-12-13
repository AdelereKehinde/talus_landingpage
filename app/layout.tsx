import type { Metadata } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  ? new URL(process.env.NEXT_PUBLIC_SITE_URL)
  : undefined;

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: "Talus & Arch | Architectural Stone Sourcing & Procurement",
  description:
    "Talus & Arch provides architectural stone sourcing and procurement coordination for commercial, hospitality, architectural, and luxury residential developments.",
  applicationName: "Talus & Arch",
  openGraph: {
    title: "Talus & Arch | Architectural Stone Sourcing & Procurement",
    description:
      "Natural stone sourcing and procurement coordination for commercial and architectural projects.",
    type: "website",
    images: [
      {
        url: "https://images.openai.com/static-rsc-4/G1LFKiR-72rnoObzrvA46Vu_yHhjvu6pcDMzk4H0OoVnhdeA4f0kMaj0ek5XXWrfP8d_1ET2EK_BqrAY908tIbmzMtPdM5plqRNhjiRCVYsMW4AjqH_JQu1z4beYLsqWGW1sG1jy1VuVYtMpVyxMMJtoG-B73oLjq8HRZC3OQxc?purpose=inline",
        alt: "Modern architectural space with natural stone finishes",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Talus & Arch | Architectural Stone Sourcing & Procurement",
    description:
      "Natural stone sourcing and procurement coordination for commercial and architectural projects.",
  },
  ...(siteUrl ? { alternates: { canonical: "/" } } : {}),
  ...(process.env.GOOGLE_SITE_VERIFICATION
    ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } }
    : {}),
  robots: { index: true, follow: true },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Talus & Arch",
  description:
    "Architectural stone sourcing and procurement coordination for commercial, hospitality, architectural, and luxury residential developments.",
  email: "info@talusandarch.com",
  ...(siteUrl ? { url: siteUrl.toString() } : {}),
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}
