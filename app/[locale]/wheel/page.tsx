import type { Metadata } from "next";
import SectionTitle from "@/components/ui/section-title";
import WheelPickerDemo from "@/components/wheel/wheel-picker-demo";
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
    path: `/${locale}/wheel`,
    title: isTh
      ? "สุ่มวงล้อ สุ่มชื่อคน หมุนวงล้อออนไลน์ฟรี | Sum-Si-Sum-Ha"
      : "Wheel Picker Online Free | Random Name Picker | Sum-Si-Sum-Ha",
    description: isTh
      ? "ใช้วงล้อสุ่มชื่อคน รายชื่อ หรือสิ่งของแบบออนไลน์ฟรี หมุนวงล้อสวย ๆ พร้อมแอนิเมชันลื่น เหมาะกับจับฉลากและเลือกผู้โชคดี"
      : "Spin a beautiful online wheel picker for names, items, raffles, and lucky draws. Fast, smooth, and easy to use.",
    keywords: [...seoKeywords[isTh ? "th" : "en"].wheel],
    image: "/og/wheel-og.jpg",
  });
}

export default async function WheelPage({
  params,
}: Readonly<{
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  const t = getDictionary(locale);

  return (
    <main className="container-Sum-Si-Sum-Ha py-8 sm:py-10 md:py-14">
      <SectionTitle title={t.wheel.title} subtitle={t.wheel.subtitle} />
      <WheelPickerDemo t={t.wheel} />
    </main>
  );
}
