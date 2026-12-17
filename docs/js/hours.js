// Today's hours, in Brasília time, whatever the visitor's own time zone.
(function () {
  // 0 = Sunday. [open, close] in minutes after midnight.
  var WEEK = [
    [1080, 1320], // Dom 18h–22h
    [1080, 1320], // Seg
    [1080, 1320], // Ter
    [1080, 1320], // Qua
    [1080, 1380], // Qui 18h–23h
    [1080, 1410], // Sex 18h–23h30
    [1080, 1410]  // Sáb
  ];
  var DAYS = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };

  var parts = {};
  new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Sao_Paulo", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23"
  }).formatToParts(new Date()).forEach(function (p) { parts[p.type] = p.value; });

  var day = DAYS[parts.weekday];
  var now = Number(parts.hour) * 60 + Number(parts.minute);
  var hours = WEEK[day];

  function fmt(m) {
    var h = Math.floor(m / 60), min = m % 60;
    return h + "h" + (min ? String(min).padStart(2, "0") : "");
  }

  var label = now < hours[0] ? "Abre hoje" : now < hours[1] ? "Aberto agora" : "Hoje · já fechou";

  var box = document.querySelector("[data-today]");
  if (box) {
    box.querySelector("[data-today-label]").textContent = label;
    box.querySelector("[data-today-hours]").textContent = fmt(hours[0]) + " – " + fmt(hours[1]);
    box.classList.toggle("today--closed", label !== "Aberto agora");
  }

  var url = document.querySelector("[data-url]");
  if (url) url.textContent = location.href;
})();
