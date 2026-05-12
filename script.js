import { menuData } from './data';
// =========================================
// ABSTRAKTNÍ TŘÍDY A POTOMCI (script.ts)
// =========================================
/**
 * Abstraktní bázová třída pro všechny položky v menu.
 * Ukazuje využití abstrakce a zapouzdření (protected).
 */
class MenuItem {
    name;
    basePrice;
    constructor(name, basePrice) {
        // Validace dat při vytváření instance
        if (!name || name.trim().length === 0) {
            throw new Error("Název nesmí být prázdný.");
        }
        if (basePrice <= 0) {
            throw new Error("Cena musí být větší než 0.");
        }
        this.name = name;
        this.basePrice = basePrice;
    }
    getName() {
        return this.name;
    }
}
/**
 * Konkrétní potomek pro Jídlo.
 */
class Food extends MenuItem {
    isLunch;
    constructor(name, basePrice, isLunch) {
        super(name, basePrice);
        this.isLunch = isLunch;
    }
    /**
     * Specifická implementace výpočtu ceny (polymorfismus).
     * Obědová menu mají 10% slevu.
     */
    getPrice() {
        return this.isLunch ? this.basePrice * 0.9 : this.basePrice;
    }
    isLunchMenu() {
        return this.isLunch;
    }
    getInfo() {
        return ` Jídlo: ${this.name} ${this.isLunch ? '(Obědové menu)' : ''}`;
    }
}
/**
 * Konkrétní potomek pro Nápoj.
 */
class Drink extends MenuItem {
    volume;
    constructor(name, basePrice, volume) {
        super(name, basePrice);
        // Validace specifická pro nápoj
        if (volume <= 0) {
            throw new Error("Objem musí být větší než 0.");
        }
        this.volume = volume;
    }
    /**
     * Specifická implementace výpočtu ceny (polymorfismus).
     * Nápoje nad 0.4l mají ekologický příplatek za kelímek 5 Kč.
     */
    getPrice() {
        return this.volume > 0.4 ? this.basePrice + 5 : this.basePrice;
    }
    getInfo() {
        return ` Nápoj: ${this.name} (${this.volume}l)`;
    }
}
// =========================================
// POMOCNÉ TŘÍDY PRO OBJEDNÁVKU
// =========================================
/**
 * Třída reprezentující jednu konkrétní položku v objednávce (včetně množství).
 */
class OrderItem {
    item;
    quantity;
    constructor(item, quantity) {
        if (quantity <= 0) {
            throw new Error("Množství musí být větší než 0.");
        }
        this.item = item;
        this.quantity = quantity;
    }
    getTotalPrice() {
        return this.item.getPrice() * this.quantity;
    }
    getItem() {
        return this.item;
    }
    getQuantity() {
        return this.quantity;
    }
}
// --- PLATBY ---
class Payment {
    amount;
    constructor(amount) {
        if (amount <= 0) {
            throw new Error("Částka k platbě musí být větší než 0.");
        }
        this.amount = amount;
    }
}
class CashPayment extends Payment {
    processPayment() {
        return ` Platba hotově přijata: ${this.amount.toFixed(2)} Kč`;
    }
}
class CardPayment extends Payment {
    processPayment() {
        return ` Platba kartou akceptována: ${this.amount.toFixed(2)} Kč`;
    }
}
/**
 * Třída pro celkovou objednávku. Shromažďuje položky a řeší platbu.
 */
class Order {
    items = [];
    payment = null;
    addItem(item) {
        this.items.push(item);
    }
    getTotalPrice() {
        return this.items.reduce((sum, i) => sum + i.getTotalPrice(), 0);
    }
    setPayment(payment) {
        this.payment = payment;
    }
    printOrder() {
        console.log("\n===== NOVÁ OBJEDNÁVKA =====");
        for (const item of this.items) {
            console.log(`- ${item.getItem().getInfo()} | ${item.getQuantity()}x | Cena: ${item.getTotalPrice().toFixed(2)} Kč`);
        }
        console.log("---------------------------");
        console.log(`CELKEM K ÚHRADĚ: ${this.getTotalPrice().toFixed(2)} Kč`);
        if (this.payment) {
            console.log(this.payment.processPayment());
        }
        else {
            console.log(" Objednávka zatím nebyla zaplacena.");
        }
    }
    getItems() {
        return this.items;
    }
}
// =========================================
// OŽIVENÍ DAT A TESTOVÁNÍ V KONZOLI
// =========================================
// 1. Zpracování dat z číselníku (oživení objektů)
const menuItems = [];
for (const data of menuData) {
    if (data.type === "food") {
        menuItems.push(new Food(data.name, data.price, data.isLunch));
    }
    else if (data.type === "drink") {
        menuItems.push(new Drink(data.name, data.price, data.volume));
    }
}
// 2. Testování a polymorfismus v konzoli
console.log("===== TEST POLYMORFISMU: VÝPIS MENU =====");
// Procházíme pole mixu instancí (Food i Drink) a voláme stejné metody
for (const item of menuItems) {
    console.log(`${item.getInfo()} => Vypočtená cena: ${item.getPrice().toFixed(2)} Kč`);
}
// 3. Vytvoření a testování objednávek
const order1 = new Order();
order1.addItem(new OrderItem(menuItems[0], 2)); // 2x Svíčková
order1.addItem(new OrderItem(menuItems[4], 3)); // 3x Pivo
order1.setPayment(new CashPayment(order1.getTotalPrice()));
order1.printOrder();
const order2 = new Order();
order2.addItem(new OrderItem(menuItems[2], 1)); // 1x Cheeseburger
order2.addItem(new OrderItem(menuItems[3], 1)); // 1x Kola
order2.setPayment(new CardPayment(order2.getTotalPrice()));
order2.printOrder();
