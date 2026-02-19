"use client";

import Image from "next/image";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeading from "@/components/ui/SectionHeading";
import { STATS, CRAFTSMAN_NAME } from "@/lib/constants";

export default function About() {
  return (
    <section id="o-nas" className="bg-background-alt py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Image */}
          <AnimatedSection>
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src="/images/about/workshop.jpg"
                alt="Warsztat Lisiewicz Design"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              {/* Accent border */}
              <div className="absolute -right-4 -bottom-4 -z-10 h-full w-full border-2 border-accent" />
            </div>
          </AnimatedSection>

          {/* Content */}
          <AnimatedSection delay={0.2}>
            <SectionHeading
              label="O Lisiewicz Design"
              title="Gdzie Rzemiosło Spotyka Sztukę"
              centered={false}
            />

            <div className="space-y-4 text-foreground-muted leading-relaxed">
              <p>
                Od ponad dekady tworzę meble, które opowiadają historię. Każdy
                kawałek drewna, który trafia do mojego warsztatu, ma swój
                unikalny charakter — słoje, sęki, naturalne krawędzie. Moim
                zadaniem jest wydobyć to piękno i nadać mu nową formę.
              </p>
              <p>
                Specjalizuję się w stołach river table z żywicą epoksydową w
                odcieniach złota i turkusu, ale moja pasja obejmuje każdy
                rodzaj mebli na wymiar. Pracuję zarówno z polskim dębem i
                jesionem, jak i egzotycznymi gatunkami drewna z całego świata.
              </p>
              <p>
                Dla mnie każdy projekt to podróż — od pierwszej rozmowy z
                klientem, przez dobór materiałów, aż po ostatnie szlify.
                Wierzę, że meble powinny być nie tylko funkcjonalne, ale
                przede wszystkim piękne i trwałe na pokolenia.
              </p>
            </div>

            <p className="mt-6 font-serif text-lg italic text-accent">
              — {CRAFTSMAN_NAME}, założyciel Lisiewicz Design
            </p>

            {/* Stats */}
            <div className="mt-10 grid grid-cols-3 gap-6 border-t border-foreground/10 pt-10">
              {STATS.map((stat) => (
                <div key={stat.label}>
                  <div className="font-serif text-3xl font-bold text-accent md:text-4xl">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-sm text-foreground-muted">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
