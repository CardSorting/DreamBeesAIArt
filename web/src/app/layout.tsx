import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Outfit } from "next/font/google";
import "./globals.css";
import { SITE_DEFAULTS, ORGANIZATION_SCHEMA, WEBSITE_SCHEMA, SITE_NAVIGATION_SCHEMA } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { SeoCrawlerNav } from "@/components/SeoCrawlerNav";
import { AuthProvider } from "@/contexts/AuthContext";
import { LiteProvider } from "@/contexts/LiteContext";
import { Toaster } from "react-hot-toast";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  ...SITE_DEFAULTS,
  title: {
    default: "DreamBees | AI Image Studio",
    template: "%s",
  },
  applicationName: "DreamBees",
  category: "technology",
  icons: {
    icon: [{ url: "/dreambees_icon.png", type: "image/png" }],
    apple: [{ url: "/dreambees_icon.png", type: "image/png" }],
  },
  manifest: "/manifest.webmanifest",
  formatDetection: {
    telephone: false,
    email: false,
    address: false,
  },
  other: {
    ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
      ? { "google-site-verification": process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
      : {}),
    ...(process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
      ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION }
      : {}),
  },
};

export const viewport: Viewport = {
  themeColor: "#070708",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${outfit.variable} h-full antialiased`}
    >
      <head>
        <link rel="preconnect" href="https://cdn.dreambeesai.com" crossOrigin="" />
        <link rel="dns-prefetch" href="https://cdn.dreambeesai.com" />
        <link rel="dns-prefetch" href="https://firebasestorage.googleapis.com" />
      </head>
      <body className="min-h-full flex flex-col font-sans">
        <JsonLd data={[ORGANIZATION_SCHEMA, WEBSITE_SCHEMA, SITE_NAVIGATION_SCHEMA]} graph />
        <SeoCrawlerNav />
        <AuthProvider>
          <LiteProvider>
            {children}
            <Toaster position="bottom-right" />
          </LiteProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
