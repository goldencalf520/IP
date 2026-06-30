import type { Metadata } from "next";
import { Noto_Sans_SC } from "next/font/google";
import "./globals.css";
import { env } from "@/lib/env";

const notoSans = Noto_Sans_SC({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
});

export const metadata: Metadata = {
  metadataBase: new URL(env.SITE_URL),
  title: {
    default: "GoldenCalf · 金牛工具库 — 分享真正好用的工具",
    template: "%s · GoldenCalf 金牛工具库",
  },
  description:
    "金牛 goldencalf 的私人 IP 工具库，精选 AI、效率、设计、开发等好用工具与资源，附测评、教程与薅羊毛福利。",
  keywords: ["工具库", "AI工具", "效率工具", "资源分享", "goldencalf", "金牛"],
  openGraph: {
    title: "GoldenCalf · 金牛工具库",
    description: "分享真正好用的工具与资源",
    type: "website",
    images: [{ url: "/og.jpg", width: 658, height: 658, alt: "GoldenCalf 金牛" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "GoldenCalf · 金牛工具库",
    description: "分享真正好用的工具与资源",
    images: ["/og.jpg"],
  },
  icons: {
    icon: [
      { url: "/goldencalf.jpg", type: "image/jpeg" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: "/goldencalf.jpg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN" className={`${notoSans.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
