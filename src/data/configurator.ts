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
  { id: 1, name: "Dąb czysty, łączony", image: "/images/configurator/wood/oak1.jpg", alt: "Dąb czysty" },
  { id: 2, name: "Dąb dziki, lity", image: "/images/configurator/wood/oak2.jpg", alt: "Dąb dziki" },
];

export const FINISH_OPTIONS: FinishOption[] = [
  // Oak 1 finishes
  { id: 1, name: "Lakier bezbarwny", image: "/images/configurator/oil/oil1_oak1.jpg", alt: "Lakier bezbarwny", parentWoodId: 1 },
  { id: 2, name: "Lakier orzech", image: "/images/configurator/oil/oil2_oak1.jpg", alt: "Lakier orzech", parentWoodId: 1 },
  { id: 3, name: "Lakier wenge", image: "/images/configurator/oil/oil3_oak1.jpg", alt: "Lakier wenge", parentWoodId: 1 },
  { id: 4, name: "Olej bielony", image: "/images/configurator/oil/oil4_oak1.jpg", alt: "Olej bielony", parentWoodId: 1 },
  { id: 5, name: "Olej popiel", image: "/images/configurator/oil/oil5_oak1.jpg", alt: "Olej popiel", parentWoodId: 1 },

  // Oak 2 finishes
  { id: 6, name: "Lakier bezbarwny", image: "/images/configurator/oil/oil1_oak2.jpg", alt: "Lakier bezbarwny", parentWoodId: 2 },
  { id: 7, name: "Lakier orzech", image: "/images/configurator/oil/oil2_oak2.jpg", alt: "Lakier orzech", parentWoodId: 2 },
  { id: 8, name: "Lakier wenge", image: "/images/configurator/oil/oil3_oak2.jpg", alt: "Lakier wenge", parentWoodId: 2 },
  { id: 9, name: "Olej bielony", image: "/images/configurator/oil/oil4_oak2.jpg", alt: "Olej bielony", parentWoodId: 2 },
  { id: 10, name: "Olej popiel", image: "/images/configurator/oil/oil5_oak2.jpg", alt: "Olej popiel", parentWoodId: 2 },
];
