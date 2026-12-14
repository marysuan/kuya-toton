(function () {
  "use strict";

  /* ---- Hand-drawn holly leaves with red berries ---- */
  function leaf(rot, len, wid) {
    var up = [], dn = [], N = 40, i, s, y;
    for (i = 0; i <= N; i++) {
      s = i / N;
      y = wid * 4 * s * (1 - s) * (1 + 0.2 * Math.cos(s * Math.PI * 10));
      up.push((s * len).toFixed(1) + " " + (-y).toFixed(1));
      dn.unshift((s * len).toFixed(1) + " " + y.toFixed(1));
    }
    return '<g transform="rotate(' + rot + ')"><polygon points="' + up.concat(dn).join(" ") +
      '" fill="#2f6b47" stroke="#1d4a31" stroke-width="1.5" stroke-linejoin="round"/>' +
      '<line x1="4" y1="0" x2="' + (len - 8) + '" y2="0" stroke="#86b894" stroke-width="1.4"/></g>';
  }
  function holly() {
    var s = '<svg viewBox="-100 -90 200 120" aria-hidden="true">';
    [[200, 82, 15], [340, 82, 15], [262, 66, 13], [158, 62, 12], [22, 62, 12]].forEach(function (l) { s += leaf(l[0], l[1], l[2]); });
    [[-10, 4], [10, 4], [0, -9]].forEach(function (b) {
      s += '<circle cx="' + b[0] + '" cy="' + b[1] + '" r="9" fill="#b3202f" stroke="#7a1424" stroke-width="1.5"/>' +
           '<circle cx="' + (b[0] - 3) + '" cy="' + (b[1] - 3) + '" r="2.4" fill="#fff" opacity=".55"/>';
    });
    return s + "</svg>";
  }
  document.querySelectorAll(".holly").forEach(function (el) { el.innerHTML = holly(); });

  /* ---- Pine branches (closing section) ---- */
  function branch() {
    var s = '<svg viewBox="0 0 300 200" aria-hidden="true"><path d="M0 10 Q150 40 295 150" stroke="#3b2417" stroke-width="5" fill="none" stroke-linecap="round"/>';
    for (var i = 0; i <= 46; i++) {
      var t = i / 46, u = 1 - t;
      var x = 2 * u * t * 150 + t * t * 295, y = u * u * 10 + 2 * u * t * 40 + t * t * 150;
      var ang = Math.atan2(60 * u + 220 * t, 300 * u + 290 * t), len = 52 - t * 28 + (i % 3) * 4;
      [-1, 1].forEach(function (d) {
        var a = ang + d * (0.85 + (i % 2) * 0.15);
        s += '<line x1="' + x.toFixed(1) + '" y1="' + y.toFixed(1) + '" x2="' + (x + len * Math.cos(a)).toFixed(1) + '" y2="' + (y + len * Math.sin(a)).toFixed(1) +
             '" stroke="' + (i % 2 ? "#2f6b47" : "#1f4d36") + '" stroke-width="3.2" stroke-linecap="round"/>';
      });
    }
    [[0.28, "#c9a45c"], [0.52, "#b3202f"], [0.76, "#c9a45c"]].forEach(function (p) {
      var t = p[0], u = 1 - t;
      s += '<circle cx="' + (2 * u * t * 150 + t * t * 295 + 8).toFixed(1) + '" cy="' + (u * u * 10 + 2 * u * t * 40 + t * t * 150 + 14).toFixed(1) + '" r="8" fill="' + p[1] + '" stroke="#f1dc9d"/>';
    });
    return s + "</svg>";
  }
  document.querySelectorAll(".branch").forEach(function (el) { el.innerHTML = branch(); });

  /* ---- Curtain: tap to open ---- */
  var curtain = document.getElementById("curtain");
  function openCurtain() {
    if (!curtain || curtain.classList.contains("open")) return;
    curtain.classList.add("open");
    document.body.classList.add("opened");
    setTimeout(function () {
      document.body.classList.remove("locked");
      curtain.classList.add("gone");
      window.scrollTo(0, 0);
    }, 2300);
  }
  if (curtain) {
    curtain.addEventListener("click", openCurtain);
    curtain.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openCurtain(); }
    });
  }

  /* ---- Reveal on scroll ---- */
  var targets = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -5% 0px" });
    targets.forEach(function (t) { io.observe(t); });
  } else {
    targets.forEach(function (t) { t.classList.add("in"); });
  }

  /* ---- Photo frames: placeholder when an image is missing ---- */
  document.querySelectorAll(".mat img").forEach(function (img) {
    function missing() { img.parentElement.classList.add("missing"); }
    if (img.complete && img.naturalWidth === 0) missing();
    img.addEventListener("error", missing);
  });

  /* ---- Copy GCash number ---- */
  var btn = document.getElementById("copyBtn"), num = document.getElementById("gnum");
  if (btn && num) {
    btn.addEventListener("click", function () {
      var text = num.textContent.trim();
      function done() { btn.textContent = "Copied ✓"; setTimeout(function () { btn.textContent = "Copy Number"; }, 2000); }
      function fallback() {
        var r = document.createRange(); r.selectNodeContents(num);
        var sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(r);
        try { document.execCommand("copy"); done(); } catch (e) {}
      }
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done, fallback);
      else fallback();
    });
  }
})();
