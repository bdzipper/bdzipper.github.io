// ===== 首屏背景多边形特效 =====
// 在 .hero / .page-hero（非 banner）内生成固定、无排列规律、
// 自底部中央向上 180° 辐射的小型多边形（四角星、五角星、六角形、六角星），
// 颜色与主标题一致（CSS 中以 --color-text 填充）。
(function () {
  // 多边形路径（24×24 viewBox）
  var SHAPES = [
    "M12 0 L14 9 L24 12 L14 15 L12 24 L10 15 L0 12 L10 9 Z",             // 四角星
    "M12 1 L14.6 8.8 L23 9.2 L16.3 14.6 L18.8 23 L12 18.4 L5.2 23 L7.7 14.6 L1 9.2 L9.4 8.8 Z", // 五角星
    "M12 2 L20.5 7 L20.5 17 L12 22 L3.5 17 L3.5 7 Z",                    // 六角形
    "M12 0 L15 9 L24 12 L15 15 L12 24 L9 15 L0 12 L9 9 Z"                // 菱形四角星
  ];
  var N = 18;
  var SVG_NS = "http://www.w3.org/2000/svg";

  // 固定种子伪随机：位置无规律但每次刷新一致
  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function build(hero) {
    var rect = hero.getBoundingClientRect();
    var w = rect.width, h = rect.height;
    if (!w || !h) return;

    var old = hero.querySelector(".hero-sparkle");
    if (old) old.remove();

    var cx = w / 2, cy = h;      // 底部中央为辐射原点
    var maxR = Math.min(w, h) * 0.55;
    // 各页面可通过 data-sparkle-seed 指定不同种子，令分布互不相同
    var seedAttr = hero.getAttribute("data-sparkle-seed");
    var seed = seedAttr ? parseInt(seedAttr, 10) : 20260209;
    var rnd = mulberry32(seed);

    var overlay = document.createElement("div");
    overlay.className = "hero-sparkle";
    overlay.setAttribute("aria-hidden", "true");

    for (var i = 0; i < N; i++) {
      var ang = rnd() * Math.PI;                 // 0..π（向上 180°）
      var r = (0.12 + rnd() * 0.88) * maxR;      // 距离：近→远
      var x = cx + Math.cos(ang) * r;
      var y = cy - Math.sin(ang) * r;            // 向上
      var size = 8 + rnd() * 16;                 // 8..24px
      var shape = SHAPES[Math.floor(rnd() * SHAPES.length)];
      var rot = rnd() * 360;
      var op = 0.10 + rnd() * 0.30;              // 低透明度，作为背景

      var svg = document.createElementNS(SVG_NS, "svg");
      svg.setAttribute("viewBox", "0 0 24 24");
      svg.setAttribute("width", size);
      svg.setAttribute("height", size);
      svg.style.left = (x - size / 2) + "px";
      svg.style.top = (y - size / 2) + "px";
      svg.style.transform = "rotate(" + rot + "deg)";
      svg.style.opacity = op.toFixed(2);

      var path = document.createElementNS(SVG_NS, "path");
      path.setAttribute("d", shape);
      svg.appendChild(path);
      overlay.appendChild(svg);
    }

    hero.insertBefore(overlay, hero.firstChild);
  }

  function init() {
    var heroes = document.querySelectorAll(".hero, .page-hero:not(.page-hero--banner)");
    Array.prototype.forEach.call(heroes, build);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  // 窗口尺寸变化后重建（保持辐射范围与首屏尺寸匹配）
  var t = null;
  window.addEventListener("resize", function () {
    if (t) clearTimeout(t);
    t = setTimeout(init, 200);
  });
})();
