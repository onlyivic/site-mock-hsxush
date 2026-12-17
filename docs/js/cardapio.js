// Cardápio: chips switch the category; Burgers use the cleaver grid, the rest a price list.
(function () {
  var cats = window.MENU.categories;
  var chips = document.querySelector("[data-chips]");
  var title = document.querySelector("[data-cat-title]");
  var note = document.querySelector("[data-cat-note]");
  var box = document.querySelector("[data-cat-items]");

  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  function grid(items) {
    return '<div class="grid">' + items.map(function (it, i) {
      var side = i % 2 ? "right" : "left";
      return '<a class="item" href="produto.html?b=' + it.slug + '">' +
        window.cleaver(it.photo, side, it.name) +
        '<p class="item__name">' + esc(it.name) + '</p>' +
        '<p class="item__desc">' + esc(it.desc) + '</p>' +
        '<p class="item__price">' + window.brl(it.price) + '</p></a>';
    }).join("") + '</div>';
  }

  function list(items) {
    return '<div class="list">' + items.map(function (it) {
      return '<div class="row"><div class="row__top">' +
        '<p class="item__name">' + esc(it.name) + '</p>' +
        '<p class="item__price">' + window.brl(it.price) + '</p></div>' +
        (it.desc ? '<p class="item__desc">' + esc(it.desc) + '</p>' : "") + '</div>';
    }).join("") + '</div>';
  }

  function show(id, push) {
    var cat = cats.filter(function (c) { return c.id === id; })[0] || cats[1];
    title.textContent = cat.name;
    note.textContent = cat.note || "";
    note.hidden = !cat.note;
    box.innerHTML = cat.grid ? grid(cat.items) : list(cat.items);
    chips.querySelectorAll(".chip").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.dataset.id === cat.id));
    });
    var on = chips.querySelector('[aria-pressed="true"]');
    // Scroll only if the active chip would be hidden on the right; never slice the first chip.
    if (on && on.offsetLeft + on.offsetWidth > chips.scrollLeft + chips.clientWidth) {
      chips.scrollLeft = on.offsetLeft + on.offsetWidth - chips.clientWidth + 24;
    }
    if (push) history.replaceState(null, "", "#" + cat.id);
    requestAnimationFrame(window.fitHoles);
  }

  chips.innerHTML = cats.map(function (c) {
    return '<button type="button" class="chip" data-id="' + c.id + '" aria-pressed="false">' + c.name + '</button>';
  }).join("");
  chips.addEventListener("click", function (e) {
    var b = e.target.closest(".chip");
    if (b) show(b.dataset.id, true);
  });

  show(location.hash.slice(1) || "burgers", false);
  window.addEventListener("hashchange", function () { show(location.hash.slice(1), false); });
  window.addEventListener("load", window.fitHoles);
})();
