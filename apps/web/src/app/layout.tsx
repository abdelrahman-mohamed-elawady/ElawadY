import type { Metadata } from "next";
import "./globals.css";

import Header from "@/features/layout/components/Header/Header";
import { Footer } from "@/features/layout/components/Footer/Footer";
import { Inter } from "next/font/google";
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});
export const metadata: Metadata = {
  metadataBase: new URL("https://meilm.com"),
  title: {
    default: "MEILM",
    template: "%s | MEILM",
  },
  description: "Meaning lives in the details, Every detail tells a story.",

  authors: [{ name: "MEILM" }],
  creator: "MEILM",
  manifest: "/site.webmanifest",
  appleWebApp: {
    title: "MEILM",
  },
  openGraph: {
    type: "website",
    siteName: "MEILM",
    title: "MEILM — Made of Meaning",
    description: "Meaning lives in the details, Every detail tells a story.",
    url: "/",
    locale: "en_US",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "MEILM",
      },
    ],
  },

  robots: {
    index: true,
    follow: true,
  },
};
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.variable}>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
