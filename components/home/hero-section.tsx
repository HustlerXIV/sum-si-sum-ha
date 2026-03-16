/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import AnimatedBackground from "../ui/animated-background";
import GradientButton from "../ui/gradient-button";
import GlassCard from "../ui/glass-card";

type Props = {
  locale: string;
  t: any;
};

export default function HeroSection({ locale, t }: Props) {
  return (
    <section className="relative overflow-hidden py-20 md:py-28">
      <AnimatedBackground />

      <div className="container-Sum-Si-Sum-Ha relative z-10 grid items-center gap-10 md:grid-cols-2">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-4 inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/75"
          >
            {t.home.badge}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="text-5xl font-bold leading-tight md:text-7xl"
          >
            <span className="gradient-text">{t.home.title}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            className="mt-5 max-w-xl text-lg text-white/72"
          >
            {t.home.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75 }}
            className="mt-8 flex flex-wrap gap-4"
          >
            <Link href={`/${locale}/wheel`}>
              <GradientButton>{t.home.ctaPrimary}</GradientButton>
            </Link>

            <Link
              href={`/${locale}/number`}
              className="glass rounded-full px-6 py-3 font-semibold text-white transition hover:bg-white/10"
            >
              {t.home.ctaSecondary}
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <GlassCard className="relative min-h-[420px] overflow-hidden p-8">
            <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-violet-500/30 via-pink-500/25 to-cyan-400/20 blur-3xl" />

            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
              className="relative mx-auto mt-6 flex h-72 w-72 items-center justify-center rounded-full border border-white/15 bg-white/5"
            >
              <div className="absolute inset-4 rounded-full border border-dashed border-white/20" />
              <div className="absolute inset-10 rounded-full border border-white/15" />
              <div className="absolute left-1/2 top-0 h-8 w-1 -translate-x-1/2 rounded-full bg-white/70" />
              <div className="absolute right-0 top-1/2 h-1 w-8 -translate-y-1/2 rounded-full bg-white/40" />
              <div className="absolute bottom-0 left-1/2 h-8 w-1 -translate-x-1/2 rounded-full bg-white/40" />
              <div className="absolute left-0 top-1/2 h-1 w-8 -translate-y-1/2 rounded-full bg-white/40" />
              <div className="text-center">
                <div className="text-sm text-white/55">Sum-Si-Sum-Ha</div>
                <div className="mt-1 text-3xl font-bold">Wheel</div>
              </div>
            </motion.div>

            <div className="mt-8 grid grid-cols-3 gap-3">
              <div className="glass rounded-2xl p-3 text-center text-sm">
                TH/EN
              </div>
              <div className="glass rounded-2xl p-3 text-center text-sm">
                Smooth UI
              </div>
              <div className="glass rounded-2xl p-3 text-center text-sm">
                Motion
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
}
