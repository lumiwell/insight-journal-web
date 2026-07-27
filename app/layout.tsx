import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import WelcomeModal from "@/components/layout/WelcomeModal";
import CookieBanner from "@/components/ui/CookieBanner";
import { Suspense } from "react";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://hermeticbox.com'),
  title: "觉察 - 你的认知之镜",
  description: "用 AI 引导式对话记录每一天，看清情绪背后的思维模式，练习更自信的表达。",
  openGraph: {
    title: "觉察 - 你的认知之镜",
    description: "用 AI 引导式对话记录每一天，看清情绪背后的思维模式，练习更自信的表达。每天几分钟，情商在对话中悄悄养成。",
    url: "https://hermeticbox.com",
    siteName: "觉察",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 675,
        alt: "觉察 - AI 心理日记应用",
      },
    ],
    locale: "zh_CN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "觉察 - 你的认知之镜",
    description: "用 AI 引导式对话记录每一天，看清情绪背后的思维模式。",
    images: ["/og-image.png"],
  },
};

import type { Viewport } from 'next'
import { PHProvider } from './providers'
import PostHogPageView from './PostHogPageView'

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  interactiveWidget: 'resizes-content',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-background">
        <PHProvider>
          <PostHogPageView />
          <AuthProvider>
            <Header />
            {children}
            <Footer />
            <Suspense fallback={null}>
              <WelcomeModal />
            </Suspense>
            <CookieBanner />
          </AuthProvider>
        </PHProvider>
      </body>
    </html>
  );
}
