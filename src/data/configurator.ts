export interface WoodOption {
  id: number;
  name: string;
  image: string;
  alt: string;
}

export interface FinishOption {
  id: number;
  name: string;
  image: string;
  alt: string;
  parentWoodId: number;
}

export const WOOD_OPTIONS: WoodOption[] = [
  { id: 1, name: "Buk czysty, łączony", image: "/images/configurator/wood/beech1.jpg", alt: "Buk czysty" },
  { id: 2, name: "Buk dziki, lity", image: "/images/configurator/wood/beech2.jpg", alt: "Buk dziki" },
  { id: 3, name: "Dąb czysty, łączony", image: "/images/configurator/wood/oak1.jpg", alt: "Dąb czysty" },
  { id: 4, name: "Dąb dziki, lity", image: "/images/configurator/wood/oak2.jpg", alt: "Dąb dziki" },
];

export const FINISH_OPTIONS: FinishOption[] = [
  // Beech 1 finishes
  { id: 1, name: "Lakier bezbarwny", image: "/images/configurator/oil/oil1_beech1.jpg", alt: "Lakier bezbarwny", parentWoodId: 1 },
  { id: 2, name: "Lakier orzech", image: "/images/configurator/oil/oil2_beech1.jpg", alt: "Lakier orzech", parentWoodId: 1 },
  { id: 3, name: "Lakier wenge", image: "/images/configurator/oil/oil3_beech1.jpg", alt: "Lakier wenge", parentWoodId: 1 },

  // Beech 2 finishes
  { id: 4, name: "Lakier bezbarwny", image: "/images/configurator/oil/oil1_beech2.jpg", alt: "Lakier bezbarwny", parentWoodId: 2 },
  { id: 5, name: "Lakier orzech", image: "/images/configurator/oil/oil2_beech2.jpg", alt: "Lakier orzech", parentWoodId: 2 },
  { id: 6, name: "Lakier wenge", image: "/images/configurator/oil/oil3_beech2.jpg", alt: "Lakier wenge", parentWoodId: 2 },

  // Oak 1 finishes
  { id: 7, name: "Lakier bezbarwny", image: "/images/configurator/oil/oil1_oak1.jpg", alt: "Lakier bezbarwny", parentWoodId: 3 },
  { id: 8, name: "Lakier orzech", image: "/images/configurator/oil/oil2_oak1.jpg", alt: "Lakier orzech", parentWoodId: 3 },
  { id: 9, name: "Lakier wenge", image: "/images/configurator/oil/oil3_oak1.jpg", alt: "Lakier wenge", parentWoodId: 3 },
  { id: 10, name: "Olej bielony", image: "/images/configurator/oil/oil4_oak1.jpg", alt: "Olej bielony", parentWoodId: 3 },
  { id: 11, name: "Olej popiel", image: "/images/configurator/oil/oil5_oak1.jpg", alt: "Olej popiel", parentWoodId: 3 },

  // Oak 2 finishes
  { id: 12, name: "Lakier bezbarwny", image: "/images/configurator/oil/oil1_oak2.jpg", alt: "Lakier bezbarwny", parentWoodId: 4 },
  { id: 13, name: "Lakier orzech", image: "/images/configurator/oil/oil2_oak2.jpg", alt: "Lakier orzech", parentWoodId: 4 },
  { id: 14, name: "Lakier wenge", image: "/images/configurator/oil/oil3_oak2.jpg", alt: "Lakier wenge", parentWoodId: 4 },
  { id: 15, name: "Olej bielony", image: "/images/configurator/oil/oil4_oak2.jpg", alt: "Olej bielony", parentWoodId: 4 },
  { id: 16, name: "Olej popiel", image: "/images/configurator/oil/oil5_oak2.jpg", alt: "Olej popiel", parentWoodId: 4 },
];
