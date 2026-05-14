/**
 * Definice typu pro naše data. 
 * Nyní máme perfektně oddělené polévky, jídla, aperitivy, kávy i běžné nápoje.
 */
export type MenuData =
  | { type: "polevka"; name: string; price: number; isLunch: boolean }
  | { type: "food"; name: string; price: number; isLunch: boolean }
  | { type: "drink"; name: string; price: number; volume: number }
  | { type: "aperitiv"; name: string; price: number; volume: number }
  | { type: "kava"; name: string; price: number; volume: number };

/**
 * Seznam všeho, co restaurace nabízí.
 */
export const menuData: MenuData[] = [
  // --- POLÉVKY ---
  { type: "polevka", name: "Hovězí vývar s nudlemi", price: 45, isLunch: true },
  { type: "polevka", name: "Česnečka se sýrem", price: 50, isLunch: true },
  { type: "polevka", name: "Gulášová polévka", price: 65, isLunch: true },
  { type: "polevka", name: "Kulajda", price: 60, isLunch: true },
  { type: "polevka", name: "Rajská polévka", price: 45, isLunch: true },

  // --- HLAVNÍ JÍDLA ---
  { type: "food", name: "Svíčková na smetaně", price: 189, isLunch: true },
  { type: "food", name: "Rajská omáčka", price: 165, isLunch: true },
  { type: "food", name: "Hovězí guláš", price: 175, isLunch: true },
  { type: "food", name: "Vepřové výpečky", price: 179, isLunch: true },
  { type: "food", name: "Kuřecí řízek", price: 155, isLunch: true },
  { type: "food", name: "Smažený sýr", price: 145, isLunch: true },
  { type: "food", name: "Pečené kuřecí stehno", price: 139, isLunch: true },
  { type: "food", name: "Plněné knedlíky", price: 159, isLunch: true },
  { type: "food", name: "Segedínský guláš", price: 169, isLunch: true },
  { type: "food", name: "Čočka na kyselo", price: 125, isLunch: true },
  { type: "food", name: "Cheeseburger", price: 195, isLunch: false },
  { type: "food", name: "Bacon Burger", price: 215, isLunch: false },
  { type: "food", name: "Pizza Margherita", price: 160, isLunch: false },
  { type: "food", name: "Pizza Hawaii", price: 185, isLunch: false },
  { type: "food", name: "Těstoviny Carbonara", price: 175, isLunch: false },
  { type: "food", name: "Hovězí Steak", price: 350, isLunch: false },
  { type: "food", name: "Grilovaný losos", price: 295, isLunch: false },
  { type: "food", name: "Caesar salát", price: 185, isLunch: false },
  { type: "food", name: "Tortilla s kuřecím", price: 165, isLunch: false },
  { type: "food", name: "Smažené žampiony", price: 140, isLunch: false },

  // --- APERITIVY A KOKTEJLY ---
  { type: "aperitiv", name: "Aperol Spritz", price: 115, volume: 0.25 },
  { type: "aperitiv", name: "Gin Tonic", price: 125, volume: 0.3 },
  { type: "aperitiv", name: "Mojito", price: 135, volume: 0.3 },
  { type: "aperitiv", name: "Martini Dry", price: 85, volume: 0.1 },
  { type: "aperitiv", name: "Prosecco", price: 75, volume: 0.1 },
  { type: "aperitiv", name: "Campari", price: 90, volume: 0.1 },
  { type: "aperitiv", name: "Cuba Libre", price: 120, volume: 0.3 },
  { type: "aperitiv", name: "Margarita", price: 145, volume: 0.15 },

  // --- KÁVA ---
  { type: "kava", name: "Espresso", price: 45, volume: 0.03 },
  { type: "kava", name: "Espresso Lungo", price: 45, volume: 0.06 },
  { type: "kava", name: "Espresso Doppio", price: 65, volume: 0.06 },
  { type: "kava", name: "Cappuccino", price: 55, volume: 0.2 },
  { type: "kava", name: "Caffé Latte Macchiato", price: 65, volume: 0.3 },
  { type: "kava", name: "Flat White", price: 75, volume: 0.18 },
  { type: "kava", name: "Americano", price: 50, volume: 0.15 },
  { type: "kava", name: "Vídeňská káva", price: 60, volume: 0.2 },
  { type: "kava", name: "Alžírská káva", price: 75, volume: 0.2 },
  { type: "kava", name: "Ledové Caffé Latte", price: 70, volume: 0.3 },

  // --- BĚŽNÉ NÁPOJE ---
  { type: "drink", name: "Bílé víno", price: 55, volume: 0.2 },
  { type: "drink", name: "Červené víno", price: 55, volume: 0.2 },
  { type: "drink", name: "Kola", price: 45, volume: 0.5 },
  { type: "drink", name: "Kofola", price: 35, volume: 0.5 },
  { type: "drink", name: "Pivo 11°", price: 52, volume: 0.5 },
  { type: "drink", name: "Pivo 12°", price: 58, volume: 0.5 },
  { type: "drink", name: "Nealko pivo", price: 48, volume: 0.5 },
  { type: "drink", name: "Domácí limonáda", price: 65, volume: 0.4 },
  { type: "drink", name: "Voda neperlivá", price: 30, volume: 0.5 },
  { type: "drink", name: "Svařené víno", price: 65, volume: 0.2 },
];