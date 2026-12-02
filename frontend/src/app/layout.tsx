import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/layout/CustomCursor";
import ScrollProgress from "@/components/layout/ScrollProgress";
import VercelAnalyticsClient from "@/components/layout/VercelAnalyticsClient";
import { PersonJsonLd, WebsiteJsonLd } from "@/components/seo/JsonLd";
import { Toaster } from "sonner";
import { profile } from "@/lib/profile";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  // Core SEO
  title: {
    default: `${profile.shortName} | ${profile.title}`,
    template: `%s | ${profile.shortName} Portfolio`,
  },
  description: profile.bio.hero,

  // Keywords
  keywords: [
    profile.shortName,
    profile.name,
    "Software Developer",
    "Software Engineer",
    "Full Stack Developer",
    "Fullstack Developer",
    "Full Stack Web Developer",
    "Web Developer",
    "Frontend Developer",
    "Backend Developer",
    "Game Developer",
    "Mobile Developer",
    "Junior Software Developer",
    "Entry Level Developer",
    "Fresh Graduate Developer",
    "C# Developer",
    "C#",
    "PHP Developer",
    "PHP",
    "JavaScript Developer",
    "JavaScript",
    "React Developer",
    "React.js",
    "Node.js",
    "SQL Developer",
    "SQL",
    "MySQL",
    "Godot Developer",
    "Roblox Developer",
    "Lua Developer",
    "Portfolio",
    "Philippines",
    "Cebu Developer",
    "Cebu Web Developer",
    "Cebu Software Developer",
    "Cebu Fullstack Developer",
    "Filipino Developer",
    "Philippines Web Developer",
    "Remote Software Developer",
    "Freelance Developer",
    "Hire Developer Cebu",
    "Software Engineer Philippines",
  ],

  // Author
  authors: [{ name: profile.name }],
  creator: profile.name,

  // Open Graph (Facebook, LinkedIn, etc.)
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: `${profile.name}'s Portfolio`,
    title: `${profile.shortName} | ${profile.title} & Full Stack Web Developer`,
    description: profile.bio.hero,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: `${profile.name} - Software Developer | Full Stack & Web Developer Portfolio`,
      },
    ],
  },

  // Twitter Cards
  twitter: {
    card: "summary_large_image",
    title: `${profile.shortName} | ${profile.title} & Full Stack Web Developer`,
    description: profile.bio.hero,
    images: ["/og-image.png"],
  },

  // Robots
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

  // Icons (keep existing)
  icons: {
    icon: [
      { url: "/icons/hd-bongo-cat-icon.png", sizes: "any" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    shortcut: ["/icons/hd-bongo-cat-icon.png", "/favicon.ico"],
    apple: [
      { url: "/icons/hd-bongo-cat-icon.png" },
      { url: "/favicon.png" },
    ],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* JSON-LD Structured Data */}
        <PersonJsonLd />
        <WebsiteJsonLd />
        {/* Preferred PNG favicon */}
        <link rel="icon" type="image/png" href="/icons/hd-bongo-cat-icon.png" />
        <link rel="icon" type="image/png" href="/favicon.png" />
        {/* Legacy/ICO fallbacks */}
        <link rel="icon" href="/favicon.ico" />
        <link rel="shortcut icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/icons/hd-bongo-cat-icon.png" />
        <meta name="theme-color" content="#1A1D21" />
      </head>
      <body
        className={`${plusJakartaSans.variable} ${spaceGrotesk.variable} ${jetBrainsMono.variable} antialiased min-h-[100svh] overflow-x-hidden bg-mica-dark text-text-primary`}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[10001] focus:rounded-lg focus:bg-mica-dark focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-victus-blue focus:ring-2 focus:ring-victus-blue"
        >
          Skip to main content
        </a>
        <CustomCursor />
        <ScrollProgress />
        <video
          autoPlay
          loop
          muted
          playsInline
          className="fixed left-0 top-0 z-[-1] h-full w-full object-cover opacity-50"
          aria-hidden="true"
        >
          <source src="/videos/video_bg.mp4" type="video/mp4" />
        </video>
        <div className="relative z-0 h-full w-full bg-mica-dark/60">{children}</div>
        <VercelAnalyticsClient />
        <Toaster
          position="top-center"
          toastOptions={{
            style: {
              background: "rgba(15, 23, 42, 0.95)",
              border: "1px solid rgba(100, 116, 139, 0.2)",
              color: "#f1f5f9",
              backdropFilter: "blur(12px)",
            },
            className: "shadow-2xl",
          }}
          richColors
          closeButton
        />
      </body>
    </html>
  );
}
