// app/layout.tsx

import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Providers } from "./providers";
import PageTransition from "@/components/PageTransition";
import CustomCursor from "@/components/CustomCursor";
import ParallaxBackground from "@/components/ParallaxBackground";
import SmoothScroll from "@/components/SmoothScroll";
import Preloader from "@/components/Preloader";
import { Analytics } from "@vercel/analytics/react";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Dhaval Dharaiya | Full Stack Developer",
  description: "I'm a passionate developer specializing in both mobile and web development. Explore my latest projects and skills.",
  keywords: ["Dhaval Dharaiya", "portfolio", "web developer", "full stack", "Flutter developer", "React developer", "Next.js"],
  authors: [{ name: "Dhaval Dharaiya" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://dhavaldharaiya.com",
    title: "Dhaval Dharaiya | Full Stack Developer",
    description: "I'm a passionate developer specializing in both mobile and web development. Explore my latest projects and skills.",
    siteName: "Dhaval Dharaiya Portfolio",
    images: [
      {
        url: "/og-image.jpg", // The user can add an og-image.jpg to public folder later
        width: 1200,
        height: 630,
        alt: "Dhaval Dharaiya Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dhaval Dharaiya | Full Stack Developer",
    description: "I'm a passionate developer specializing in both mobile and web development.",
    images: ["/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body className={`${inter.className} bg-white dark:bg-[#09090b] text-gray-900 dark:text-gray-100 antialiased min-h-screen flex flex-col`}>
        <SmoothScroll>
          <Providers>
            <Preloader />
            <CustomCursor />
            <ParallaxBackground />
            <Analytics />
            <Navbar />
            <PageTransition>
              <main className="flex-grow pt-20">{children}</main>
            </PageTransition>
            <Footer />
          </Providers>
        </SmoothScroll>
      </body>
    </html>
  );
}
