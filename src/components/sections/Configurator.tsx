"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import {
  WOOD_OPTIONS,
  FINISH_OPTIONS,
  type WoodOption,
  type FinishOption,
} from "@/data/configurator";

export default function Configurator() {
  const [selectedWood, setSelectedWood] = useState<number | null>(null);
  const [selectedFinish, setSelectedFinish] = useState<number | null>(null);

  const availableFinishes = useMemo(
    () => FINISH_OPTIONS.filter((f) => f.parentWoodId === selectedWood),
    [selectedWood]
  );

  const woodChoice = WOOD_OPTIONS.find((w) => w.id === selectedWood);
  const finishChoice = FINISH_OPTIONS.find((f) => f.id === selectedFinish);

  const handleWoodSelect = (id: number) => {
    setSelectedWood(id);
    setSelectedFinish(null);
  };

  const handleReset = () => {
    setSelectedWood(null);
    setSelectedFinish(null);
  };

  return (
    <section id="konfigurator" className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <AnimatedSection>
          <SectionHeading
            label="Konfigurator"
            title="Kreator Zamówienia"
            subtitle="Dobierz drewno i wykończenie, aby zobaczyć jak będzie wyglądał Twój mebel."
          />
        </AnimatedSection>

        {/* Progress indicator */}
        <AnimatedSection delay={0.1}>
          <div className="mb-12 flex items-center justify-center gap-4">
            <Step
              number={1}
              label="Drewno"
              active={!selectedWood}
              completed={!!selectedWood}
            />
            <div
              className={`h-px w-12 transition-colors duration-300 ${
                selectedWood ? "bg-accent" : "bg-foreground/20"
              }`}
            />
            <Step
              number={2}
              label="Wykończenie"
              active={!!selectedWood && !selectedFinish}
              completed={!!selectedFinish}
            />
            <div
              className={`h-px w-12 transition-colors duration-300 ${
                selectedFinish ? "bg-accent" : "bg-foreground/20"
              }`}
            />
            <Step
              number={3}
              label="Podsumowanie"
              active={!!selectedFinish}
              completed={false}
            />
          </div>
        </AnimatedSection>

        {/* Step 1: Wood selection */}
        <AnimatedSection delay={0.2}>
          <div className="mb-12">
            <h3 className="mb-6 text-center font-serif text-2xl font-bold text-foreground">
              Wybierz drewno
            </h3>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
              {WOOD_OPTIONS.map((wood) => (
                <ResourceCard
                  key={wood.id}
                  name={wood.name}
                  image={wood.image}
                  alt={wood.alt}
                  selected={selectedWood === wood.id}
                  onClick={() => handleWoodSelect(wood.id)}
                />
              ))}
            </div>
          </div>
        </AnimatedSection>

        {/* Step 2: Finish selection */}
        <AnimatePresence mode="wait">
          {selectedWood && (
            <motion.div
              key={`finish-${selectedWood}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="mb-12"
            >
              <h3 className="mb-6 text-center font-serif text-2xl font-bold text-foreground">
                Wybierz wykończenie
              </h3>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5 md:gap-6">
                {availableFinishes.map((finish) => (
                  <ResourceCard
                    key={finish.id}
                    name={finish.name}
                    image={finish.image}
                    alt={finish.alt}
                    selected={selectedFinish === finish.id}
                    onClick={() => setSelectedFinish(finish.id)}
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Summary */}
        <AnimatePresence>
          {selectedFinish && woodChoice && finishChoice && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="mx-auto max-w-2xl"
            >
              <div className="border border-accent/20 bg-background-alt p-8">
                <h3 className="mb-6 text-center font-serif text-2xl font-bold text-foreground">
                  Twój wybór
                </h3>
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center">
                    <div className="relative mb-3 aspect-square overflow-hidden">
                      <Image
                        src={woodChoice.image}
                        alt={woodChoice.alt}
                        fill
                        className="object-cover"
                        sizes="250px"
                      />
                    </div>
                    <p className="text-sm font-medium text-foreground-muted">
                      Drewno
                    </p>
                    <p className="font-serif font-bold text-foreground">
                      {woodChoice.name}
                    </p>
                  </div>
                  <div className="text-center">
                    <div className="relative mb-3 aspect-square overflow-hidden">
                      <Image
                        src={finishChoice.image}
                        alt={finishChoice.alt}
                        fill
                        className="object-cover"
                        sizes="250px"
                      />
                    </div>
                    <p className="text-sm font-medium text-foreground-muted">
                      Wykończenie
                    </p>
                    <p className="font-serif font-bold text-foreground">
                      {finishChoice.name}
                    </p>
                  </div>
                </div>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
                  <Button href="#kontakt" variant="primary" size="md">
                    Zapytaj o wycenę
                  </Button>
                  <Button variant="secondary" size="md" onClick={handleReset}>
                    Zacznij od nowa
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

function Step({
  number,
  label,
  active,
  completed,
}: {
  number: number;
  label: string;
  active: boolean;
  completed: boolean;
}) {
  return (
    <div className="flex items-center gap-2">
      <div
        className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold transition-all duration-300 ${
          completed
            ? "bg-accent text-white"
            : active
              ? "border-2 border-accent text-accent"
              : "border border-foreground/20 text-foreground-muted"
        }`}
      >
        {completed ? (
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        ) : (
          number
        )}
      </div>
      <span
        className={`hidden text-sm font-medium sm:block ${
          active || completed ? "text-foreground" : "text-foreground-muted"
        }`}
      >
        {label}
      </span>
    </div>
  );
}

function ResourceCard({
  name,
  image,
  alt,
  selected,
  onClick,
}: {
  name: string;
  image: string;
  alt: string;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`group cursor-pointer text-left transition-all duration-300 ${
        selected
          ? "ring-2 ring-accent ring-offset-2"
          : "hover:-translate-y-1 hover:shadow-lg"
      }`}
    >
      <div className="relative aspect-square overflow-hidden">
        <Image
          src={image}
          alt={alt}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 20vw"
        />
        {selected && (
          <div className="absolute inset-0 flex items-center justify-center bg-accent/20">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-white">
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
          </div>
        )}
      </div>
      <div className="bg-white p-3">
        <p
          className={`text-sm font-medium ${
            selected ? "text-accent" : "text-foreground"
          }`}
        >
          {name}
        </p>
      </div>
    </button>
  );
}
