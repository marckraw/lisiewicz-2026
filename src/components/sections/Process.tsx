"use client";

import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeading from "@/components/ui/SectionHeading";
import { PROCESS_STEPS } from "@/lib/constants";

export default function Process() {
  return (
    <section id="proces" className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <AnimatedSection>
          <SectionHeading
            label="Proces"
            title="Jak Pracujemy"
            subtitle="Od pierwszej rozmowy po montaż — poznaj nasz sprawdzony proces tworzenia mebli na wymiar."
          />
        </AnimatedSection>

        {/* Desktop: horizontal timeline */}
        <div className="hidden md:block">
          <div className="relative">
            {/* Connecting line */}
            <div className="absolute top-12 right-0 left-0 h-px bg-accent/30" />

            <div className="grid grid-cols-4 gap-8">
              {PROCESS_STEPS.map((step, index) => (
                <AnimatedSection key={step.number} delay={index * 0.15}>
                  <div className="relative text-center">
                    {/* Number circle */}
                    <div className="relative z-10 mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full border-2 border-accent bg-background">
                      <span className="font-serif text-2xl font-bold text-accent">
                        {step.number}
                      </span>
                    </div>
                    <h3 className="mb-3 font-serif text-xl font-bold text-foreground">
                      {step.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-foreground-muted">
                      {step.description}
                    </p>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile: vertical timeline */}
        <div className="md:hidden">
          <div className="relative border-l-2 border-accent/30 pl-8">
            {PROCESS_STEPS.map((step, index) => (
              <AnimatedSection key={step.number} delay={index * 0.15}>
                <div className="relative mb-12 last:mb-0">
                  {/* Number dot */}
                  <div className="absolute -left-12 flex h-8 w-8 items-center justify-center rounded-full border-2 border-accent bg-background">
                    <span className="text-xs font-bold text-accent">
                      {step.number}
                    </span>
                  </div>
                  <h3 className="mb-2 font-serif text-lg font-bold text-foreground">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-foreground-muted">
                    {step.description}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
