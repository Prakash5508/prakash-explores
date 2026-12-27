
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, LockKeyhole, Menu, X } from "lucide-react";
import type { SiteContent } from "@/lib/site-content";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "My Journey", href: "/my-journey" },
  { name: "Destination", href: "/destinations" },
  { name: "Films", href: "/films" },
  { name: "Pilgrimage", href: "/pilgrimage" },
];

export default function Navbar({
  instagramProfile,
}: {
  instagramProfile: SiteContent["instagramProfile"];
}) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`travel-navbar ${scrolled ? "navbar-scrolled" : ""}`}
    >
      <div className="navbar-inner">
        <Link href="/" className="brand-logo" onClick={() => setMenuOpen(false)}>
          <svg viewBox="0 0 64 48" className="brand-mountain" fill="none">
            <path d="M3 40 22 15 30 25 39 7 61 40" />
            <path d="m14 40 16-20 8 10 7-11 13 21" />
          </svg>
          <span className="brand-name">
            <strong>PRAKASH</strong>
            <small> E X P L O R E S </small>
          </span>
        </Link>

        <nav className="desktop-nav" aria-label="Main navigation">
          {navLinks.map((link) => (
            <Link className="nav-link" href={link.href} key={link.name}>
              <span>{link.name}</span>
            </Link>
          ))}
        </nav>

        <Link
          href="/admin/login"
          className="admin-login-button"
          aria-label="Admin login"
        >
          <LockKeyhole size={15} aria-hidden="true" />
          <span>Login</span>
        </Link>

        <a
          href={instagramProfile}
          target="_blank"
          rel="noreferrer"
          className="connect-button"
        >
          <span>Connect</span>
          <span className="connect-icon">
            <ArrowUpRight size={17} />
          </span>
        </a>

        <button
          className="mobile-menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            className="mobile-nav"
            initial={{ opacity: 0, y: -15, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -15, scale: 0.98 }}
            transition={{ duration: 0.25 }}
          >
            {navLinks.map((link, index) => (
              <motion.div
                key={link.name}
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.06 }}
              >
                <Link href={link.href} onClick={() => setMenuOpen(false)}>
                  {link.name}
                  <ArrowUpRight size={17} />
                </Link>
              </motion.div>
            ))}
            <Link
              href="/admin/login"
              onClick={() => setMenuOpen(false)}
              className="mobile-admin-link"
            >
              Admin login <LockKeyhole size={16} />
            </Link>
            <a
              href={instagramProfile}
              target="_blank"
              rel="noreferrer"
              className="mobile-connect"
              onClick={() => setMenuOpen(false)}
            >
              Connect with me <ArrowUpRight size={17} />
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
