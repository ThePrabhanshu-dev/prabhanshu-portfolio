import type { Metadata, Viewport } from "next";
import { Archivo, DM_Sans, Homemade_Apple, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { siteConfig } from "@/lib/site-data";
import { SITE_URL } from "@/lib/site-url";
import { BackgroundFX } from "@/components/layout/background-fx";
import { BackToTop } from "@/components/layout/back-to-top";
import { CustomCursor } from "@/components/layout/custom-cursor";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { Preloader } from "@/components/layout/preloader";

const body = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

const display = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const script = Homemade_Apple({
  variable: "--font-homemade",
  subsets: ["latin"],
  display: "swap",
  weight: "400",
});

const mono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${siteConfig.name} — ${siteConfig.role} | Software Engineer Portfolio`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.longDescription,
  applicationName: `${siteConfig.name} Portfolio`,
  authors: [{ name: siteConfig.name, url: siteConfig.github }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  keywords: [...siteConfig.keywords],
  category: "technology",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: `${siteConfig.name} — Portfolio`,
    title: `${siteConfig.name} — ${siteConfig.role}`,
    description: siteConfig.description,
    images: [
      {
        url: `${SITE_URL}/og-image.png`,
        width: 1200,
        height: 630,
        type: "image/png",
        alt: `${siteConfig.name} — ${siteConfig.role}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — ${siteConfig.role}`,
    description: siteConfig.description,
    images: [`${SITE_URL}/og-image.png`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  icons: {
    icon: [{ url: `${SITE_URL}/favicon.svg`, type: "image/svg+xml" }],
    apple: [{ url: `${SITE_URL}/apple-icon.png`, sizes: "180x180" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#f2f1ec",
  width: "device-width",
  initialScale: 1,
  colorScheme: "light dark",
};

/**
 * Runs before hydration so the first paint already uses the saved theme.
 * The `v2` key intentionally differs from the previous build's `ps-theme`,
 * which defaulted to the OS colour scheme and would otherwise force returning
 * visitors into the old dark theme instead of the new paper default.
 */
const themeScript = `
(function () {
  try {
    var stored = localStorage.getItem('ps-theme-v2');
    var theme = stored === 'light' || stored === 'dark'
      ? stored
      : 'light';
    document.documentElement.dataset.theme = theme;
  } catch (e) {
    document.documentElement.dataset.theme = 'light';
  }
})();
`;

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteConfig.name,
  alternateName: siteConfig.professionalName,
  jobTitle: siteConfig.role,
  description: siteConfig.longDescription,
  url: SITE_URL,
  image: `${SITE_URL}/og-image.png`,
  email: `mailto:${siteConfig.email}`,
  address: {
    "@type": "PostalAddress",
    addressCountry: "IN",
  },
  sameAs: [siteConfig.github, siteConfig.linkedin],
  knowsAbout: [
    ".NET",
    "ASP.NET Core",
    "C#",
    "Microsoft SQL Server",
    "REST API",
    "SAP S/4HANA",
    "Python",
  ],
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "LDC Group of Institute",
  },
  hasOccupation: {
    "@type": "Occupation",
    name: "Full-Stack .NET Developer",
    occupationLocation: { "@type": "Country", name: "India" },
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-theme="light"
      suppressHydrationWarning
      className={`${body.variable} ${display.variable} ${script.variable} ${mono.variable} h-full antialiased`}
    >
      <head>
        <Script id="theme-init" strategy="beforeInteractive">
          {themeScript}
        </Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </head>
      <body className="flex min-h-full flex-col">
        <a href="#main" className="skip-to-content">
          Skip to content
        </a>
        <Preloader />
        <CustomCursor />
        <BackgroundFX />
        <Navbar />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}