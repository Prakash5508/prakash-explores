"use client";

import { motion } from "framer-motion";
import type { SiteContent } from "@/lib/site-content";

const defaultPilgrimageProgress = [
  { name: "Jyotirlingas", completed: 5, total: 12 },
  { name: "Char Dham", completed: 2, total: 4 },
  { name: "Shakti Peethas", completed: 7, total: 51 },
];

export default function Pilgrimage({
  pilgrimageProgress = defaultPilgrimageProgress,
  intro = "A personal journey, shared one sacred place at a time.",
}: {
  pilgrimageProgress?: SiteContent["pilgrimage"];
  intro?: string;
}) {
  return (
    <section
      id="pilgrimage"
      className="travel-atmosphere relative overflow-hidden bg-[#191d1b] px-6 py-24 md:px-12 md:py-28 lg:px-20"
    >
      <div className="mx-auto max-w-[1440px]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-12 max-w-3xl"
        >
          <span className="mb-5 block text-[10px] tracking-[0.4em] text-[#c5a477] md:text-xs">
            A JOURNEY OF FAITH
          </span>
          <h2 className="font-heading text-4xl leading-tight text-[#f5f2e9] md:text-6xl">
            THE PILGRIMAGE
            <span className="ml-3 font-display italic text-[#c5a477]">
              continues.
            </span>
          </h2>
          <p className="mt-5 text-sm leading-7 text-white/55">
            {intro}
          </p>
        </motion.div>

        <div className="grid gap-5 md:grid-cols-3">
          {pilgrimageProgress.map((item, index) => {
            const progress = (item.completed / item.total) * 100;

            return (
              <motion.article
                key={item.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: index * 0.1 }}
                className="rounded-2xl border border-white/10 bg-white/[0.025] p-6 transition-colors duration-500 hover:border-[#c5a477]/35 hover:bg-white/[0.045] md:p-8"
              >
                <div className="flex items-end justify-between gap-4">
                  <h3 className="font-heading text-xl text-[#f5f2e9] md:text-2xl">
                    {item.name}
                  </h3>
                  <p className="shrink-0 font-display text-3xl italic text-[#c5a477]">
                    {item.completed}
                    <span className="text-lg text-white/40">/{item.total}</span>
                  </p>
                </div>
                <div
                  className="mt-6 h-[2px] overflow-hidden bg-white/10"
                  role="meter"
                  aria-label={`${item.name} pilgrimage progress`}
                  aria-valuemin={0}
                  aria-valuemax={item.total}
                  aria-valuenow={item.completed}
                >
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${progress}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.2 + index * 0.1 }}
                    className="h-full bg-gradient-to-r from-[#82947a] to-[#d1ad7c]"
                  />
                </div>
              </motion.article>
            );
          })}
        </div>

        <p className="mt-6 text-[10px] tracking-[0.16em] text-white/35">
          PROGRESS AS SHARED ON INSTAGRAM
        </p>
      </div>
    </section>
  );
}
