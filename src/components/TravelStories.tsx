"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDownRight } from "lucide-react";
import Image from "next/image";
import type { SiteContent } from "@/lib/site-content";

const defaultStories = [
  {
    id: "vaishno-devi-april-2023",
    year: "2023",
    date: "1 APRIL 2023",
    place: "JAMMU & KASHMIR",
    title: "My first college journey",
    description:
      "During Chaitra Navratri, I reached Bhawan after trekking through the night in heavy rain.",
  },
  {
    id: "darjeeling-july-2023",
    year: "2023",
    date: "3–5 JULY 2023",
    place: "WEST BENGAL",
    title: "Three days in Darjeeling",
    description:
      "I spent three days exploring Darjeeling's well-known places before continuing my journey.",
  },
  {
    id: "kamakhya-july-2023",
    year: "2023",
    date: "6 JULY 2023",
    place: "ASSAM",
    title: "On to Kamakhya",
    description:
      "The day after Darjeeling, I continued on to Kamakhya.",
  },
  {
    id: "kolkata-july-2023",
    year: "2023",
    date: "24 JULY 2023",
    place: "WEST BENGAL",
    title: "Kolkata and Mayapur",
    description:
      "I visited Mayapur and Victoria Memorial, along with other places around Kolkata.",
  },
  {
    id: "delhi-september-2023",
    year: "2023",
    date: "SEPTEMBER 2023",
    place: "DELHI",
    title: "Exploring Delhi",
    description:
      "I spent the month exploring some of Delhi's famous places.",
  },
  {
    id: "kedarnath-may-2025",
    year: "2025",
    date: "8–9 MAY 2025",
    place: "UTTARAKHAND",
    title: "Kedarnath",
    description: "I made the journey to Kedarnath over two days.",
  },
  {
    id: "badrinath-may-2025",
    year: "2025",
    date: "11–14 MAY 2025",
    place: "UTTARAKHAND",
    title: "Badrinath, Mana and Vasudhara",
    description:
      "From Badrinath, I visited Mana Village and took on the Vasudhara trek.",
  },
  {
    id: "manimahesh-august",
    year: "2025",
    date: "15–18 AUGUST",
    place: "HIMACHAL PRADESH",
    title: "Manimahesh Kailash trek",
    description:
      "I set out on the Manimahesh Kailash trek, a journey that took four days.",
  },
  {
    id: "chhath-bihar-october",
    year: "2025",
    date: "OCTOBER",
    place: "BIHAR",
    title: "Chhath Puja",
    description: "I travelled to Bihar to celebrate Chhath Puja.",
  },
  {
    id: "ujjain-january-2026",
    year: "2026",
    date: "28–29 JANUARY 2026",
    place: "MADHYA PRADESH",
    title: "Ujjain",
    description: "I spent two days exploring Ujjain.",
  },
  {
    id: "omkareshwar-january-2026",
    year: "2026",
    date: "29–30 JANUARY 2026",
    place: "MADHYA PRADESH",
    title: "Omkareshwar",
    description: "From Ujjain, I continued to Omkareshwar.",
  },
  {
    id: "rishikesh-march-2026",
    year: "2026",
    date: "4–5 MARCH 2026",
    place: "UTTARAKHAND",
    title: "Holi and rafting in Rishikesh",
    description:
      "I spent Holi in Rishikesh and added a river-rafting adventure to the trip.",
  },
  {
    id: "vaishno-devi-march-2026",
    year: "2026",
    date: "18–19 MARCH 2026",
    place: "JAMMU & KASHMIR",
    title: "Back to Vaishno Devi",
    description: "I returned to Vaishno Devi for another pilgrimage.",
  },
  {
    id: "puri-bhubaneswar-may-2026",
    year: "2026",
    date: "14–17 MAY 2026",
    place: "ODISHA",
    title: "Jagannath Puri and Bhubaneswar",
    description:
      "I explored Jagannath Puri and Bhubaneswar over four days.",
  },
  {
    id: "mussoorie-surkanda-rishikesh-june-2026",
    year: "2026",
    date: "6–8 JUNE 2026",
    place: "UTTARAKHAND",
    title: "Mussoorie to Rishikesh",
    description:
      "This journey took me through Mussoorie, Surkanda Devi and Rishikesh.",
  },
  {
    id: "kainchi-dham-bhimtal-august-2026",
    year: "2026",
    date: "15–16 AUGUST 2026",
    place: "UTTARAKHAND",
    title: "Kainchi Dham and Bhimtal",
    description: "I visited Kainchi Dham and Bhimtal on this two-day trip.",
  },
  {
    id: "ayodhya-november-2026",
    year: "2026",
    date: "6–8 NOVEMBER 2026",
    place: "UTTAR PRADESH",
    title: "Ayodhya and Deepotsav",
    description: "I visited Ram Mandir and experienced Deepotsav in Ayodhya.",
  },
  {
    id: "kashi-november-2026",
    year: "2026",
    date: "8–10 NOVEMBER 2026",
    place: "UTTAR PRADESH",
    title: "Kashi Vishwanath",
    description: "I visited Kashi Vishwanath over two days.",
  },
].map((story) => ({ ...story, image: null }));

