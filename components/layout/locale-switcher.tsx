"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type Props = {
  locale: string;
};

export default function LocaleSwitcher({ locale }: Props) {
  const pathname = usePathname();

  const switchLocale = (targetLocale: "th" | "en") => {
    const parts = pathname.split("/");
    parts[1] = targetLocale;
    return parts.join("/") || `/${targetLocale}`;
  };

  return (
    <div className="glass flex items-center rounded-full p-1">
      <Link
        href={switchLocale("th")}
        className={`rounded-full px-3 py-1.5 text-sm transition ${
          locale === "th" ? "bg-white text-black" : "text-white/80"
        }`}
      >
        TH
      </Link>
      <Link
        href={switchLocale("en")}
        className={`rounded-full px-3 py-1.5 text-sm transition ${
          locale === "en" ? "bg-white text-black" : "text-white/80"
        }`}
      >
        EN
      </Link>
    </div>
  );
}
