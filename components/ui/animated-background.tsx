"use client";

import { motion } from "framer-motion";

export default function AnimatedBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        className="floating-orb left-[8%] top-[10%] h-44 w-44 bg-violet-500/40"
        animate={{ y: [0, -20, 0], x: [0, 10, 0] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className="floating-orb right-[8%] top-[20%] h-52 w-52 bg-pink-500/30"
        animate={{ y: [0, 15, 0], x: [0, -10, 0] }}
        transition={{ duration: 10, repeat: Infinity }}
      />
      <motion.div
        className="floating-orb bottom-[10%] left-[40%] h-56 w-56 bg-cyan-400/25"
        animate={{ y: [0, -10, 0], x: [0, 8, 0] }}
        transition={{ duration: 9, repeat: Infinity }}
      />
      <div className="grid-bg absolute inset-0 opacity-25" />
    </div>
  );
}
