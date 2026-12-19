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
  icons: {
    icon: [{ url: "/talus.png", type: "image/png" }],
    shortcut: "/talus.png",
    apple: "/talus.png",
  },
  openGraph: {
    title: "Talus & Arch | Architectural Stone Sourcing & Procurement",
    description:
      "Natural stone sourcing and procurement coordination for commercial and architectural projects.",
    type: "website",
    images: [
      {
        url: "/talus.png",
        alt: "Talus & Arch logo",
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
