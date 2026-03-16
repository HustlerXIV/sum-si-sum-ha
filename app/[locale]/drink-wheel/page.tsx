import type { Metadata } from "next";
import SectionTitle from "@/components/ui/section-title";
import TableSpinnerDemo from "@/components/drink-wheel/table-spinner-demo";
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
    path: `/${locale}/drink-wheel`,
    title: isTh
      ? "หมุนขวด เกมปาร์ตี้สุ่มชี้คนออนไลน์ | Sum-Si-Sum-Ha"
      : "Spin the Bottle Party Spinner Online | Sum-Si-Sum-Ha",
    description: isTh
      ? "วางโทรศัพท์ไว้กลางโต๊ะแล้วหมุนเพื่อสุ่มชี้คน เหมาะสำหรับเกมปาร์ตี้ เลือกคนเริ่มก่อน หรือสุ่มคนทำชาเลนจ์"
      : "Place your phone on the table and spin to randomly point at someone. Great for party games, choosing who starts, and fun group prompts.",
    keywords: [...seoKeywords[isTh ? "th" : "en"].tableSpinner],
    image: "/og/table-spinner-og.jpg",
  });
}

export default async function DrinkWheelPage({
  params,
}: Readonly<{
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  const t = getDictionary(locale);

  return (
    <main className="container-Sum-Si-Sum-Ha py-8 sm:py-10 md:py-14">
      <SectionTitle
        title={locale === "th" ? "หมุนชี้คนรอบโต๊ะ" : "Table Direction Spinner"}
        subtitle={
          locale === "th"
            ? "วางโทรศัพท์ไว้กลางโต๊ะ แล้วหมุนเพื่อสุ่มชี้คน"
            : "Place the phone on the table and spin to randomly point at someone"
        }
      />
      <TableSpinnerDemo locale={locale} t={t.drink} />
    </main>
  );
}
