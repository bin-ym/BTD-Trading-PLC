import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { GoogleAnalytics } from "@/components/analytics/GoogleAnalytics";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { LanguageProvider } from "@/contexts/LanguageContext";
import {
  DEFAULT_OG_IMAGE,
  LOGO_OG_IMAGE,
  SITE_NAME,
  SITE_URL,
} from "@/lib/seo";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const googleVerification =
  process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim() || undefined;
const bingVerification =
  process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION?.trim() || undefined;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8fafc" },
    { media: "(prefers-color-scheme: dark)", color: "#0b1016" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} | Professional Cleaning Services in Addis Ababa`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "BTD Trading PLC (ቢቲዲ ትሬዲንግ) provides professional office, building, commercial, and hospital cleaning plus floor polishing in Addis Ababa, Ethiopia.",
  keywords: [
    "BTD Cleaning Services",
    "BTD Trading Addis Ababa",
    "BTD Trading PLC Ethiopia",
    "Cleaning Services Ethiopia",
    "Office Cleaning Addis Ababa",
    "Commercial Cleaning Ethiopia",
    "Building Cleaning Addis Ababa",
    "Hospital Cleaning Ethiopia",
    "Facility Management Ethiopia",
    "BTD Trading PLC",
    "Ethiopia Cleaning Company",
    "Megenagna Cleaning Services",
    "Amecha Cleaning",
    "Floor Polishing Addis Ababa",
    "Janitorial Services Addis Ababa",
    "የጽዳት አገልግሎት ኢትዮጵያ",
    "አዲስ አበባ የጽዳት ድርጅት",
    "የቢሮ ጽዳት",
    "የህንፃ ጽዳት",
    "ቢቲዲ ትሬዲንግ",
    "ቢቲዲ ትሬዲንግ ኃ/የተ/የግ/ማህበር",
    "ቢቲዲ ጽዳት አገልግሎት",
  ],
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  applicationName: SITE_NAME,
  category: "Business & Facility Services",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  appleWebApp: {
    capable: true,
    title: "BTD Trading PLC",
    statusBarStyle: "default",
  },
  other: {
    "geo.region": "ET-AA",
    "geo.placename": "Addis Ababa",
    "geo.position": "9.0148611;38.8074722",
    ICBM: "9.0148611, 38.8074722",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: ["am_ET"],
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `${SITE_NAME} | Professional Cleaning Services in Addis Ababa`,
    description:
      "BTD Trading PLC (ቢቲዲ ትሬዲንግ) provides professional office, building, commercial, and hospital cleaning plus floor polishing in Addis Ababa, Ethiopia.",
    images: [DEFAULT_OG_IMAGE, LOGO_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} | Professional Cleaning Services in Addis Ababa`,
    description:
      "Professional commercial, office, building, and hospital cleaning services in Addis Ababa, Ethiopia. 40+ trained staff and on-site shift leaders.",
    images: [DEFAULT_OG_IMAGE.url],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/images/logo.png", sizes: "1280x1280", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
      { url: "/images/logo.png" },
    ],
  },
  ...((googleVerification || bingVerification) && {
    verification: {
      ...(googleVerification ? { google: googleVerification } : {}),
      ...(bingVerification ? { other: { "msvalidate.01": bingVerification } } : {}),
    },
  }),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable}`}
      style={{ scrollBehavior: "smooth" }}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');if(t==='dark'){document.documentElement.classList.add('dark');}else{document.documentElement.classList.remove('dark');}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="bg-background text-foreground min-h-screen overflow-x-hidden antialiased">
        <LanguageProvider>
          <ThemeProvider>
            <div className="ethiopian-stripe-top" />
            {children}
            <div className="ethiopian-stripe-bottom" />
          </ThemeProvider>
        </LanguageProvider>
        <GoogleAnalytics />
      </body>
    </html>
  );
}
