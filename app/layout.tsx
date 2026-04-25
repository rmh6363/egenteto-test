import { AdSenseLoader } from "@/components/AdSenseLoader";
import { CookieConsent } from "@/components/CookieConsent";
import { SiteMain } from "@/components/SiteMain";
import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

export const metadata: Metadata = {
  title: {
    default: "EgenTeto Test",
    template: "%s | EgenTeto Test",
  },
  description:
    "EgenTeto Test — 모바일에서 바로 하는 재미용 에겐 vs 테토 성향 테스트. 결과는 참고용이며 진단이 아닙니다.",
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#faf5ff",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className={`${geistSans.variable} ${geistMono.variable} h-full`}>
      <body className="flex min-h-full flex-col font-sans antialiased">
        <AdSenseLoader />
        <SiteMain>{children}</SiteMain>
        <CookieConsent />
      </body>
    </html>
  );
}
