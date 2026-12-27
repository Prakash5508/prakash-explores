
"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import type { SiteContent } from "@/lib/site-content";

const defaultPhotos = [
  {
    id: "photo-01",
    image: null,
    title: "THE MOUNTAINS",
    category: "LANDSCAPES",
    className: "md:col-span-2 md:row-span-2",
  },
  {
    id: "photo-02",
    image: null,
    title: "SACRED MOMENTS",
    category: "SPIRITUAL JOURNEYS",
    className: "",
  },
  {
    id: "photo-03",
    image: null,
    title: "THE OPEN ROAD",
    category: "ROAD TRIPS",
    className: "",
  },
  {
    id: "photo-04",
    image: null,
    title: "LIFE BY THE GHATS",
    category: "CULTURE",
    className: "md:col-span-2",
  },
];

export default function PhotoJournal({
  photos = defaultPhotos,
}: {
  photos?: SiteContent["gallery"];
}) {
  return (
    <section
      id="photo-journal"
      className="travel-atmosphere overflow-hidden bg-[#191d1b] px-6 py-24 md:px-12 md:py-28 lg:px-20"
    >
      <div className="mx-auto max-w-[1440px]">

        {/* Heading */}
        <div className="mb-12 flex flex-col justify-between gap-6 md:mb-16 md:flex-row md:items-end">
          <div>
            <span className="mb-5 block text-[10px] tracking-[0.4em] text-[#c5a477] md:text-xs">
              MOMENTS THROUGH MY LENS
            </span>

            <h2 className="font-heading text-4xl leading-tight text-[#f5f2e9] md:text-6xl">
              THE PHOTO
              <span className="ml-3 font-display italic text-[#c5a477]">
                journal.
              </span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-7 text-white/55">
            Some journeys are best remembered through the moments
            captured along the way.
          </p>
        </div>

        {/* Photo Gallery */}
        <div className="grid auto-rows-[230px] grid-cols-1 gap-4 sm:grid-cols-2 md:auto-rows-[260px] md:grid-cols-4">
          {photos.map((photo, index) => (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: index * 0.12 }}
              className={`group relative cursor-pointer overflow-hidden bg-[#303a36] ${photo.className}`}
            >
              {photo.image ? (
                <Image
                  src={photo.image}
                  alt={photo.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
                />
              ) : (
                <div className="absolute inset-0 grid place-items-center bg-gradient-to-br from-[#35443d] to-[#171d1a]">
                  <span className="text-[9px] tracking-[0.35em] text-white/40">
                    PHOTO COMING SOON
                  </span>
                </div>
              )}

              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/10 opacity-80 transition-opacity duration-500 group-hover:opacity-100" />

              <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between p-5 md:p-6">
                <div>
                  <span className="mb-2 block text-[9px] tracking-[0.25em] text-[#d5b58a]">
                    {photo.category}
                  </span>

                  <h3 className="font-heading text-xl text-white md:text-2xl">
                    {photo.title}
                  </h3>
                </div>

                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/40 text-white transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:border-[#c5a477] group-hover:bg-[#c5a477] group-hover:text-[#191d1b]">
                  <ArrowUpRight size={17} />
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        <p className="mt-7 text-center text-[10px] tracking-[0.25em] text-white/35">
          EVERY FRAME HOLDS A MEMORY
        </p>

      </div>
    </section>
  );
}
