// The cleaver: the photo is the blade, a handle runs off the screen edge behind it,
// and the hang hole sits exactly on the screen edge, half visible.
// Blade shape from the agreed Figma build, in a 155 x 114 box.
// v2: the handle and hole are always drawn at their real pixel size (as on the Cardápio grid),
// even when the blade is scaled up on Produto or Início, so the handle never shrinks to a wedge.
(function () {
  var HANDLE = "M -90 0 L 22 0 C 36 8, 34 27, 15 33 L -90 25 Z";
  var BLADE = "M 0 0 L 149 0 Q 155 0, 155 6 L 155 106 Q 155 112, 149 112.5 Q 80.5 115.5, 10 112 Q 6 112, 5.6 109 Z";
  var MIRROR = "matrix(-1 0 0 1 155 0)";
  var n = 0;

  // side: "left" = handle exits left, "right" = handle exits right
  window.cleaver = function (photo, side, alt) {
    var id = "blade" + (++n);
    var flip = side === "right" ? ' transform="' + MIRROR + '"' : "";
    var fill = photo
      ? '<image href="img/burgers/' + photo + '.png" x="0" y="0" width="155" height="116" preserveAspectRatio="xMidYMid slice" clip-path="url(#' + id + ')"/>'
      : '<path d="' + BLADE + '" fill="var(--coal-2)" stroke="var(--line)"' + flip + '/>' +
        '<text x="77.5" y="64" text-anchor="middle" class="cleaver__name">' + (alt || "") + '</text>';
    return '<svg class="cleaver" data-side="' + side + '" viewBox="0 0 155 114" role="img" aria-label="' + (alt || "") + '">' +
      '<defs><clipPath id="' + id + '"><path d="' + BLADE + '"' + flip + '/></clipPath></defs>' +
      // handle + hole live in a group that fitHoles() keeps at 1 unit = 1 screen pixel
      '<g class="cleaver__grip"><path d="' + HANDLE + '" fill="var(--handle)"/>' +
      '<circle class="cleaver__hole" cy="13" r="7" fill="var(--coal)"/></g>' +
      fill +
      '</svg>';
  };

  window.fitHoles = function () {
    var vw = document.documentElement.clientWidth;
    document.querySelectorAll(".cleaver").forEach(function (svg) {
      var r = svg.getBoundingClientRect();
      if (!r.width) return;
      var s = r.width / 155;               // blade scale: px per unit
      var right = svg.dataset.side === "right";
      var edge = right ? vw - r.right : r.left; // px from blade to screen edge
      var grip = svg.querySelector(".cleaver__grip");
      grip.setAttribute("transform", right
        ? "translate(155 0) scale(" + (-1 / s) + " " + (1 / s) + ")"
        : "scale(" + (1 / s) + ")");
      grip.querySelector(".cleaver__hole").setAttribute("cx", -edge);
    });
  };
  window.addEventListener("resize", function () { window.fitHoles(); });
})();