const years = ["2023", "2025", "2026"];

export default function TravelStories({
  stories = defaultStories,
  intro = "In my second year of college, I started dreaming of exploring all of India first, then travelling beyond. My early family trips are a blur, but these are the journeys I remember.",
}: {
  stories?: SiteContent["stories"];
  intro?: string;
}) {
  const storyYears = [...new Set(stories.map((story) => story.year))].sort();
  const [activeYear, setActiveYear] = useState(storyYears[0] ?? years[0]);
  const selectedYear = storyYears.includes(activeYear) ? activeYear : storyYears[0];
  const visibleStories = stories.filter(
    (story) => story.year === selectedYear,
  );

  return (
    <section
      id="travel-stories"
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
              NOTES FROM THE ROAD
            </span>
            <h2 className="font-heading text-4xl leading-tight text-[#f5f2e9] md:text-6xl">
              TRAVEL
              <span className="ml-3 font-display italic text-[#c5a477]">
                stories.
              </span>
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-7 text-white/60 md:text-base md:leading-8">
            {intro}
          </p>
        </motion.div>

        <div
          className="mb-7 flex flex-wrap border-b border-white/10"
          role="group"
          aria-label="Filter travel stories by year"
        >
          {storyYears.map((year) => {
            const count = stories.filter(
              (story) => story.year === year,
            ).length;
            const isActive = selectedYear === year;

            return (
              <button
                key={year}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveYear(year)}
                className={`relative inline-flex items-center gap-3 px-5 py-3 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c5a477] ${
                  isActive
                    ? "text-[#e7c89b]"
                    : "text-white/45 hover:text-[#f5f2e9]"
                }`}
              >
                <span className="font-heading text-xl">{year}</span>
                <span className="text-[9px] tracking-[0.18em] opacity-70">
                  {count} STORIES
                </span>
                {isActive && (
                  <motion.span
                    layoutId="active-story-year"
                    className="absolute inset-x-0 bottom-[-1px] h-[2px] bg-[#c5a477]"
                    transition={{ type: "spring", stiffness: 380, damping: 34 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={selectedYear}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="grid gap-3 sm:grid-cols-2"
            aria-live="polite"
          >
            {visibleStories.map((story, index) => (
              <motion.article
                key={story.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="story-card group relative overflow-hidden rounded-xl border border-white/10 p-4 transition-colors duration-500 hover:border-[#c5a477]/40 sm:p-5"
              >
                {story.image && (
                  <div className="relative mb-4 aspect-[16/7] overflow-hidden rounded-lg bg-[#303a36]">
                    <Image
                      src={story.image}
                      alt={`${story.title} travel photograph`}
                      fill
                      sizes="(max-width: 640px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                )}
                <div className="mb-4 flex items-center justify-between gap-4">
                  <span className="text-[9px] tracking-[0.24em] text-[#d5b58a]">
                    {story.date}
                  </span>
                  <ArrowDownRight
                    size={18}
                    className="shrink-0 text-[#c5a477]/70 transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-1"
                    aria-hidden="true"
                  />
                </div>
                <p className="mb-2 text-[9px] tracking-[0.25em] text-white/40">
                  {story.place}
                </p>
                <h3 className="font-heading text-xl leading-tight text-[#f5f2e9] sm:text-2xl">
                  {story.title}
                </h3>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-white/60">
                  {story.description}
                </p>
              </motion.article>
            ))}
          </motion.div>
        </AnimatePresence>

        <p className="mt-8 text-[10px] tracking-[0.16em] text-white/35">
          PERSONAL NOTES NOW. PHOTOGRAPHS TO FOLLOW.
        </p>
      </div>
    </section>
  );
}
