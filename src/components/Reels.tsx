"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Camera } from "lucide-react";
import type { SiteContent } from "@/lib/site-content";

const defaultReels = [
  {
    id: "DU4tVpqEaWN",
    title: "7 places to visit in Ujjain",
    caption: "Share krdo 🙏😍",
  },
  {
    id: "DXZUggYkaft",
    title: "A temple journey with Mom",
    caption: "Mummy always right 🧿✨",
  },
  {
    id: "DgxSg-xxHRW",
    title: "Qutub Minar after dark",
    caption: "Qutub Minar in night 😍💗",
  },
];

export default function Reels({
  reels = defaultReels,
  instagramProfile = "https://www.instagram.com/prakashkr_18/",
}: {
  reels?: SiteContent["reels"];
  instagramProfile?: string;
}) {
  return (
    <section
      id="reels"
      className="travel-atmosphere relative overflow-hidden bg-[#202522] px-6 py-24 md:px-12 md:py-28 lg:px-20"
    >
      <div className="mx-auto max-w-[1440px]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-12 flex flex-col justify-between gap-6 md:mb-14 md:flex-row md:items-end"
        >
          <div>
            <span className="mb-5 block text-[10px] tracking-[0.4em] text-[#c5a477] md:text-xs">
              SHORT FILMS, REAL MOMENTS
            </span>
            <h2 className="font-heading text-4xl leading-tight text-[#f5f2e9] md:text-6xl">
              JOURNEYS IN
              <span className="ml-3 font-display italic text-[#c5a477]">
                motion.
              </span>
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-7 text-white/60 md:text-base md:leading-8">
            A few short travel and spiritual moments from my Instagram. Open a
            Reel to watch it on Instagram.
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {reels.map((reel, index) => (
            <motion.article
              key={reel.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.12 }}
              className="group overflow-hidden rounded-2xl border border-white/10 bg-[#151a17] transition-colors duration-500 hover:border-[#c5a477]/40"
            >
              <div className="instagram-reel-frame">
                <iframe
                  src={`https://www.instagram.com/reel/${reel.id}/embed/`}
                  title={`Instagram Reel: ${reel.title}`}
                  loading="lazy"
                  allow="encrypted-media; picture-in-picture"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                  className="border-0"
                />
              </div>
              <div className="flex items-start justify-between gap-4 p-5">
                <div>
                  <h3 className="font-heading text-lg text-[#f5f2e9]">
                    {reel.title}
                  </h3>
                  <p className="mt-1 text-sm text-white/50">{reel.caption}</p>
                </div>
                <Camera
                  size={18}
                  className="mt-1 shrink-0 text-[#c5a477]"
                  aria-hidden="true"
                />
              </div>
            </motion.article>
          ))}
        </div>

        <a
          href={`${instagramProfile.replace(/\/$/, "")}/reels/`}
          target="_blank"
          rel="noreferrer"
          className="group mt-10 inline-flex items-center gap-3 border-b border-[#c5a477]/50 pb-3 text-xs tracking-[0.2em] text-[#f5f2e9] transition-colors hover:text-[#c5a477] md:text-sm"
        >
          <Camera size={17} />
          MORE FROM @PRAKASHKR_18
          <ArrowUpRight
            size={17}
            className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
          />
        </a>
      </div>
    </section>
  );
}
