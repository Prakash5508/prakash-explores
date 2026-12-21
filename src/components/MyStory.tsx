
"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Compass } from "lucide-react";

export default function MyStory() {
  return (
    <section
      id="my-story"
      className="relative flex min-h-[calc(100svh-80px)] items-center overflow-hidden bg-[#191d1b] px-6 py-20 md:px-12 lg:px-20"
    >
      <div className="mx-auto w-full max-w-[1440px]">
        <div className="grid items-center gap-10 lg:grid-cols-[0.88fr_1.12fr] lg:gap-20">

          {/* Travel Image */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="group relative mx-auto w-full max-w-[540px]"
          >
            <div className="relative aspect-[5/4] overflow-hidden bg-[#303a36]">
              <img
                src="/images/my-story.jpeg"
                alt="A moment from my travel journey"
                className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />

              <span className="absolute bottom-5 left-5 text-[10px] tracking-[0.3em] text-white md:text-xs">
                THE JOURNEY CONTINUES
              </span>
            </div>

            {/* Animated Compass */}
            <motion.div
              whileHover={{
                rotate: 360,
                scale: 1.13,
                boxShadow: "0 0 35px rgba(197,164,119,0.3)",
              }}
              transition={{
                rotate: { duration: 0.8, ease: "easeInOut" },
                scale: { duration: 0.35 },
                boxShadow: { duration: 0.35 },
              }}
              className="absolute -bottom-5 -right-5 flex h-[76px] w-[76px] cursor-pointer items-center justify-center rounded-full border border-[#c5a477]/60 bg-[#191d1b] text-[#c5a477] md:-right-7 md:h-[88px] md:w-[88px]"
            >
              <motion.div
                whileHover={{ rotate: -360 }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
              >
                <Compass size={34} strokeWidth={1} />
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Story Content */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="lg:pl-2"
          >
            <span className="mb-5 block text-[10px] tracking-[0.4em] text-[#c5a477] md:text-xs">
              A LITTLE ABOUT ME
            </span>

            <h2 className="font-heading text-[clamp(2.2rem,4vw,3.8rem)] leading-[1.12] text-[#f5f2e9]">
              NOT JUST PLACES.
              <span className="mt-1 block whitespace-nowrap font-display text-[clamp(2.8rem,5vw,5rem)] italic text-[#c5a477]">
                Stories I've lived.
              </span>
            </h2>

            <div className="my-6 h-px w-16 bg-[#c5a477]" />

            <p className="max-w-[590px] text-sm leading-7 text-white/65 md:text-base md:leading-8">
              For me, travelling is more than reaching a destination.
              It's about discovering new perspectives, experiencing
              different cultures, finding peace in the mountains and
              creating memories along the way.
            </p>

            <p className="mt-4 max-w-[590px] text-sm leading-7 text-white/65 md:text-base md:leading-8">
              Through Prakash Explores, I share my journeys, travel
              moments and the stories that make every place special.
            </p>

            <a
              href="/journey"
              className="group mt-7 inline-flex cursor-pointer items-center gap-4 border-b border-[#c5a477]/50 pb-3 text-xs tracking-wider text-[#f5f2e9] transition-colors hover:text-[#c5a477] md:text-sm"
            >
              EXPLORE MY JOURNEY

              <span className="transition-transform duration-300 group-hover:translate-x-2 group-hover:-translate-y-1">
                <ArrowUpRight size={18} />
              </span>
            </a>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
