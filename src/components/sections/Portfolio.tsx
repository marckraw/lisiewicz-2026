"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeading from "@/components/ui/SectionHeading";
import {
  PORTFOLIO_ITEMS,
  PORTFOLIO_CATEGORIES,
  type PortfolioCategory,
} from "@/data/portfolio";

export default function Portfolio() {
  const [activeCategory, setActiveCategory] =
    useState<PortfolioCategory>("wszystkie");
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [showVideo, setShowVideo] = useState(false);

  const filtered = PORTFOLIO_ITEMS
    .filter((item) => activeCategory === "wszystkie" || item.category === activeCategory)
    .sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));

  const selectedItem = selectedImage !== null
    ? PORTFOLIO_ITEMS.find((item) => item.id === selectedImage)
    : null;

  return (
    <section id="portfolio" className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <AnimatedSection>
          <SectionHeading
            label="Portfolio"
            title="Nasze Realizacje"
            subtitle="Każdy projekt to unikalna historia — odkryj nasze najnowsze prace."
          />
        </AnimatedSection>

        {/* Filter tabs */}
        <AnimatedSection delay={0.1}>
          <div className="mb-12 flex flex-wrap justify-center gap-2">
            {PORTFOLIO_CATEGORIES.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setActiveCategory(cat.value)}
                className={`rounded-full px-5 py-2 text-sm font-medium transition-all duration-300 ${
                  activeCategory === cat.value
                    ? "bg-accent text-white"
                    : "bg-background-alt text-foreground-muted hover:bg-accent/10 hover:text-accent"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </AnimatedSection>

        {/* Grid */}
        <motion.div
          layout
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group cursor-pointer overflow-hidden bg-background-alt"
                onClick={() => {
                  setShowVideo(false);
                  setSelectedImage(item.id);
                }}
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-black/0 transition-all duration-300 group-hover:bg-black/40" />
                  {item.video && (
                    <button
                      type="button"
                      onClick={(event) => {
                        event.stopPropagation();
                        setShowVideo(true);
                        setSelectedImage(item.id);
                      }}
                      className="absolute right-3 top-3 z-10 inline-flex items-center gap-2 rounded-full bg-black/75 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-black"
                      aria-label={`Obejrzyj film: ${item.title}`}
                    >
                      <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                      Film
                    </button>
                  )}
                  <div className="absolute inset-0 flex items-end p-6 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <div>
                      <h3 className="font-serif text-lg font-bold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm text-white/70">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className={`relative bg-dark ${selectedItem.video
                ? "w-full max-w-2xl max-h-[90vh] overflow-y-auto"
                : "max-h-[85vh] max-w-4xl overflow-hidden"
              }`}
              onClick={(e) => e.stopPropagation()}
            >
              {selectedItem.video && showVideo ? (
                <video
                  src={selectedItem.video}
                  className="block h-[52vh] max-h-[520px] w-full bg-black object-contain"
                  controls
                  playsInline
                  preload="metadata"
                  aria-label={`Film: ${selectedItem.title}`}
                />
              ) : (
                <div className={`relative ${selectedItem.video
                  ? "h-[52vh] max-h-[520px] bg-black"
                  : "aspect-[4/3]"
                }`}>
                  <Image
                    src={selectedItem.image}
                    alt={selectedItem.title}
                    fill
                    className={selectedItem.video ? "object-contain" : "object-cover"}
                    sizes="90vw"
                  />
                </div>
              )}
              <div className="p-6">
                <h3 className="font-serif text-xl font-bold text-white">
                  {selectedItem.title}
                </h3>
                <p className="mt-2 text-white/60">{selectedItem.description}</p>
                {selectedItem.video && (
                  <div className="mt-4 flex gap-2" role="group" aria-label="Materiały realizacji">
                    <button
                      type="button"
                      onClick={() => setShowVideo(false)}
                      aria-pressed={!showVideo}
                      className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${!showVideo ? "bg-white text-black" : "bg-white/10 text-white hover:bg-white/20"}`}
                    >
                      Zdjęcie
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowVideo(true)}
                      aria-pressed={showVideo}
                      className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${showVideo ? "bg-white text-black" : "bg-white/10 text-white hover:bg-white/20"}`}
                    >
                      Film
                    </button>
                  </div>
                )}
              </div>
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
                aria-label="Zamknij"
              >
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
