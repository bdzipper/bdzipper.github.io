// ===== 波点过渡蒙版（A 区下半部分的 1/3） =====
// 用于 index 首屏（.hero）与 about / contact 页首屏（.page-hero）：
// .hero-zone-media（A 区，0–20%）为去色实物图片背景，B 区（20–40%）
// 为纯色背景；波点蒙版位于 A 区下半部分的 1/3（约 13.3%–20%），
// 置于图片之上：
// - 波点直径自上而下 1px → 4px；
// - 以波点边界为基准，行距（上下相邻波点边缘间隙）与行内间距
//   （左右相邻波点边缘间隙）相同，均为 1.5px，故波点越大、排列间距越大；
// - 波点颜色取 B 区原本的背景色（body 贯通渐变在 B 区中段处 ≈ --night-mid）。
(function () {
  var GAP = 1.5;  // 波点边界间隙：行距 = 行内间距（px）
  var D_MIN = 1;  // 顶部波点直径（px）
  var D_MAX = 4;  // 底部波点直径（px）

  // 波点颜色：B 区原本背景色，取自 CSS 变量 --night-mid
  function dotColor() {
    try {
      var v = getComputedStyle(document.documentElement)
        .getPropertyValue("--night-mid").trim();
      if (v) return v;
    } catch (e) {}
    return "#131a2c";
  }

  function build(hero) {
    var zone = hero.querySelector(".hero-zone-media");
    if (!zone) return;
    var canvas = zone.querySelector("canvas");
    if (!canvas) return;

    var w = hero.clientWidth;
    var h = hero.getBoundingClientRect().height;
    var zoneH = h * 0.2 / 3; // A 区下半部分的 1/3（首屏约 6.67%）
    if (!w || !zoneH) return;

    var dpr = window.devicePixelRatio || 1;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(zoneH * dpr);
    canvas.style.width = w + "px";
    canvas.style.height = zoneH + "px";

    var ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, zoneH);

    // 自上而下逐行排布：直径随纵向位置 1→4px，行距恒为 GAP（以边界为基准），
    // 故行中心间距 = 相邻两行直径均值 + GAP
    var rows = [];
    var y = 0;
    while (true) {
      var d = D_MIN + (D_MAX - D_MIN) * (y / zoneH); // 直径随位置从小到大
      if (y + d > zoneH) break;                       // 末行放不下即止
      rows.push({ top: y, d: d });
      y += d + GAP;
    }
    if (!rows.length) return;

    // 整体在 B 区内垂直居中，消化末行后的剩余间隙
    var last = rows[rows.length - 1];
    var offsetY = Math.max(0, (zoneH - (last.top + last.d)) / 2);

    ctx.fillStyle = dotColor();
    for (var i = 0; i < rows.length; i++) {
      var row = rows[i];
      var dRow = row.d;
      var pitch = dRow + GAP;       // 行内间距 = 直径 + 边界间隙
      var count = Math.ceil(w / pitch) + 1;
      var startX = (w - count * pitch) / 2; // 逐行水平居中
      var cy = row.top + dRow / 2 + offsetY;

      ctx.beginPath();
      for (var k = 0; k < count; k++) {
        var cx = startX + k * pitch + pitch / 2;
        ctx.moveTo(cx + dRow / 2, cy);
        ctx.arc(cx, cy, dRow / 2, 0, Math.PI * 2);
      }
      ctx.fill();
    }
  }

  function init() {
    var heroes = document.querySelectorAll(".hero, .page-hero");
    Array.prototype.forEach.call(heroes, build);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  // 窗口尺寸变化后重绘，保持波点分布与首屏尺寸匹配
  var timer = null;
  window.addEventListener("resize", function () {
    if (timer) clearTimeout(timer);
    timer = setTimeout(init, 200);
  });
})();
