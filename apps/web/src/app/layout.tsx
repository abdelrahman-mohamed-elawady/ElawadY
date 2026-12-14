import type { Metadata } from "next";
import "./globals.css";
import { AnnouncementBar } from "@/features/layout/components/AnnouncementBar/AnnouncementBar";
import Header from "@/features/layout/components/Header/Header";
import { Footer } from "@/features/layout/components/Footer/Footer";
import { Inter } from "next/font/google";
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});
export const metadata: Metadata = {
  title: {
    default: "MEILM ",
    template: "%s | MEILM",
  },
  description: "Explore selected creative works and projects by MEILM.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
     <body className={inter.variable}>
        <AnnouncementBar />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
