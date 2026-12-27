"use client";

import Link from "next/link";
import { ArrowUp } from "lucide-react";
import type { SiteContent } from "@/lib/site-content";

const footerLinks = [
  { name: "Home", href: "/" },
  { name: "My Journey", href: "/my-journey" },
  { name: "Destination", href: "/destinations" },
  { name: "Films", href: "/films" },
  { name: "Pilgrimage", href: "/pilgrimage" },
  { name: "Admin login", href: "/admin/login" },
];

export default function Footer({
  instagramProfile,
}: {
  instagramProfile: SiteContent["instagramProfile"];
}) {
  return (
    <footer
      id="contact"
      className="border-t border-white/10 bg-[#101511] px-6 py-12 md:px-12 md:py-16 lg:px-20"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="grid gap-10 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <p className="mb-4 text-[10px] tracking-[0.35em] text-[#c5a477]">
              PRAKASH EXPLORES
            </p>
            <h2 className="max-w-xl font-heading text-3xl leading-tight text-[#f5f2e9] md:text-5xl">
              The journey continues.
            </h2>
            <p className="mt-5 max-w-md text-sm leading-7 text-white/50">
              Follow my travel moments and get in touch on Instagram.
            </p>
            <a
              href={instagramProfile}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-sm text-[#d5b58a] transition hover:text-[#f5f2e9]"
            >
              {instagramProfile.replace(/^https:\/\/www\.instagram\.com\//, "@").replace(/\/$/, "")}
              <ArrowUp size={14} className="rotate-45" />
            </a>
          </div>

          <nav aria-label="Footer navigation" className="grid grid-cols-2 gap-x-8 gap-y-3 text-sm text-white/65">
            {footerLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="transition-colors duration-300 hover:text-[#c5a477]"
              >
                {link.name}
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-12 flex items-center justify-between border-t border-white/10 pt-6">
          <p className="text-[10px] tracking-[0.2em] text-white/35">
            &copy; {new Date().getFullYear()} PRAKASH EXPLORES
          </p>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Back to top"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#c5a477]/50 text-[#c5a477] transition-colors hover:border-[#c5a477] hover:bg-[#c5a477] hover:text-[#101511]"
          >
            <ArrowUp size={17} />
          </button>
        </div>
      </div>
    </footer>
  );
}
