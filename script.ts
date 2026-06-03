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
public list: OrderItem[] = []; 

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


// ========================================================= 
// OVLÁDÁNÍ KOŠÍKU PRO WEB
// ========================================================= 

// 1. Vytvoříme prázdnou objednávku (na začátku je čistá, 0 Kč, nikde nic není)
const aktualniObjednavka = new Order();

// 2. Najdeme prvky na stránce, kam budeme později vypisovat
const cartList = document.getElementById("cart-list")!;
const cartTotal = document.getElementById("cart-total")!;

(window as any).pridejDoKosiku = function(index: number) {
  const vybraneJidlo = menu[index]; 

  if (vybraneJidlo) {
    aktualniObjednavka.add(vybraneJidlo, 1);
    vypisKosikNaWeb();
  }
}

// 3. Počkáme, až se načte web, a propojíme klikání
document.addEventListener("DOMContentLoaded", () => {
  
  // Najdeme všechny karty `.card` na stránce (přesně v tom pořadí, jak jdou v HTML za sebou)
  const kartyJidel = document.querySelectorAll(".card");

  // Projdeme kartu po kartě. JavaScript nám k tomu dá automaticky i pořadové číslo (index)
  kartyJidel.forEach((karta, index) => {
    
    // Každé kartě nasadíme ucho, které poslouchá na kliknutí
    karta.addEventListener("click", () => {
      
      // Když uživatel klikne, vezmeme jídlo ze stejné pozice v našem programovém poli 'menu'
      const vybraneJidlo = menu[index]; 

      if (vybraneJidlo) {
        // Teprve TEĎ, když uživatel SÁM kliknul, přidáme 1 ks do objednávky
        aktualniObjednavka.add(vybraneJidlo, 1);
        
        // Vypíšeme aktuální stav košíku na obrazovku
        vypisKosikNaWeb();
      }
    });
  });

  // OVLÁDÁNÍ PLATBY HOTOVOSTÍ
  document.getElementById("btn-cash")?.addEventListener("click", () => {
    if (aktualniObjednavka.getTotal() === 0) return alert("Košík je prázdný!");
    
    const platba = new CashPayment(aktualniObjednavka.getTotal());
    platba.pay(); // Zápis do konzole
    
    alert(`Zaplaceno hotovostí: ${aktualniObjednavka.getTotal().toFixed(2)} Kč.`);
    vynulujKosik();
  });

  // OVLÁDÁNÍ PLATBY KARTOU
  document.getElementById("btn-card")?.addEventListener("click", () => {
    if (aktualniObjednavka.getTotal() === 0) return alert("Košík je prázdný!");
    
    const platba = new CardPayment(aktualniObjednavka.getTotal());
    platba.pay(); // Zápis do konzole
    
    alert(`Zaplaceno kartou: ${aktualniObjednavka.getTotal().toFixed(2)} Kč.`);
    vynulujKosik();
  });
});



// Pomocná funkce, která vezme to, co uživatel naklikal, a vykreslí to do košíku
function vypisKosikNaWeb() {
  cartList.innerHTML = ""; // Vyčistíme starý text v košíku

  // Vezmeme položky, co uživatel naklikal, a uděláme z nich řádky v HTML
  aktualniObjednavka.list.forEach(polozka => {
    const li = document.createElement("li");
    li.innerHTML = `
      <span>${polozka.item.getInfo()} (x${polozka.quantity})</span>
      <strong>${polozka.getSubtotal().toFixed(2)} Kč</strong>
    `;
    cartList.appendChild(li);
  });

  // Přepíšeme celkovou částku na webu
  cartTotal.innerText = `${aktualniObjednavka.getTotal().toFixed(2)} Kč`;
}

// Funkce, která po úspěšném zaplacení vyprázdní košík pro dalšího zákazníka
function vynulujKosik() {
  aktualniObjednavka.list = [];
  vypisKosikNaWeb();
}
