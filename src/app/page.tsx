import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Portfolio from "@/components/sections/Portfolio";
import Services from "@/components/sections/Services";
import Process from "@/components/sections/Process";
import Testimonials from "@/components/sections/Testimonials";
import Instagram from "@/components/sections/Instagram";
import Configurator from "@/components/sections/Configurator";
import Contact from "@/components/sections/Contact";
import { SITE_NAME } from "@/lib/constants";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Portfolio />
        <Configurator />
        <Services />
        <Process />
        <Testimonials />
        <Instagram />
        <Contact />
      </main>
      <Footer />

      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FurnitureStore",
            name: SITE_NAME,
            description:
              "Unikalne meble na wymiar z najwyższej jakości drewna. Stoły river table z żywicą epoksydową, szafki, drzwi i kompleksowe aranżacje wnętrz.",
            url: "https://lisiewiczdesign.pl",
            image: "https://lisiewiczdesign.pl/images/hero/hero-bg.jpg",
            priceRange: "$$$$",
            address: {
              "@type": "PostalAddress",
              addressCountry: "PL",
            },
            sameAs: [
              "https://www.instagram.com/lisiewicz_design/",
            ],
            makesOffer: [
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "Meble na wymiar",
                  description:
                    "Projektowanie i wykonanie unikatowych mebli z litego drewna na zamówienie.",
                },
              },
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Product",
                  name: "Stoły z żywicą epoksydową",
                  description:
                    "River table łączące egzotyczne drewno ze złotą lub turkusową żywicą epoksydową.",
                },
              },
            ],
          }),
        }}
      />
    </>
  );
}
