import { MenuData, menuData } from './data'; 

/** * ABSTRAKTNÍ BÁZOVÁ TŘÍDA 
*/ 
abstract class MenuItem { 
constructor(protected name: string, protected basePrice: number) { 
if (name === "") throw new Error("Položka musí mít název!"); 
if (basePrice <= 0) throw new Error("Cena musí být kladné číslo!"); 
} 

public abstract getPrice(): number; 
public abstract getInfo(): string; 
} 

/** * TŘÍDA PRO JÍDLO A POLÉVKY 
*/ 
class Food extends MenuItem { 
constructor(name: string, price: number, private isLunch: boolean) { 
super(name, price); 
} 

public getPrice(): number { 
return this.isLunch ? this.basePrice * 0.9 : this.basePrice; 
} 

public getInfo(): string { 
const prefix = this.basePrice < 70 ? " Polévka" : " Jídlo"; 
return `${prefix}: ${this.name}`; 
} 
} 

/** * TŘÍDA PRO NÁPOJE A APERITIVY 
*/ 
class Drink extends MenuItem { 
constructor(name: string, price: number, private volume: number) { 
super(name, price); 
} 

public getPrice(): number { 
return this.volume > 0.4 ? this.basePrice + 5 : this.basePrice; 
} 

public getInfo(): string { 
const prefix = this.name.includes("Aperol") || this.name.includes("Gin") ? " Drink" : " Pití"; 
return `${prefix}: ${this.name} (${this.volume}l)`; 
} 
} 

/** * POMOCNÁ TŘÍDA PRO POLOŽKU V KOŠÍKU 
*/ 
class OrderItem { 
constructor(public item: MenuItem, public quantity: number) { 
if (quantity <= 0) throw new Error("Množství musí být aspoň 1 ks!"); 
} 

public getSubtotal(): number { 
return this.item.getPrice() * this.quantity; 
} 
} 

/** * TŘÍDA PRO PLATBY 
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

/** * TŘÍDA PRO CELOU OBJEDNÁVKU 
*/ 
class Order { 
public list: OrderItem[] = []; 

public add(item: MenuItem, count: number): void { 
this.list.push(new OrderItem(item, count)); 
} 

public getTotal(): number { 
return this.list.reduce((sum, current) => sum + current.getSubtotal(), 0); 
} 

// TADY JE TVÁ METODA PRO VÝPIS ÚČTENKY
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
const menu: MenuItem[] = menuData.map(d => { 
  if (d.type === "food" || d.type === "polevka") {
    return new Food(d.name, d.price, d.isLunch); 
  }
  return new Drink(d.name, d.price, d.volume); 
});


// =========================================================
// OVLÁDÁNÍ KOŠÍKU PRO WEB
// =========================================================

const aktualniObjednavka = new Order();

const cartList = document.getElementById("cart-list") as HTMLUListElement;
const cartTotal = document.getElementById("cart-total") as HTMLSpanElement;


  // Klikání na jídla
  const kartyJidel = document.querySelectorAll(".card");

  kartyJidel.forEach((karta, index) => {

    karta.addEventListener("click", () => {

      const vybraneJidlo = menu[index];

      if (vybraneJidlo) {

        // ZJIŠTĚNÍ KOLIK KUSŮ CHCE UŽIVATEL
        const pocetText = prompt("Kolik kusů chcete přidat?", "1");

        if (!pocetText) return;

        const pocet = parseInt(pocetText);

        if (isNaN(pocet) || pocet <= 0) {
          alert("Neplatné množství!");
          return;
        }

        aktualniObjednavka.add(vybraneJidlo, pocet);

        vypisKosikNaWeb();
      }

    });

  });

  // PLATBA HOTOVĚ
  document.getElementById("btn-cash")?.addEventListener("click", () => {

    if (aktualniObjednavka.getTotal() === 0) {
      alert("Košík je prázdný!");
      return;
    }

    aktualniObjednavka.show();

    const platba = new CashPayment(
      aktualniObjednavka.getTotal()
    );

    platba.pay();

    alert(
      `Zaplaceno hotovostí: ${aktualniObjednavka
        .getTotal()
        .toFixed(2)} Kč`
    );

    vynulujKosik();

  });

  // PLATBA KARTOU
  document.getElementById("btn-card")?.addEventListener("click", () => {

    if (aktualniObjednavka.getTotal() === 0) {
      alert("Košík je prázdný!");
      return;
    }

    aktualniObjednavka.show();

    const platba = new CardPayment(
      aktualniObjednavka.getTotal()
    );

    platba.pay();

    alert(
      `Zaplaceno kartou: ${aktualniObjednavka
        .getTotal()
        .toFixed(2)} Kč`
    );

    vynulujKosik();

  });



// =========================================================
// VYKRESLENÍ KOŠÍKU
// =========================================================

function vypisKosikNaWeb() {

  cartList.innerHTML = "";

  if (aktualniObjednavka.list.length === 0) {

    cartList.innerHTML = `
      <li class="empty-cart">
        Košík je zatím prázdný.
      </li>
    `;

  }

  aktualniObjednavka.list.forEach(polozka => {

    const li = document.createElement("li");

    li.innerHTML = `
      <span>
        ${polozka.item.getInfo()} 
        (x${polozka.quantity})
      </span>

      <strong>
        ${polozka.getSubtotal().toFixed(2)} Kč
      </strong>
    `;

    cartList.appendChild(li);

  });

  cartTotal.innerText =
    `${aktualniObjednavka.getTotal().toFixed(2)} Kč`;

}

// =========================================================
// VYNULOVÁNÍ KOŠÍKU
// =========================================================

function vynulujKosik() {

  aktualniObjednavka.list = [];

  vypisKosikNaWeb();

}

