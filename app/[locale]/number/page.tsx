import type { Metadata } from "next";
import SectionTitle from "@/components/ui/section-title";
import NumberDrawDemo from "@/components/number/number-draw-demo";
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
    path: `/${locale}/number`,
    title: isTh
      ? "สุ่มตัวเลข จับฉลากเลขออนไลน์ฟรี | Sum-Si-Sum-Ha"
      : "Random Number Generator Online Free | Number Draw | Sum-Si-Sum-Ha",
    description: isTh
      ? "สุ่มตัวเลขออนไลน์ฟรี ใช้จับฉลากของขวัญปีใหม่ สุ่มเลขผู้โชคดี และสุ่มเลขแบบไม่ซ้ำ ใช้งานง่ายทั้งบนมือถือและคอม"
      : "Generate random numbers online for raffles, lucky draws, New Year gift exchange, and event selection. Fast and mobile-friendly.",
    keywords: [...seoKeywords[isTh ? "th" : "en"].number],
    image: "/og/number-og.jpg",
  });
}

export default async function NumberPage({
  params,
}: Readonly<{
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  const t = getDictionary(locale);

  return (
    <main className="container-Sum-Si-Sum-Ha py-8 sm:py-10 md:py-14">
      <SectionTitle title={t.number.title} subtitle={t.number.subtitle} />
      <NumberDrawDemo t={t.number} />
    </main>
  );
}
