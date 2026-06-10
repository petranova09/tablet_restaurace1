const menuData = [
  { type: "polevka", name: "Hovězí vývar s nudlemi", price: 45 },
  { type: "polevka", name: "Česnečka se sýrem", price: 50 },
  { type: "polevka", name: "Gulášová polévka", price: 65 },
  { type: "polevka", name: "Kulajda", price: 60 },
  { type: "polevka", name: "Rajská polévka", price: 45 },
  { type: "food", name: "Svíčková na smetaně", price: 189 },
  { type: "food", name: "Rajská omáčka", price: 165 },
  { type: "food", name: "Hovězí guláš", price: 175 },
  { type: "food", name: "Vepřové výpečky", price: 179 },
  { type: "food", name: "Kuřecí řízek", price: 155 },
  { type: "food", name: "Smažený sýr", price: 145 },
  { type: "food", name: "Pečené kuřecí stehno", price: 139 },
  { type: "food", name: "Plněné knedlíky", price: 159 },
  { type: "food", name: "Segedínský guláš", price: 169 },
  { type: "food", name: "Čočka na kyselo", price: 125 },
  { type: "food", name: "Cheeseburger", price: 195 },
  { type: "food", name: "Bacon Burger", price: 215 },
  { type: "food", name: "Pizza Margherita", price: 160 },
  { type: "food", name: "Pizza Hawaii", price: 185 },
  { type: "food", name: "Těstoviny Carbonara", price: 175 },
  { type: "food", name: "Hovězí Steak", price: 350 },
  { type: "food", name: "Grilovaný losos", price: 295 },
  { type: "food", name: "Caesar salát", price: 185 },
  { type: "food", name: "Tortilla s kuřecím", price: 165 },
  { type: "food", name: "Smažené žampiony", price: 140 },
  { type: "aperitiv", name: "Aperol Spritz", price: 115, volume: 0.25 },
  { type: "aperitiv", name: "Gin Tonic", price: 125, volume: 0.3 },
  { type: "aperitiv", name: "Mojito", price: 135, volume: 0.3 },
  { type: "aperitiv", name: "Martini Dry", price: 85, volume: 0.1 },
  { type: "aperitiv", name: "Prosecco", price: 75, volume: 0.1 },
  { type: "aperitiv", name: "Campari", price: 90, volume: 0.1 },
  { type: "aperitiv", name: "Cuba Libre", price: 120, volume: 0.3 },
  { type: "aperitiv", name: "Margarita", price: 145, volume: 0.15 },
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

function getPrice(item) {
  if (item.type === "drink" && item.volume > 0.4) return item.price + 5;
  return item.price;
}

function getInfo(item) {
  const prefixes = { polevka: "Polévka", food: "Jídlo", aperitiv: "Aperitiv", kava: "Káva", drink: "Nápoj" };
  const prefix = prefixes[item.type] ?? "Položka";
  if (item.volume !== undefined) return prefix + ": " + item.name + " (" + item.volume + " l)";
  return prefix + ": " + item.name;
}

// =========================================================
// STAV KOŠÍKU
// =========================================================

var kosik = [];

function getTotal() {
  return kosik.reduce(function(sum, e) { return sum + getPrice(e.item) * e.quantity; }, 0);
}

function vypisKosik() {
  var cartList = document.getElementById("cart-list");
  var cartTotal = document.getElementById("cart-total");
  cartList.innerHTML = "";

  if (kosik.length === 0) {
    cartList.innerHTML = '<li class="empty-cart">Košík je zatím prázdný.</li>';
    cartTotal.innerText = "0 Kč";
    return;
  }

  kosik.forEach(function(e) {
    var li = document.createElement("li");
    li.innerHTML = "<span>" + getInfo(e.item) + " (x" + e.quantity + ")</span><strong>" + (getPrice(e.item) * e.quantity).toFixed(2) + " Kč</strong>";
    cartList.appendChild(li);
  });

  cartTotal.innerText = getTotal().toFixed(2) + " Kč";
}

// =========================================================
// ÚČTENKA – overlay
// =========================================================

function zobrazUctenku(metodaPlatby) {
  var now = new Date();
  var datum = now.toLocaleDateString("cs-CZ");
  var cas = now.toHours !== undefined ? now.toLocaleTimeString("cs-CZ") : now.toLocaleTimeString("cs-CZ");

  // Sestavení řádků účtenky
  var radky = "";
  kosik.forEach(function(e) {
    var subtotal = (getPrice(e.item) * e.quantity).toFixed(2);
    radky += '<tr><td>' + e.item.name + '</td><td>' + e.quantity + ' ks</td><td>' + getPrice(e.item).toFixed(2) + ' Kč</td><td>' + subtotal + ' Kč</td></tr>';
  });

  var overlay = document.createElement("div");
  overlay.id = "uctenka-overlay";
  overlay.innerHTML =
    '<div id="uctenka-box">' +
      '<h2>HOSTINEC NA HUSE</h2>' +
      '<p class="uctenka-podtitul">Účtenka</p>' +
      '<p class="uctenka-datum">' + datum + ' &nbsp;|&nbsp; ' + cas + '</p>' +
      '<table class="uctenka-table">' +
        '<thead><tr><th>Položka</th><th>Počet</th><th>Cena/ks</th><th>Celkem</th></tr></thead>' +
        '<tbody>' + radky + '</tbody>' +
      '</table>' +
      '<div class="uctenka-total">Celkem k úhradě: <strong>' + getTotal().toFixed(2) + ' Kč</strong></div>' +
      '<div class="uctenka-platba">Způsob platby: <strong>' + metodaPlatby + '</strong></div>' +
      '<button id="uctenka-zavrit">Zavřít účtenku</button>' +
    '</div>';

  document.body.appendChild(overlay);

  document.getElementById("uctenka-zavrit").addEventListener("click", function() {
    document.body.removeChild(overlay);
  });
}

// =========================================================
// KLIKÁNÍ NA KARTY
// =========================================================

document.querySelectorAll(".card").forEach(function(karta, index) {
  karta.addEventListener("click", function() {
    var item = menuData[index];
    if (!item) return;

    var pocetText = prompt("Kolik kusů chcete přidat?\n" + item.name + " – " + getPrice(item) + " Kč", "1");
    if (!pocetText) return;

    var pocet = parseInt(pocetText);
    if (isNaN(pocet) || pocet <= 0) {
      alert("Neplatné množství!");
      return;
    }

    kosik.push({ item: item, quantity: pocet });
    vypisKosik();
  });
});

// =========================================================
// PLATBY
// =========================================================

document.getElementById("btn-cash").addEventListener("click", function() {
  if (kosik.length === 0) { alert("Košík je prázdný!"); return; }
  zobrazUctenku("Hotově");
  kosik = [];
  vypisKosik();
});

document.getElementById("btn-card").addEventListener("click", function() {
  if (kosik.length === 0) { alert("Košík je prázdný!"); return; }
  zobrazUctenku("Kartou");
  kosik = [];
  vypisKosik();
});
