/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import GlassCard from "../ui/glass-card";
import GradientButton from "../ui/gradient-button";

type Props = {
  locale: string;
  t: any;
};

type Seat = {
  id: number;
  name: string;
  angle: number;
};

const DEFAULT_SEATS_TH = [
  "ตังค์",
  "ปอนด์",
  "มิน",
  "เบล",
  "บาส",
  "ฟ้า",
  "เจ",
  "ออม",
];

const DEFAULT_SEATS_EN = [
  "Tang",
  "Pond",
  "Min",
  "Belle",
  "Bas",
  "Fah",
  "Jay",
  "Aom",
];

const EMPTY_SEATS_COUNT = 8;

export default function TableSpinnerDemo({ locale }: Props) {
  const getDefaultNames = () =>
    locale === "th" ? DEFAULT_SEATS_TH : DEFAULT_SEATS_EN;

  const getEmptyNames = () =>
    Array.from({ length: EMPTY_SEATS_COUNT }, () => "");

  const [names, setNames] = useState<string[]>(getEmptyNames);
  const [rotation, setRotation] = useState(0);
  const [result, setResult] = useState("?");
  const [isSpinning, setIsSpinning] = useState(false);
  const [isEditorFirst, setIsEditorFirst] = useState(false);

  const seats = useMemo<Seat[]>(() => {
    const total = names.length || 1;

    return names.map((name, index) => ({
      id: index,
      name: name.trim(),
      angle: (360 / total) * index,
    }));
  }, [names]);

  const handleNameChange = (index: number, value: string) => {
    setNames((prev) => prev.map((item, i) => (i === index ? value : item)));
  };

  const getSeatDisplayName = (seat: Seat, index: number) => {
    if (seat.name) return seat.name;
    return locale === "th" ? `ผู้เล่น ${index + 1}` : `Player ${index + 1}`;
  };

  const getSelectedSeat = (finalRotation: number) => {
    if (!seats.length) return "?";

    const normalized = ((finalRotation % 360) + 360) % 360;
    const pointerAngle = (360 - normalized) % 360;
    const sectorSize = 360 / seats.length;
    const adjustedAngle = (pointerAngle + sectorSize / 2) % 360;
    const index = Math.floor(adjustedAngle / sectorSize) % seats.length;

    const selectedSeat = seats[index];
    if (!selectedSeat) return "?";

    return getSeatDisplayName(selectedSeat, index);
  };

  const handleSpin = () => {
    if (!seats.length || isSpinning) return;

    setIsSpinning(true);

    const extraTurns = 6 * 360;
    const randomOffset = Math.random() * 360;
    const finalRotation = rotation + extraTurns + randomOffset;

    setRotation(finalRotation);

    window.setTimeout(() => {
      const selected = getSelectedSeat(finalRotation);
      setResult(selected);
      setIsSpinning(false);
    }, 3800);
  };

  const addSeat = () => {
    setNames((prev) => [...prev, ""]);
  };

  const removeSeat = (index: number) => {
    setNames((prev) => prev.filter((_, i) => i !== index));
  };

  const clearAllNames = () => {
    setNames((prev) => prev.map(() => ""));
    setResult("?");
  };

  const resetEmptySeats = () => {
    setNames(getEmptyNames());
    setResult("?");
  };

  const editorPanel = (
    <GlassCard className="h-fit">
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold">
            {locale === "th" ? "ตำแหน่งรอบโต๊ะ" : "Seat Positions"}
          </h3>
          <p className="mt-1 text-sm text-white/60">
            {locale === "th"
              ? "วางโทรศัพท์ไว้กลางโต๊ะ แล้วใส่ชื่อคนตามตำแหน่งรอบวง"
              : "Place the phone in the middle, then assign names around the table."}
          </p>
        </div>
      </div>

      <div className="space-y-3">
        {names.map((name, index) => (
          <div key={`seat-${index}`} className="flex gap-2">
            <input
              value={name}
              onChange={(e) => handleNameChange(index, e.target.value)}
              className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none"
              placeholder={
                locale === "th" ? `ผู้เล่น ${index + 1}` : `Player ${index + 1}`
              }
            />
            {names.length > 2 && (
              <button
                type="button"
                onClick={() => removeSeat(index)}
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
          onClick={addSeat}
          className="rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white/80 transition hover:bg-white/10"
        >
          {locale === "th" ? "เพิ่มที่นั่ง" : "Add Seat"}
        </button>

        <button
          type="button"
          onClick={clearAllNames}
          className="rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white/80 transition hover:bg-white/10"
        >
          {locale === "th" ? "ล้างชื่อทั้งหมด" : "Clear All"}
        </button>

        <button
          type="button"
          onClick={resetEmptySeats}
          className="rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white/80 transition hover:bg-white/10"
        >
          {locale === "th" ? "รีเซ็ตเป็นว่าง" : "Reset Empty"}
        </button>
      </div>
    </GlassCard>
  );

  const spinnerPanel = (
    <GlassCard className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.16),transparent_42%)]" />

      <div className="relative flex min-h-[560px] flex-col items-center justify-center py-4 sm:min-h-[620px]">
        <div className="relative aspect-square w-full max-w-[560px]">
          <div className="absolute inset-[8%] rounded-full border border-white/10 bg-white/5 shadow-[0_0_60px_rgba(34,211,238,0.10)]" />

          {seats.map((seat, index) => {
            const radius = 40;
            const angleRad = (seat.angle * Math.PI) / 180;

            const left = 50 + radius * Math.sin(angleRad);
            const top = 50 - radius * Math.cos(angleRad);

            return (
              <div
                key={seat.id}
                className="absolute -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${left}%`, top: `${top}%` }}
              >
                <div className="max-w-[88px] rounded-full border border-white/10 bg-black/35 px-3 py-1.5 text-center text-[10px] font-semibold text-white backdrop-blur sm:max-w-[120px] sm:px-4 sm:py-2 sm:text-xs md:max-w-[140px]">
                  {getSeatDisplayName(seat, index)}
                </div>
              </div>
            );
          })}

          <div className="absolute left-1/2 top-1/2 z-20 h-[28%] w-[28%] min-h-[120px] min-w-[120px] max-h-[180px] max-w-[180px] -translate-x-1/2 -translate-y-1/2 rounded-[24px] border border-white/15 bg-black/45 shadow-[0_0_50px_rgba(168,85,247,0.25)] backdrop-blur-xl sm:rounded-[30px] md:rounded-[36px]">
            <div className="absolute left-1/2 top-2 h-1.5 w-12 -translate-x-1/2 rounded-full bg-white/15 sm:top-3 sm:w-14" />
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="text-[10px] uppercase tracking-[0.25em] text-white/45 sm:text-xs sm:tracking-[0.3em]">
                Sum-Si-Sum-Ha
              </div>
              <div className="mt-2 px-2 text-[10px] text-white/65 sm:text-sm">
                {locale === "th" ? "วางกลางโต๊ะ" : "Place on table"}
              </div>
            </div>
          </div>

          <motion.div
            animate={{ rotate: rotation }}
            transition={{ duration: 3.8, ease: [0.16, 1, 0.3, 1] }}
            className="absolute left-1/2 top-1/2 z-30 h-[58%] w-[58%] -translate-x-1/2 -translate-y-1/2"
            style={{ transformOrigin: "50% 50%" }}
          >
            <div className="absolute left-1/2 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_20px_rgba(255,255,255,0.9)] sm:h-5 sm:w-5 md:h-6 md:w-6" />

            <div
              className="absolute left-1/2 top-[4%] h-[48%] w-[8%] min-w-[12px] max-w-[22px] -translate-x-1/2 rounded-full bg-gradient-to-b from-cyan-300 via-cyan-400 to-blue-600 shadow-[0_0_30px_rgba(34,211,238,0.45)]"
              style={{
                clipPath: "polygon(35% 0%, 65% 0%, 100% 82%, 50% 100%, 0% 82%)",
              }}
            />

            <div
              className="absolute bottom-[4%] left-1/2 h-[32%] w-[6%] min-w-[10px] max-w-[16px] -translate-x-1/2 rounded-full bg-gradient-to-b from-pink-400 to-fuchsia-600 opacity-85"
              style={{
                clipPath: "polygon(20% 0%, 80% 0%, 100% 100%, 0% 100%)",
              }}
            />
          </motion.div>

          <div className="pointer-events-none absolute left-1/2 top-[3%] z-40 -translate-x-1/2">
            <div className="h-0 w-0 border-l-[10px] border-r-[10px] border-b-[18px] border-l-transparent border-r-transparent border-b-white drop-shadow-[0_0_12px_rgba(255,255,255,0.55)] sm:border-l-[14px] sm:border-r-[14px] sm:border-b-[24px] md:border-l-[18px] md:border-r-[18px] md:border-b-[30px]" />
          </div>
        </div>

        <div className="relative z-50 mt-6 w-full max-w-[320px]">
          <GradientButton
            type="button"
            onClick={handleSpin}
            className="w-full"
            disabled={isSpinning}
          >
            {isSpinning
              ? locale === "th"
                ? "กำลังหมุน..."
                : "Spinning..."
              : locale === "th"
                ? "หมุน"
                : "Spin"}
          </GradientButton>
        </div>

        <div className="mt-8 max-w-md px-2 text-center text-xs text-white/60 sm:text-sm">
          {locale === "th"
            ? "ให้คนแต่ละคนนั่งตามตำแหน่งชื่อรอบวง แล้วกดหมุน โทรศัพท์จะทำหน้าที่เหมือนเข็มชี้กลางโต๊ะ"
            : "Seat each player around the phone based on the labels, then spin. The phone acts like a table-center pointer."}
        </div>
      </div>
    </GlassCard>
  );

  return (
    <div className="grid gap-6 xl:grid-cols-[1fr_360px]">
      {isEditorFirst ? (
        <>
          {editorPanel}
          {spinnerPanel}
        </>
      ) : (
        <>
          {spinnerPanel}
          {editorPanel}
        </>
      )}
    </div>
  );
}
