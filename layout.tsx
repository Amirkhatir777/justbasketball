import type { Metadata } from "next";
import { Vazirmatn, Bebas_Neue } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CourtBackground from "@/components/CourtBackground";

const vazirmatn = Vazirmatn({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-vazirmatn",
  display: "swap",
});

const bebasNeue = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-bebas",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://justbasketball.ir"),
  title: {
    default: "جاست بسکتبال | پوشش تخصصی بسکتبال ایران و NBA",
    template: "%s | جاست بسکتبال",
  },
  description:
    "نتایج زنده، جدول رده‌بندی، برنامه بازی‌ها، نقل و انتقالات و اخبار تخصصی لیگ برتر بسکتبال ایران، بسکتبال بانوان و NBA.",
  keywords: [
    "بسکتبال ایران",
    "نتایج بسکتبال",
    "جدول لیگ برتر بسکتبال",
    "نقل و انتقالات بسکتبال",
    "بسکتبال بانوان",
    "اخبار NBA",
  ],
  openGraph: {
    title: "جاست بسکتبال",
    description:
      "نتایج زنده، جدول رده‌بندی، برنامه بازی‌ها و اخبار تخصصی بسکتبال ایران و NBA.",
    locale: "fa_IR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fa" dir="rtl" className={`${vazirmatn.variable} ${bebasNeue.variable}`}>
      <body>
        <CourtBackground />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
