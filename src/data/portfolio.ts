export type PortfolioCategory =
  | "wszystkie"
  | "stoly"
  | "szafki"
  | "lazienki"
  | "drzwi"
  | "inne";

export interface PortfolioItem {
  id: number;
  title: string;
  category: Exclude<PortfolioCategory, "wszystkie">;
  description: string;
  image: string;
  video?: string;
  featured?: boolean;
  width: number;
  height: number;
}

export const PORTFOLIO_CATEGORIES: { value: PortfolioCategory; label: string }[] = [
  { value: "wszystkie", label: "Wszystkie" },
  { value: "stoly", label: "Stoły" },
  { value: "szafki", label: "Szafki" },
  { value: "lazienki", label: "Łazienki" },
  { value: "drzwi", label: "Drzwi" },
  { value: "inne", label: "Inne" },
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 13,
    featured: true,
    title: "Stół rzeźbiarski",
    category: "stoly",
    description: "Owalny blat i dwie organiczne, asymetryczne nogi tworzą wyjątkową, rzeźbiarską formę. Aranżacja wnętrza ma charakter wizualizacyjny.",
    image: "/images/portfolio/stol-rzezbiarski.webp",
    width: 1448,
    height: 1086,
  },
  {
    id: 14,
    title: "Komoda w ciemnym wykończeniu",
    category: "szafki",
    description: "Czterofrontowa komoda o minimalistycznej formie, z widocznym rysunkiem drewna i charakterystyczną podstawą z krzyżowymi wspornikami.",
    image: "/images/portfolio/komoda-ciemna.webp",
    video: "/videos/portfolio/komoda-ciemna.mp4",
    width: 1152,
    height: 1536,
  },
  {
    id: 1,
    title: "River Table ze złotą żywicą",
    category: "stoly",
    description: "Stół z orzecha włoskiego ze złotą żywicą epoksydową — nasza wizytówka.",
    image: "/images/portfolio/river-table-gold.jpg",
    width: 800,
    height: 600,
  },
  {
    id: 2,
    title: "Stół dębowy na 12 osób",
    category: "stoly",
    description: "Masywny stół z litego dębu z naturalnymi krawędziami, idealny na rodzinne spotkania.",
    image: "/images/portfolio/oak-dining-table.jpg",
    width: 800,
    height: 600,
  },
  {
    id: 3,
    title: "Szafka RTV z orzecha",
    category: "szafki",
    description: "Minimalistyczna szafka pod telewizor z orzecha amerykańskiego z ukrytym prowadzeniem kabli.",
    image: "/images/portfolio/walnut-tv-cabinet.jpg",
    width: 800,
    height: 600,
  },
  {
    id: 4,
    title: "Blat łazienkowy z teku",
    category: "lazienki",
    description: "Wodoodporny blat łazienkowy z drewna tekowego z ceramiczną umywalką nablatową.",
    image: "/images/portfolio/teak-bathroom.jpg",
    width: 800,
    height: 600,
  },
  {
    id: 5,
    title: "Drzwi przesuwne z odzysku",
    category: "drzwi",
    description: "Drzwi barn door wykonane z drewna z odzysku — industrialny charakter z historią.",
    image: "/images/portfolio/barn-door.jpg",
    width: 800,
    height: 600,
  },
  {
    id: 6,
    title: "River Table z turkusową żywicą",
    category: "stoly",
    description: "Biurko z egzotycznego drewna z turkusową żywicą epoksydową inspirowaną oceanem.",
    image: "/images/portfolio/river-table-turquoise.jpg",
    width: 800,
    height: 600,
  },
  {
    id: 7,
    title: "Regał na książki",
    category: "szafki",
    description: "Otwarty regał z jesionu z metalowymi elementami — połączenie ciepła drewna i industrialu.",
    image: "/images/portfolio/bookshelf.jpg",
    width: 800,
    height: 600,
  },
  {
    id: 9,
    title: "Komoda sypialniana",
    category: "szafki",
    description: "Elegancka komoda z litego dębu bielonego z miękkimi zamykaniami i skórzanymi uchwytami.",
    image: "/images/portfolio/bedroom-dresser.jpg",
    width: 800,
    height: 600,
  },
  {
    id: 10,
    title: "Drzwi wewnętrzne dębowe",
    category: "drzwi",
    description: "Klasyczne drzwi wewnętrzne z litego dębu z ręcznie rzeźbionym wzorem.",
    image: "/images/portfolio/oak-door.jpg",
    width: 800,
    height: 600,
  },
  {
    id: 11,
    title: "Stół konferencyjny",
    category: "stoly",
    description: "Imponujący stół konferencyjny z jednego plastra drewna orzechowego na stalowej podstawie.",
    image: "/images/portfolio/conference-table.jpg",
    width: 800,
    height: 600,
  },
];
