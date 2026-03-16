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

const DEFAULT_PLAYERS_TH = ["ตังค์", "ปอนด์", "มิน", "เบล", "บาส", "ฟ้า"];
const DEFAULT_PLAYERS_EN = ["Tang", "Pond", "Min", "Belle", "Bas", "Fah"];

export default function DrinkBottleDemo({ locale, t }: Props) {
  const [input, setInput] = useState(
    locale === "th"
      ? DEFAULT_PLAYERS_TH.join("\n")
      : DEFAULT_PLAYERS_EN.join("\n"),
  );
  const [rotation, setRotation] = useState(0);
  const [result, setResult] = useState("?");
  const [isSpinning, setIsSpinning] = useState(false);

  const players = useMemo(() => {
    return input
      .split(/\n|,/)
      .map((item) => item.trim())
      .filter(Boolean);
  }, [input]);

  const segmentAngle = players.length > 0 ? 360 / players.length : 360;

  const getPlayerFromRotation = (finalRotation: number) => {
    if (!players.length) return "?";

    const normalized = ((finalRotation % 360) + 360) % 360;

    const pointerAngle = (360 - normalized) % 360;

    const index = Math.floor(pointerAngle / segmentAngle) % players.length;
    return players[index];
  };

  const handleSpin = () => {
    if (!players.length || isSpinning) return;

    setIsSpinning(true);

    const extraTurns = 5 * 360;
    const randomOffset = Math.random() * 360;
    const finalRotation = rotation + extraTurns + randomOffset;

    setRotation(finalRotation);

    window.setTimeout(() => {
      const selected = getPlayerFromRotation(finalRotation);
      setResult(selected);
      setIsSpinning(false);
    }, 3600);
  };

  const handleReset = () => {
    setRotation(0);
    setResult("?");
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[380px_1fr]">
      <GlassCard>
        <div className="space-y-4">
          <div>
            <label className="mb-2 block text-sm font-medium text-white/80">
              {locale === "th" ? "รายชื่อผู้เล่น" : "Players"}
            </label>

            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="min-h-[240px] w-full rounded-3xl border border-white/10 bg-white/5 p-4 text-white outline-none placeholder:text-white/35"
              placeholder={
                locale === "th" ? "ตังค์\nปอนด์\nมิน" : "Tang\nPond\nMin"
              }
            />
          </div>

          <div className="flex gap-3">
            <GradientButton onClick={handleSpin} className="flex-1">
              {locale === "th" ? "หมุนขวด" : "Spin Bottle"}
            </GradientButton>

            <button
              onClick={handleReset}
              className="glass rounded-full px-5 py-3 text-sm font-semibold text-white/80"
            >
              {locale === "th" ? "รีเซ็ต" : "Reset"}
            </button>
          </div>

          <div className="text-sm text-white/60">
            {locale === "th"
              ? "ใส่รายชื่อผู้เล่น 1 คนต่อ 1 บรรทัด"
              : "Enter one player per line"}
          </div>
        </div>
      </GlassCard>

      <GlassCard className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.12),transparent_40%)]" />

        <div className="flex min-h-[560px] flex-col items-center justify-center">
          <div className="relative flex h-[380px] w-[380px] items-center justify-center">
            <div className="absolute inset-0 rounded-full border border-white/10 bg-white/5" />

            {players.map((player, index) => {
              const start = segmentAngle * index;
              const mid = start + segmentAngle / 2;
              const radius = 145;

              const x = 190 + radius * Math.sin((mid * Math.PI) / 180);
              const y = 190 - radius * Math.cos((mid * Math.PI) / 180);

              return (
                <div key={`${player}-${index}`}>
                  <div
                    className={`absolute left-1/2 top-1/2 h-[48%] w-[48%] origin-top-left ${
                      index % 2 === 0
                        ? "bg-gradient-to-br from-fuchsia-500/80 to-pink-500/80"
                        : "bg-gradient-to-br from-cyan-400/80 to-violet-500/80"
                    }`}
                    style={{
                      transform: `rotate(${start}deg)`,
                      clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                    }}
                  />

                  <div
                    className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full bg-black/35 px-3 py-1 text-xs font-semibold text-white backdrop-blur"
                    style={{
                      left: `${x}px`,
                      top: `${y}px`,
                    }}
                  >
                    {player}
                  </div>
                </div>
              );
            })}

            <div className="absolute left-1/2 top-2 z-30 -translate-x-1/2">
              <div className="h-0 w-0 border-l-[16px] border-r-[16px] border-b-[30px] border-l-transparent border-r-transparent border-b-white drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]" />
            </div>

            <motion.div
              animate={{ rotate: rotation }}
              transition={{ duration: 3.6, ease: [0.16, 1, 0.3, 1] }}
              className="absolute z-20 flex h-[240px] w-[240px] items-center justify-center"
              style={{ transformOrigin: "50% 50%" }}
            >
              <div className="absolute h-5 w-5 rounded-full bg-white shadow-[0_0_20px_rgba(255,255,255,0.8)]" />

              <div
                className="absolute left-1/2 top-1/2 h-[120px] w-[18px] -translate-x-1/2 -translate-y-full rounded-full bg-gradient-to-b from-emerald-300 via-emerald-500 to-emerald-700 shadow-[0_0_30px_rgba(16,185,129,0.45)]"
                style={{
                  clipPath:
                    "polygon(35% 0%, 65% 0%, 100% 85%, 50% 100%, 0% 85%)",
                }}
              />
            </motion.div>
          </div>

          <div className="mt-10 w-full max-w-md text-center">
            <div className="mb-2 text-sm text-white/55">
              {locale === "th" ? "คนที่โดนเลือก" : "Selected Player"}
            </div>

            <div className="result-glow rounded-[28px] border border-white/10 bg-white/8 px-6 py-6 text-3xl font-bold">
              {result}
            </div>

            <div className="mt-4 text-sm text-white/60">
              {locale === "th"
                ? "ใช้กับเกมปาร์ตี้แบบปลอดภัย เช่น ตอบคำถาม ทำชาเลนจ์ หรือสุ่มคนเริ่มก่อน"
                : "Use it for safe party prompts like truth, dares, or choosing who starts first."}
            </div>
          </div>
        </div>
      </GlassCard>
    </div>
  );
}
