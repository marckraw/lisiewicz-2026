"use client";

import { useState } from "react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import {
  PHONE_NUMBER,
  EMAIL,
  INSTAGRAM_URL,
  INSTAGRAM_HANDLE,
  LOCATION,
} from "@/lib/constants";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // For launch: open mailto with form data
    const subject = encodeURIComponent(
      `Zapytanie od ${formData.name} — Lisiewicz Design`
    );
    const body = encodeURIComponent(
      `Imię: ${formData.name}\nEmail: ${formData.email}\nTelefon: ${formData.phone}\n\nWiadomość:\n${formData.message}`
    );
    window.open(`mailto:${EMAIL}?subject=${subject}&body=${body}`);
    setSubmitted(true);
  };

  return (
    <section id="kontakt" className="bg-dark py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <AnimatedSection>
          <SectionHeading
            label="Kontakt"
            title="Porozmawiajmy o Twoim Projekcie"
            subtitle="Masz wizję? Pomożemy ją zrealizować. Skontaktuj się z nami, aby umówić bezpłatną konsultację."
            light
          />
        </AnimatedSection>

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Form */}
          <AnimatedSection delay={0.1}>
            {submitted ? (
              <div className="flex h-full items-center justify-center text-center">
                <div>
                  <div className="mb-4 text-5xl">&#10003;</div>
                  <h3 className="mb-2 font-serif text-2xl font-bold text-white">
                    Dziękujemy!
                  </h3>
                  <p className="text-white/60">
                    Twoja wiadomość została przygotowana. Odpowiemy najszybciej
                    jak to możliwe.
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-sm font-medium text-white/80"
                  >
                    Imię i nazwisko
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-white/30 transition-colors focus:border-accent focus:outline-none"
                    placeholder="Jan Kowalski"
                  />
                </div>
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="email"
                      className="mb-2 block text-sm font-medium text-white/80"
                    >
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="w-full border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-white/30 transition-colors focus:border-accent focus:outline-none"
                      placeholder="jan@email.pl"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="phone"
                      className="mb-2 block text-sm font-medium text-white/80"
                    >
                      Telefon
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      className="w-full border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-white/30 transition-colors focus:border-accent focus:outline-none"
                      placeholder="+48 XXX XXX XXX"
                    />
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block text-sm font-medium text-white/80"
                  >
                    Wiadomość
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className="w-full resize-none border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-white/30 transition-colors focus:border-accent focus:outline-none"
                    placeholder="Opisz swój projekt, wymarzone meble lub zadaj pytanie..."
                  />
                </div>
                <Button type="submit" variant="primary" size="lg" className="w-full">
                  Wyślij Wiadomość
                </Button>
              </form>
            )}
          </AnimatedSection>

          {/* Contact Info */}
          <AnimatedSection delay={0.3}>
            <div className="space-y-8">
              <div>
                <h3 className="mb-2 text-sm font-semibold uppercase tracking-wider text-accent">
                  Telefon
                </h3>
                <a
                  href={`tel:${PHONE_NUMBER.replace(/\s/g, "")}`}
                  className="text-lg text-white transition-colors hover:text-accent"
                >
                  {PHONE_NUMBER}
                </a>
              </div>

              <div>
                <h3 className="mb-2 text-sm font-semibold uppercase tracking-wider text-accent">
                  Email
                </h3>
                <a
                  href={`mailto:${EMAIL}`}
                  className="text-lg text-white transition-colors hover:text-accent"
                >
                  {EMAIL}
                </a>
              </div>

              <div>
                <h3 className="mb-2 text-sm font-semibold uppercase tracking-wider text-accent">
                  Instagram
                </h3>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-lg text-white transition-colors hover:text-accent"
                >
                  {INSTAGRAM_HANDLE}
                </a>
              </div>

              <div>
                <h3 className="mb-2 text-sm font-semibold uppercase tracking-wider text-accent">
                  Lokalizacja
                </h3>
                <p className="text-lg text-white">{LOCATION}</p>
                <p className="mt-1 text-sm text-white/50">
                  Realizujemy projekty na terenie całej Polski
                </p>
              </div>

              <div className="border-t border-white/10 pt-8">
                <p className="text-sm leading-relaxed text-white/50">
                  Bezpłatna konsultacja trwa ok. 30 minut. Omawiamy Twoje
                  potrzeby, doradzamy w doborze materiałów i przygotowujemy
                  wstępną wycenę. Zapraszamy do kontaktu!
                </p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
