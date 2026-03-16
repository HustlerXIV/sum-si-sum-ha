import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import { getDictionary } from "@/lib/i18n/dict";
import { buildMetadata } from "@/lib/seo";
import { seoKeywords } from "@/lib/seo-keywords";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  if (locale !== "th" && locale !== "en") {
    return {};
  }

  return buildMetadata({
    locale,
    path: `/${locale}`,
    title:
      locale === "th"
        ? "Sum-Si-Sum-Ha | แอปสุ่มวงล้อ สุ่มชื่อ สุ่มตัวเลข จับฉลากออนไลน์"
        : "Sum-Si-Sum-Ha | Wheel Picker, Random Name Picker, Number Draw App",
    description:
      locale === "th"
        ? "Sum-Si-Sum-Ha คือเว็บแอปสำหรับสุ่มวงล้อ สุ่มชื่อ สุ่มตัวเลข จับฉลากของขวัญ และเกมปาร์ตี้ ใช้งานง่าย รองรับทั้งไทยและอังกฤษ"
        : "Sum-Si-Sum-Ha is a beautiful random picker app for wheel spins, name picking, number draws, raffles, gift exchange, and party games in Thai and English.",
    keywords: [...seoKeywords[locale].home],
    image: "/og/home-og.jpg",
  });
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;

  if (!["th", "en"].includes(locale)) {
    notFound();
  }

  const t = getDictionary(locale);

  return (
    <div className="min-h-screen">
      <Navbar locale={locale} t={t} />
      {children}
      <Footer locale={locale} />
    </div>
  );
}
