export const SITE_NAME = "Lisiewicz Design";
export const SITE_TAGLINE = "Meble Na Wymiar";
export const CRAFTSMAN_NAME = "Hubert Lisiewicz";
export const INSTAGRAM_URL = "https://www.instagram.com/lisiewicz_design/";
export const INSTAGRAM_HANDLE = "@lisiewicz_design";
export const PHONE_NUMBER = "+48 XXX XXX XXX";
export const EMAIL = "kontakt@lisiewiczdesign.pl";
export const LOCATION = "Polska";

export const NAV_ITEMS = [
  { label: "O nas", href: "#o-nas" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Konfigurator", href: "#konfigurator" },
  { label: "Usługi", href: "#uslugi" },
  { label: "Proces", href: "#proces" },
  { label: "Kontakt", href: "#kontakt" },
] as const;

export const STATS = [
  { value: "10+", label: "Lat doświadczenia" },
  { value: "200+", label: "Zrealizowanych projektów" },
  { value: "15+", label: "Gatunków drewna" },
] as const;

export const PROCESS_STEPS = [
  {
    number: "01",
    title: "Konsultacja",
    description:
      "Omawiamy Twoją wizję, potrzeby i preferencje. Wspólnie określamy styl, wymiary i materiały, które najlepiej pasują do Twojego wnętrza.",
  },
  {
    number: "02",
    title: "Projekt",
    description:
      "Tworzymy szczegółowy projekt z wizualizacjami. Dobieramy drewno, wykończenia i każdy detal, abyś mógł zobaczyć efekt końcowy przed rozpoczęciem prac.",
  },
  {
    number: "03",
    title: "Realizacja",
    description:
      "Każdy mebel powstaje ręcznie w naszym warsztacie. Używamy tradycyjnych technik stolarskich w połączeniu z nowoczesnymi narzędziami dla najwyższej jakości.",
  },
  {
    number: "04",
    title: "Dostawa",
    description:
      "Dostarczamy i montujemy gotowy mebel w Twoim domu. Dbamy o każdy szczegół, aby efekt końcowy przekroczył Twoje oczekiwania.",
  },
] as const;

export const SERVICES = [
  {
    title: "Meble na wymiar",
    description:
      "Stoły, szafki, regały i komody projektowane specjalnie pod Twoje wnętrze. Każdy mebel to unikat dopasowany do Twoich potrzeb.",
    icon: "furniture",
  },
  {
    title: "Stoły z żywicą epoksydową",
    description:
      "Nasza wizytówka — unikalne stoły river table łączące egzotyczne drewno ze złotą lub turkusową żywicą epoksydową.",
    icon: "epoxy",
  },
  {
    title: "Aranżacja wnętrz",
    description:
      "Kompleksowe rozwiązania drewniane dla całych pomieszczeń. Od kuchni po salon — tworzymy spójne, ciepłe wnętrza.",
    icon: "interior",
  },
  {
    title: "Elementy drewniane",
    description:
      "Drzwi, panele ścienne, blaty łazienkowe i inne elementy wykończeniowe z naturalnego drewna najwyższej jakości.",
    icon: "elements",
  },
  {
    title: "Deski do serwowania",
    description:
      "Ręcznie wykonane deski do serwowania i krojenia z egzotycznych gatunków drewna — idealny prezent lub element Twojej kuchni.",
    icon: "boards",
  },
  {
    title: "Meble ogrodowe",
    description:
      "Donice, ławki i meble tarasowe odporne na warunki atmosferyczne. Naturalne drewno, które pięknieje z czasem.",
    icon: "outdoor",
  },
] as const;

export const TESTIMONIALS = [
  {
    quote:
      "Stół z żywicą epoksydową od Huberta to absolutne arcydzieło. Goście zawsze pytają, skąd go mamy. Jakość wykonania jest niesamowita.",
    author: "Anna i Tomasz K.",
    project: "Stół river table",
    rating: 5,
  },
  {
    quote:
      "Zamówiliśmy kompletne wyposażenie kuchni. Od projektu po montaż — wszystko przebiegło perfekcyjnie. Hubert naprawdę słucha swoich klientów.",
    author: "Magdalena W.",
    project: "Kuchnia na wymiar",
    rating: 5,
  },
  {
    quote:
      "Szukaliśmy kogoś, kto zrozumie naszą wizję. Lisiewicz Design nie tylko ją zrozumiał, ale podniósł na wyższy poziom. Polecamy z całego serca!",
    author: "Piotr i Karolina M.",
    project: "Meble do salonu",
    rating: 5,
  },
  {
    quote:
      "Deski do serwowania, które zamówiłam jako prezenty świąteczne, wywołały ogromne wrażenie. Piękna praca rzemieślnicza i dbałość o detale.",
    author: "Joanna S.",
    project: "Deski do serwowania",
    rating: 5,
  },
] as const;
