/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { CircleDashed, Dices, PartyPopper } from "lucide-react";
import GlassCard from "../ui/glass-card";

type Props = {
  locale: string;
  t: any;
};

export default function FeatureGrid({ locale, t }: Props) {
  const items = [
    {
      icon: CircleDashed,
      title: t.home.featureWheelTitle,
      desc: t.home.featureWheelDesc,
      href: `/${locale}/wheel`,
    },
    {
      icon: Dices,
      title: t.home.featureNumberTitle,
      desc: t.home.featureNumberDesc,
      href: `/${locale}/number`,
    },
    {
      icon: PartyPopper,
      title: t.home.featureDrinkTitle,
      desc: t.home.featureDrinkDesc,
      href: `/${locale}/drink-wheel`,
    },
  ];

  return (
    <section className="pb-20">
      <div className="container-Sum-Si-Sum-Ha">
        <div className="mb-8">
          <h2 className="text-3xl font-bold">{t.home.featuresTitle}</h2>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {items.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.href}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                viewport={{ once: true }}
              >
                <Link href={item.href}>
                  <GlassCard className="h-full transition duration-200 hover:-translate-y-1 hover:bg-white/10">
                    <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-cyan-400">
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold">{item.title}</h3>
                    <p className="mt-3 text-white/68">{item.desc}</p>
                  </GlassCard>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
