"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { NAV_ITEMS, SITE_NAME } from "@/lib/constants";
import Button from "@/components/ui/Button";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileOpen]);

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 shadow-sm backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* Logo */}
        <Link href="/" className="z-50">
          <span
            className={`font-serif text-2xl font-bold transition-colors duration-300 ${
              isScrolled || isMobileOpen ? "text-foreground" : "text-white"
            }`}
          >
            {SITE_NAME}
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-8 md:flex">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-sm font-medium tracking-wide transition-colors duration-300 hover:text-accent ${
                isScrolled ? "text-foreground" : "text-white/90"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <Button href="#kontakt" variant="primary" size="sm">
            Umów Konsultację
          </Button>
        </nav>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          className="relative z-50 flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
          aria-label="Menu"
        >
          <span
            className={`h-0.5 w-6 transition-all duration-300 ${
              isMobileOpen
                ? "translate-y-2 rotate-45 bg-foreground"
                : isScrolled
                  ? "bg-foreground"
                  : "bg-white"
            }`}
          />
          <span
            className={`h-0.5 w-6 transition-all duration-300 ${
              isMobileOpen
                ? "opacity-0"
                : isScrolled
                  ? "bg-foreground"
                  : "bg-white"
            }`}
          />
          <span
            className={`h-0.5 w-6 transition-all duration-300 ${
              isMobileOpen
                ? "-translate-y-2 -rotate-45 bg-foreground"
                : isScrolled
                  ? "bg-foreground"
                  : "bg-white"
            }`}
          />
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-8 bg-white md:hidden"
          >
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsMobileOpen(false)}
                className="font-serif text-2xl text-foreground transition-colors hover:text-accent"
              >
                {item.label}
              </Link>
            ))}
            <Button
              href="#kontakt"
              variant="primary"
              size="lg"
              onClick={() => setIsMobileOpen(false)}
            >
              Umów Konsultację
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
