/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import GlassCard from "../ui/glass-card";
import GradientButton from "../ui/gradient-button";

type Props = {
  t: any;
  locale?: "th" | "en";
};

export default function NumberDrawDemo({ t, locale = "en" }: Readonly<Props>) {
  const [min, setMin] = useState(1);
  const [max, setMax] = useState(100);
  const [result, setResult] = useState<number | string>("?");
  const [history, setHistory] = useState<number[]>([]);
  const [allowDuplicate, setAllowDuplicate] = useState(true);
  const [usedNumbers, setUsedNumbers] = useState<number[]>([]);

  const totalAvailable = useMemo(() => {
    if (min > max) return 0;
    return max - min + 1;
  }, [min, max]);

  const remainingCount = useMemo(() => {
    if (allowDuplicate) return totalAvailable;
    return Math.max(totalAvailable - usedNumbers.length, 0);
  }, [allowDuplicate, totalAvailable, usedNumbers.length]);

  const formatNumber = (value: number | string) => {
    if (typeof value !== "number") return value;
    return new Intl.NumberFormat(locale === "th" ? "th-TH" : "en-US").format(
      value,
    );
  };

  const handleDraw = () => {
    if (min > max) return;

    if (allowDuplicate) {
      const value = Math.floor(Math.random() * (max - min + 1)) + min;
      setResult(value);
      setHistory((prev) => [value, ...prev].slice(0, 12));
      return;
    }

    const availableNumbers: number[] = [];
    for (let i = min; i <= max; i += 1) {
      if (!usedNumbers.includes(i)) {
        availableNumbers.push(i);
      }
    }

    if (availableNumbers.length === 0) {
      setResult(
        t.noMoreUnique ??
          (locale === "th"
            ? "ไม่มีตัวเลขที่ไม่ซ้ำเหลือแล้ว"
            : "No more unique numbers"),
      );
      return;
    }

    const randomIndex = Math.floor(Math.random() * availableNumbers.length);
    const value = availableNumbers[randomIndex];

    setResult(value);
    setHistory((prev) => [value, ...prev].slice(0, 12));
    setUsedNumbers((prev) => [...prev, value]);
  };

  const handleReset = () => {
    setResult("?");
    setHistory([]);
    setUsedNumbers([]);
  };

  const handleMinChange = (value: string) => {
    const next = Number(value);
    setMin(next);
    setResult("?");
    setHistory([]);
    setUsedNumbers([]);
  };

  const handleMaxChange = (value: string) => {
    const next = Number(value);
    setMax(next);
    setResult("?");
    setHistory([]);
    setUsedNumbers([]);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
      <GlassCard className="flex min-h-[440px] flex-col items-center justify-center">
        <div className="text-sm text-white/55">{t.result}</div>

        <motion.div
          key={String(result)}
          initial={{ opacity: 0, scale: 0.7, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="result-glow mt-4 rounded-[36px] border border-white/10 px-10 py-8 text-center"
        >
          <div className="text-7xl font-bold md:text-8xl">
            {formatNumber(result)}
          </div>
        </motion.div>

        <div className="mt-8 flex w-full max-w-md gap-3">
          <GradientButton
            type="button"
            onClick={handleDraw}
            className="flex-1"
            disabled={min > max || (!allowDuplicate && remainingCount === 0)}
          >
            {t.draw}
          </GradientButton>

          <button
            type="button"
            onClick={handleReset}
            className="rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white/80 transition hover:bg-white/10"
          >
            {t.reset}
          </button>
        </div>

        <div className="mt-12 w-full max-w-xl">
          <div className="mb-3 text-sm text-white/55">{t.history}</div>
          <div className="flex flex-wrap gap-3">
            {history.map((item, index) => (
              <div
                key={`${item}-${index}`}
                className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm"
              >
                {formatNumber(item)}
              </div>
            ))}
          </div>
        </div>
      </GlassCard>

      <GlassCard>
        <div className="space-y-4">
          <div>
            <label className="mb-2 block text-sm text-white/75">{t.min}</label>
            <input
              type="number"
              value={min}
              onChange={(e) => handleMinChange(e.target.value)}
              className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-white/75">{t.max}</label>
            <input
              type="number"
              value={max}
              onChange={(e) => handleMaxChange(e.target.value)}
              className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none"
            />
          </div>

          <div>
            <div className="mb-2 block text-sm text-white/75">
              {t.mode ?? (locale === "th" ? "โหมด" : "Mode")}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  setAllowDuplicate(true);
                  setResult("?");
                  setHistory([]);
                  setUsedNumbers([]);
                }}
                className={`rounded-2xl border px-4 py-3 text-sm font-semibold transition ${
                  allowDuplicate
                    ? "border-white/20 bg-white/12 text-white"
                    : "border-white/10 bg-white/5 text-white/75 hover:bg-white/10"
                }`}
              >
                {t.duplicate ?? (locale === "th" ? "ซ้ำได้" : "Duplicate")}
              </button>

              <button
                type="button"
                onClick={() => {
                  setAllowDuplicate(false);
                  setResult("?");
                  setHistory([]);
                  setUsedNumbers([]);
                }}
                className={`rounded-2xl border px-4 py-3 text-sm font-semibold transition ${
                  !allowDuplicate
                    ? "border-white/20 bg-white/12 text-white"
                    : "border-white/10 bg-white/5 text-white/75 hover:bg-white/10"
                }`}
              >
                {t.unique ?? (locale === "th" ? "ไม่ซ้ำ" : "Unique")}
              </button>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/75">
            {allowDuplicate
              ? (t.duplicateHint ??
                (locale === "th"
                  ? "ตัวเลขสามารถออกซ้ำได้"
                  : "Numbers can repeat."))
              : `${t.remaining ?? (locale === "th" ? "คงเหลือ" : "Remaining")}: ${formatNumber(remainingCount)}`}
          </div>

          {min > max && (
            <div className="rounded-2xl border border-rose-400/20 bg-rose-400/10 px-4 py-3 text-sm text-rose-200">
              {t.invalidRange ??
                (locale === "th"
                  ? "ค่าต่ำสุดต้องน้อยกว่าหรือเท่ากับค่าสูงสุด"
                  : "Min must be less than or equal to Max.")}
            </div>
          )}
        </div>
      </GlassCard>
    </div>
  );
}
