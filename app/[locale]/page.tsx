import type { Metadata } from "next";
import HeroSection from "@/components/home/hero-section";
import FeatureGrid from "@/components/home/feature-grid";
import { getDictionary } from "@/lib/i18n/dict";
import { buildMetadata } from "@/lib/seo";
import { seoKeywords } from "@/lib/seo-keywords";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  const isTh = locale === "th";

  return buildMetadata({
    locale: isTh ? "th" : "en",
    path: `/${locale}`,
    title: isTh
      ? "สุ่มวงล้อ สุ่มชื่อ สุ่มตัวเลข จับฉลากออนไลน์ | Sum-Si-Sum-Ha"
      : "Wheel Picker, Random Name Picker, Number Draw Online | Sum-Si-Sum-Ha",
    description: isTh
      ? "เว็บสุ่มออนไลน์สำหรับสุ่มวงล้อ สุ่มชื่อ สุ่มตัวเลข จับฉลากของขวัญ และเกมปาร์ตี้ ใช้งานฟรี รองรับภาษาไทยและอังกฤษ"
      : "Use Sum-Si-Sum-Ha for wheel picking, random name draws, number raffles, gift exchange, and fun party games. Free, responsive, and bilingual.",
    keywords: [...seoKeywords[isTh ? "th" : "en"].home],
    image: "/og/home-og.jpg",
  });
}

export default async function HomePage({
  params,
}: Readonly<{
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  const t = getDictionary(locale);

  return (
    <main>
      <HeroSection locale={locale} t={t} />
      <FeatureGrid locale={locale} t={t} />
    </main>
  );
}
