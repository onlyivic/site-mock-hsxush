// Produto: any burger via ?b=<slug> (default Irish Burger). The order itself happens on eped.
(function () {
  var menu = window.MENU;
  var burgers = menu.categories.filter(function (c) { return c.id === "burgers"; })[0].items;
  var fries = menu.categories.filter(function (c) { return c.id === "entradas"; })[0].items
    .filter(function (it) { return /Fries/.test(it.name); });

  var slug = new URLSearchParams(location.search).get("b");
  var b = burgers.filter(function (it) { return it.slug === slug; })[0] || burgers[0];

  document.title = b.name + " · The Cleaver Burgers & Beers";
  document.querySelector("[data-photo]").innerHTML = window.cleaver(b.photo, "left", b.name);
  document.querySelector("[data-name]").textContent = b.name;
  document.querySelector("[data-price]").textContent = window.brl(b.price);
  document.querySelector("[data-desc]").textContent = b.desc;

  // "Peça junto": tapping + adds the fries to the total, tapping again removes them.
  var added = {};
  document.querySelector("[data-extras]").innerHTML = fries.map(function (f, i) {
    return '<div class="extra"><div class="extra__text">' +
      '<p class="extra__name">' + f.name + '</p>' +
      '<p class="extra__desc">' + f.desc + '</p></div>' +
      '<p class="extra__price">' + window.brl(f.price) + '</p>' +
      '<button type="button" class="round-btn" data-extra="' + i + '" aria-pressed="false" aria-label="Adicionar ' + f.name + '">+</button></div>';
  }).join("");

  var qty = 1;
  var out = document.querySelector("[data-qty]");
  var minus = document.querySelector("[data-minus]");
  var btn = document.querySelector("[data-order]");
  btn.setAttribute("aria-disabled", "true"); // ordering off for the demo

  function render() {
    var total = b.price * qty;
    Object.keys(added).forEach(function (i) { if (added[i]) total += fries[i].price; });
    out.textContent = qty;
    minus.disabled = qty === 1;
    btn.textContent = "Pedir " + window.brl(total);
  }

  document.querySelector("[data-plus]").onclick = function () { qty++; render(); };
  minus.onclick = function () { if (qty > 1) { qty--; render(); } };
  document.querySelector("[data-extras]").addEventListener("click", function (e) {
    var t = e.target.closest("[data-extra]");
    if (!t) return;
    var i = t.dataset.extra;
    added[i] = !added[i];
    t.setAttribute("aria-pressed", String(added[i]));
    t.textContent = added[i] ? "✓" : "+";
    render();
  });

  render();
  requestAnimationFrame(window.fitHoles);
  window.addEventListener("load", window.fitHoles);
})();
