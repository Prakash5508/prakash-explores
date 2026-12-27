
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { MapPin, ArrowDown, ArrowUp } from "lucide-react";
import type { SiteContent } from "@/lib/site-content";

const defaultDestinations = [
  {
    id: "varanasi-01",
    name: "VARANASI",
    subtitle: "Where spirituality meets the river",
    location: "UTTAR PRADESH, INDIA",
    image: null,
  },
  {
    id: "vaishno-devi-01",
    name: "VAISHNO DEVI",
    subtitle: "A journey of faith in the mountains",
    location: "JAMMU & KASHMIR, INDIA",
    image: null,
  },
  {
    id: "puri-01",
    name: "JAGANNATH PURI",
    subtitle: "Tradition, devotion and the sea",
    location: "ODISHA, INDIA",
    image: null,
  },
//   {
//     id: "rishikesh-01",
//     name: "RISHIKESH",
//     subtitle: "Where the mountains meet the Ganga",
//     location: "UTTARAKHAND, INDIA",
//     image: "/images/rishikesh.jpg",
//   },
//   {
//     id: "rishikesh-02",
//     name: "RISHIKESH",
//     subtitle: "A different moment from the journey",
//     location: "UTTARAKHAND, INDIA",
//     image: "/images/rishikesh.jpg",
//   },
//   {
//     id: "ayodhya-01",
//     name: "AYODHYA",
//     subtitle: "A journey filled with devotion",
//     location: "UTTAR PRADESH, INDIA",
//     image: "/images/ayodhya.jpg",
//   },
//   {
//     id: "manimahesh kailash-01",
//     name: "HIMACHAL PRADESH",
//     subtitle: "A journey filled with devotion",
//     location: "CHAMBA, BHARMOUR, INDIA",
//     image: "/images/ayodhya.jpg",
//   },
  // Add more destinations with a unique id.
];

const INITIAL_VISIBLE = 6;

export default function Destinations({
  destinations = defaultDestinations,
}: {
  destinations?: SiteContent["destinations"];
}) {
  const [showAll, setShowAll] = useState(false);

  const visibleDestinations = showAll
    ? destinations
    : destinations.slice(0, INITIAL_VISIBLE);

  const hasMore = destinations.length > INITIAL_VISIBLE;

  return (
    <section
      id="destinations"
      className="travel-atmosphere relative overflow-hidden bg-[#202522] px-6 py-24 md:px-12 md:py-28 lg:px-20"
    >
      <div className="mx-auto max-w-[1440px]">

        {/* Section Heading */}
        <div className="mb-12 flex flex-col justify-between gap-6 md:mb-14 md:flex-row md:items-end">
          <div>
            <span className="mb-5 block text-[10px] tracking-[0.4em] text-[#c5a477] md:text-xs">
              THE PLACES THAT STAY WITH ME
            </span>

            <h2 className="font-heading text-4xl leading-tight text-[#f5f2e9] md:text-6xl">
              PLACES I&apos;VE
              <span className="ml-3 font-display italic text-[#c5a477]">
                explored.
              </span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-7 text-white/55">
            Every destination has a story. Here are a few places
            that have become a part of my journey.
          </p>
        </div>

        {/* Destination Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence initial={false}>
            {visibleDestinations.map((place, index) => (
              <motion.article
                key={place.id}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{
                  duration: 0.5,
                  delay: index >= INITIAL_VISIBLE ? 0.08 : index * 0.1,
                }}
                className="group relative"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-[#303a36]">
                  {place.image ? (
                    <Image
                      src={place.image}
                      alt={place.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
                    />
                  ) : (
                    <div className="absolute inset-0 grid place-items-center bg-gradient-to-br from-[#35443d] to-[#171d1a]">
                      <span className="text-[9px] tracking-[0.35em] text-white/40">
                        PHOTO COMING SOON
                      </span>
                    </div>
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-black/10 transition-all duration-500 group-hover:from-black/90" />

                  <div className="absolute bottom-0 left-0 right-0 p-6 md:p-7">
                    <div className="mb-3 flex items-center gap-2 text-[10px] tracking-[0.2em] text-[#d5b58a]">
                      <MapPin size={13} />
                      {place.location}
                    </div>

                    <h3 className="font-heading text-2xl text-white md:text-3xl">
                      {place.name}
                    </h3>

                    <p className="mt-2 text-sm text-white/65">
                      {place.subtitle}
                    </p>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>

        {/* Elegant See More */}
        {hasMore && (
          <div className="mt-14 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((previous) => !previous)}
              className="group inline-flex cursor-pointer items-center gap-4 text-[#f5f2e9] transition-colors duration-300 hover:text-[#c5a477]"
            >
              <span className="text-[11px] tracking-[0.3em]">
                {showAll ? "SHOW LESS" : "EXPLORE MORE DESTINATIONS"}
              </span>

              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#c5a477]/50 text-[#c5a477] transition-all duration-300 group-hover:rotate-[-45deg] group-hover:border-[#c5a477] group-hover:bg-[#c5a477] group-hover:text-[#191d1b]">
                {showAll ? (
                  <ArrowUp size={17} />
                ) : (
                  <ArrowDown size={17} />
                )}
              </span>
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
