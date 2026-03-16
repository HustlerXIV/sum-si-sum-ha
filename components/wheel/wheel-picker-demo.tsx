/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import GradientButton from "../ui/gradient-button";
import GlassCard from "../ui/glass-card";

type Props = {
  locale?: string;
  t: any;
};

type WheelItem = {
  id: number;
  name: string;
  angle: number;
};

const DEFAULT_ITEMS_TH = [
  "ตังค์",
  "ปอนด์",
  "กิฟต์ A",
  "กิฟต์ B",
  "ของเล่น",
  "โบนัส",
];

const DEFAULT_ITEMS_EN = ["Tang", "Pond", "Gift A", "Gift B", "Toy", "Bonus"];

const EMPTY_ITEMS_COUNT = 6;

const colors = [
  "from-violet-500 to-fuchsia-500",
  "from-pink-500 to-rose-500",
  "from-cyan-400 to-blue-500",
  "from-emerald-400 to-teal-500",
  "from-amber-400 to-orange-500",
  "from-indigo-500 to-violet-500",
];

export default function WheelPickerDemo({ locale = "en", t }: Props) {
  const getDefaultNames = () =>
    locale === "th" ? DEFAULT_ITEMS_TH : DEFAULT_ITEMS_EN;

  const getEmptyNames = () =>
    Array.from({ length: EMPTY_ITEMS_COUNT }, () => "");

  const [names, setNames] = useState<string[]>(getEmptyNames);
  const [result, setResult] = useState<string>("?");
  const [spinning, setSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);

  const items = useMemo<WheelItem[]>(() => {
    const total = names.length || 1;

    return names.map((name, index) => ({
      id: index,
      name: name.trim(),
      angle: (360 / total) * index,
    }));
  }, [names]);

  const getItemDisplayName = (item: WheelItem, index: number) => {
    if (item.name) return item.name;
    return locale === "th" ? `ตัวเลือก ${index + 1}` : `Item ${index + 1}`;
  };

  const handleNameChange = (index: number, value: string) => {
    setNames((prev) => prev.map((item, i) => (i === index ? value : item)));
  };

  const addItem = () => {
    setNames((prev) => [...prev, ""]);
  };

  const removeItem = (index: number) => {
    setNames((prev) => prev.filter((_, i) => i !== index));
  };

  const clearAllNames = () => {
    setNames((prev) => prev.map(() => ""));
    setResult("?");
  };

  const resetDefault = () => {
    setNames(getDefaultNames());
    setResult("?");
    setRotation(0);
  };

  const resetEmpty = () => {
    setNames(getEmptyNames());
    setResult("?");
    setRotation(0);
  };

  const getSelectedItem = (finalRotation: number) => {
    if (!items.length) return "?";

    const normalized = ((finalRotation % 360) + 360) % 360;
    const sectorSize = 360 / items.length;
    const pointerAngle = (270 - normalized + 360) % 360;

    const index =
      Math.floor((pointerAngle + sectorSize / 2) / sectorSize) % items.length;

    const selectedItem = items[index];
    if (!selectedItem) return "?";

    return getItemDisplayName(selectedItem, index);
  };

  const handleSpin = () => {
    if (!items.length || spinning) return;

    const extraTurns = 5 * 360;
    const randomOffset = Math.random() * 360;
    const finalRotation = rotation + extraTurns + randomOffset;

    setSpinning(true);
    setRotation(finalRotation);

    window.setTimeout(() => {
      setResult(getSelectedItem(finalRotation));
      setSpinning(false);
    }, 3200);
  };

  const handleResetResult = () => {
    setResult("?");
    setRotation(0);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
      <GlassCard className="relative overflow-hidden">
        <div className="pointer-events-none absolute left-1/2 top-5 z-10 h-0 w-0 -translate-x-1/2 border-l-[18px] border-r-[18px] border-t-[28px] border-l-transparent border-r-transparent border-t-white" />

        <div className="flex min-h-[540px] flex-col items-center justify-center px-4 py-8">
          <motion.div
            animate={{ rotate: rotation }}
            transition={{ duration: 3.2, ease: [0.18, 0.9, 0.22, 1] }}
            className="relative flex h-[340px] w-[340px] items-center justify-center rounded-full border border-white/15 bg-white/5"
          >
            <div className="absolute inset-0 rounded-full" />

            {items.length > 0 ? (
              items.map((item, index) => {
                const angle = (360 / items.length) * index;

                return (
                  <div
                    key={`${item.id}-${index}`}
                    className={`absolute left-1/2 top-1/2 h-[44%] w-[42%] origin-left rounded-r-full bg-gradient-to-r ${colors[index % colors.length]} opacity-90`}
                    style={{
                      transform: `translateY(-50%) rotate(${angle}deg)`,
                      clipPath: "polygon(0% 35%, 100% 0%, 100% 100%, 0% 65%)",
                    }}
                  >
                    <div
                      className="absolute left-[46%] top-1/2 max-w-[72px] -translate-y-1/2 text-center text-xs font-semibold leading-tight text-white"
                      style={{ transform: "translateY(-50%) rotate(90deg)" }}
                    >
                      {getItemDisplayName(item, index)}
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="text-white/45">No items</div>
            )}

            <div className="absolute z-20 flex h-24 w-24 items-center justify-center rounded-full border border-white/15 bg-black/40 text-center backdrop-blur">
              <div>
                <div className="text-xs text-white/50">Sum-Si-Sum-Ha</div>
                <div className="text-sm font-semibold">Spin</div>
              </div>
            </div>
          </motion.div>

          <div className="mt-8 flex w-full max-w-md flex-wrap gap-3">
            <GradientButton
              type="button"
              onClick={handleSpin}
              className="flex-1 min-w-[140px]"
              disabled={spinning}
            >
              {spinning
                ? locale === "th"
                  ? "กำลังหมุน..."
                  : "Spinning..."
                : t.spin}
            </GradientButton>

            <button
              type="button"
              onClick={handleResetResult}
              className="rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white/80 transition hover:bg-white/10"
            >
              {t.reset}
            </button>
          </div>

          <div className="mt-8 w-full max-w-md text-center">
            <div className="mb-2 text-sm text-white/60">{t.result}</div>
            <div className="rounded-[28px] border border-white/10 bg-white/5 px-6 py-6 text-3xl font-bold">
              {result}
            </div>
          </div>
        </div>
      </GlassCard>

      <GlassCard>
        <label className="mb-3 block text-sm font-medium text-white/80">
          {t.inputLabel}
        </label>

        <div className="space-y-3">
          {names.map((name, index) => (
            <div key={`wheel-item-${index}`} className="flex gap-2">
              <input
                value={name}
                onChange={(e) => handleNameChange(index, e.target.value)}
                placeholder={
                  locale === "th"
                    ? `ตัวเลือก ${index + 1}`
                    : `Item ${index + 1}`
                }
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-white/35"
              />
              {names.length > 2 && (
                <button
                  type="button"
                  onClick={() => removeItem(index)}
                  className="rounded-2xl border border-white/10 bg-white/5 px-3 text-white/70 transition hover:bg-white/10"
                >
                  ×
                </button>
              )}
            </div>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={addItem}
            className="rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white/80 transition hover:bg-white/10"
          >
            {locale === "th" ? "เพิ่มตัวเลือก" : "Add Item"}
          </button>

          <button
            type="button"
            onClick={clearAllNames}
            className="rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white/80 transition hover:bg-white/10"
          >
            {locale === "th" ? "ล้างทั้งหมด" : "Clear All"}
          </button>

          <button
            type="button"
            onClick={resetDefault}
            className="rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white/80 transition hover:bg-white/10"
          >
            {locale === "th" ? "รีเซ็ตค่าเริ่มต้น" : "Reset Default"}
          </button>

          <button
            type="button"
            onClick={resetEmpty}
            className="rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white/80 transition hover:bg-white/10"
          >
            {locale === "th" ? "รีเซ็ตเป็นว่าง" : "Reset Empty"}
          </button>
        </div>
      </GlassCard>
    </div>
  );
}
