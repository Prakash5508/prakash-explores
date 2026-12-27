
"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import type { SiteContent } from "@/lib/site-content";

export default function Hero({ content }: { content: SiteContent["hero"] }) {
  return (
    <section className="travel-hero">
      {/* Himalayan background image */}
      <div
        className="hero-photo"
        style={
          content.image
            ? { backgroundImage: `url("${content.image}")` }
            : { backgroundImage: "none" }
        }
      />

      {/* Cinematic dark overlay */}
      <div className="hero-overlay" />

      {/* Animated snowfall */}
      <div className="snowfall" />
      <div className="snowfall snowfall-far" />

      {/* Moving mountain mist */}
      <div className="mountain-mist mist-one" />
      <div className="mountain-mist mist-two" />

      {/* Main hero content */}
      <div className="hero-content">
        <motion.div
          className="hero-eyebrow"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span />
          {content.eyebrow}
          <span />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 35, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ delay: 0.2, duration: 1 }}
        >
          <span>{content.titleLine1}</span>
          <span className="wild-word">{content.titleLine2}</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.8 }}
        >
          {content.descriptionLine1}
          <br className="desktop-break" />
          {content.descriptionLine2}
        </motion.p>
      </div>

      {/* Bottom details */}
      <div className="hero-bottom">
        <span className="hero-location">{content.location}</span>

        <motion.a
          href="#my-story"
          className="scroll-discover"
          animate={{ y: [0, 7, 0] }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <span>SCROLL TO DISCOVER</span>

          <span className="scroll-circle">
            <ArrowDown size={19} />
          </span>
        </motion.a>

        <span className="hero-signature">{content.signature}</span>
      </div>
    </section>
  );
}
