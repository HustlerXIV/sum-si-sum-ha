"use client";

import { motion } from "framer-motion";

export default function SectionTitle({
  title,
  subtitle,
}: Readonly<{
  title: string;
  subtitle?: string;
}>) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="mb-8"
    >
      <h1 className="text-4xl font-bold tracking-tight md:text-5xl">{title}</h1>
      {subtitle && (
        <p className="mt-3 max-w-2xl text-base text-white/70 md:text-lg">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
