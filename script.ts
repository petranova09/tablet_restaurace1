import { MenuData, menuData } from './data'; 

/** 
* ABSTRAKTNÍ BÁZOVÁ TŘÍDA 
* Slouží jako šablona pro všechny položky v menu. 
* Nelze z ní vytvořit objekt (proto abstract). 
*/ 
abstract class MenuItem { 
// protected znamená, že k datům můžou i potomci, ale zvenku jsou schovaná (zapouzdření) 
constructor(protected name: string, protected basePrice: number) { 
// Jednoduchá validace dat 
if (name === "") throw new Error("Položka musí mít název!"); 
if (basePrice <= 0) throw new Error("Cena musí být kladné číslo!"); 
} 

// Tyto metody musí každý potomek povinně implementovat po svém 
public abstract getPrice(): number; 
public abstract getInfo(): string; 
} 

/** 
* TŘÍDA PRO JÍDLO A POLÉVKY 
* Dědí z MenuItem a přidává logiku obědových slev. 
*/ 
class Food extends MenuItem { 
constructor(name: string, price: number, private isLunch: boolean) { 
super(name, price); // Voláme konstruktor rodiče 
} 

// Výpočet ceny: Pokud je to oběd, dáváme automaticky slevu 10 % 
public getPrice(): number { 
return this.isLunch ? this.basePrice * 0.9 : this.basePrice; 
} 

public getInfo(): string { 
const prefix = this.basePrice < 70 ? " Polévka" : " Jídlo"; 
return `${prefix}: ${this.name}`; 
} 
} 

/** 
* TŘÍDA PRO NÁPOJE A APERITIVY 
* Dědí z MenuItem a řeší příplatky za objem. 
*/ 
class Drink extends MenuItem { 
constructor(name: string, price: number, private volume: number) { 
super(name, price); 
} 

// Výpočet ceny: Velké nápoje nad 0.4l mají příplatek 5 Kč (např. ekologie/kelímek) 
public getPrice(): number { 
return this.volume > 0.4 ? this.basePrice + 5 : this.basePrice; 
} 

public getInfo(): string { 
const prefix = this.name.includes("Aperol") || this.name.includes("Gin") ? " Drink" : " Pití"; 
return `${prefix}: ${this.name} (${this.volume}l)`; 
} 
} 

/** 
* POMOCNÁ TŘÍDA PRO POLOŽKU V KOŠÍKU 
* Spojuje konkrétní produkt s množstvím, které si host objednal. 
*/ 
class OrderItem { 
constructor(public item: MenuItem, public quantity: number) { 
if (quantity <= 0) throw new Error("Množství musí být aspoň 1 ks!"); 
} 

// Pomocná metoda pro výpočet ceny za více kusů 
public getSubtotal(): number { 
return this.item.getPrice() * this.quantity; 
} 
} 

/** 
* TŘÍDA PRO PLATBY 
* Ukázka další abstrakce - je jedno, jak platíme, hlavně že metoda pay() existuje. 
*/ 
abstract class Payment { 
constructor(protected amount: number) {} 
public abstract pay(): void; 
} 

class CashPayment extends Payment { 
public pay(): void { 
console.log(`>>> HOTOVOSTNÍ PLATBA: Přijato ${this.amount.toFixed(2)} Kč`); 
} 
} 

class CardPayment extends Payment { 
public pay(): void { 
console.log(`>>> PLATBA KARTOU: Autorizováno ${this.amount.toFixed(2)} Kč`); 
} 
} 

/** 
* TŘÍDA PRO CELOU OBJEDNÁVKU 
* Spravuje seznam položek a umí vypsat účtenku. 
*/ 
class Order { 
private list: OrderItem[] = []; 

// Metoda pro přidání věci do objednávky 
public add(item: MenuItem, count: number): void { 
this.list.push(new OrderItem(item, count)); 
} 

// Sečte ceny všech položek v seznamu 
public getTotal(): number { 
return this.list.reduce((sum, current) => sum + current.getSubtotal(), 0); 
} 

// Vypíše přehledně celou objednávku do konzole 
public show(): void { 
console.log("\n=============================="); 
console.log(" HOSTINEC NA HUSE "); 
console.log("=============================="); 
this.list.forEach(i => { 
console.log(`${i.item.getInfo()}`); 
console.log(` ${i.quantity} ks x ${i.item.getPrice().toFixed(2)} Kč = ${i.getSubtotal().toFixed(2)} Kč`); 
}); 
console.log("------------------------------"); 
console.log(`CELKEM K ÚHRADĚ: ${this.getTotal().toFixed(2)} Kč`); 
console.log("==============================\n"); 
} 
} 

// ========================================================= 
// SPUŠTĚNÍ A TESTOVÁNÍ (Oživování dat) 
// ========================================================= 

// Tomuto se říká "mapování" nebo "oživení" dat. 
// 1. Převedeme surová data z data.ts na skutečné objekty našich tříd 
const menu: MenuItem[] = menuData.map(d => { 
  // Pokud je to klasické jídlo nebo polévka, vytvoříme instanci třídy Food
  if (d.type === "food" || d.type === "polevka") {
    return new Food(d.name, d.price, d.isLunch); 
  }
  
  // Zde TypeScript už stoprocentně ví, že zbylé typy (drink, aperitiv, kava) mají vlastnost 'volume'
  return new Drink(d.name, d.price, d.volume); 
});

// 2. Vytvoříme ukázkovou objednávku 
const mojeObjednavka = new Order(); 

// Přidáme náhodné věci z menu (indexy odpovídají pořadí v data.ts) 
mojeObjednavka.add(menu[0], 2); // 2x Hovězí vývar 
mojeObjednavka.add(menu[5], 1); // 1x Svíčková 
mojeObjednavka.add(menu[25], 2); // 2x Aperol Spritz 
mojeObjednavka.add(menu[42], 1); // 1x Cappuccino 

// 3. Zobrazíme výsledek v konzoli 
mojeObjednavka.show(); 

// 4. Provedeme platbu 
const platba = new CardPayment(mojeObjednavka.getTotal()); 
platba.pay();
