export type MenuData =
  | {
      type: "food";
      name: string;
      price: number;
      isLunch: boolean;
    }
  | {
      type: "drink";
      name: string;
      price: number;
      volume: number;
    };

export const menuData: MenuData[] = [
  { type: "food", name: "Svíčková", price: 189, isLunch: true },
  { type: "food", name: "Řízek s bramborem", price: 175, isLunch: true },
  { type: "food", name: "Cheeseburger", price: 159, isLunch: false },
  { type: "drink", name: "Kola", price: 45, volume: 0.5 },
  { type: "drink", name: "Pivo", price: 55, volume: 0.5 },
  { type: "drink", name: "Džus", price: 49, volume: 0.3 },
];