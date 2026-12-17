// ===== Logo 滚动分解动画 =====
// 参考 sasaki.com：滚动时将 logo 字符拆散、平移、旋转、缩放、淡出。
(function () {
  var updaters = [];

  // 把元素内的文本逐字符包成 <span class="logo-char">
  function splitChars(el, text) {
    if (!el) return [];
    el.innerHTML = "";
    var chars = [];
    for (var i = 0; i < text.length; i++) {
      var c = text.charAt(i);
      var s = document.createElement("span");
      s.className = "logo-char";
      // 保留空格宽度
      s.textContent = c === " " ? " " : c;
      el.appendChild(s);
      chars.push(s);
    }
    return chars;
  }

  function build(logo) {
    var main = logo.querySelector(".logo-main");
    var sub = logo.querySelector(".logo-sub");
    var mainText = (main && (main.getAttribute("data-logo-main") || main.textContent) || "").trim();
    var subText = sub ? (sub.textContent || "").trim() : "";
    var mainChars = main ? splitChars(main, mainText) : [];
    var subChars = sub ? splitChars(sub, subText) : [];
    return mainChars.concat(subChars);
  }

  function initLogo(logo) {
    var chars = build(logo);
    // disperse: 随滚动分解（hero 第一模块，默认）
    // assemble: 随滚动合成（页眉中间标题，与 hero 联动反向）
    var assemble = (logo.getAttribute("data-anim") || "disperse") === "assemble";
    var mainEl = logo.querySelector(".logo-main");
    var mainLen = mainEl
      ? (mainEl.getAttribute("data-logo-main") || mainEl.textContent || "").trim().length
      : 0;

    function update() {
      var scrollY = window.scrollY || window.pageYOffset || 0;
      var vh = window.innerHeight || document.documentElement.clientHeight || 1;
      // 拆分/合成在滚动 75% 视口时完成
      var p = Math.min(1, Math.max(0, scrollY / (vh * 0.75)));
      var ease = p * p * (3 - 2 * p); // smoothstep，更自然

      // 联动：分解用 ease 驱动位移；合成用 (1-ease) 驱动位移、ease 驱动显现
      var d = assemble ? (1 - ease) : ease;
      var op = assemble ? ease : (1 - 0.6 * ease);

      // 幅度：第一模块（disperse）翻倍大幅拆分；页眉标题（assemble）保持小幅
      var TX = assemble ? 52 : 190;
      var TY = assemble ? 30 : 110;
      var ROT = assemble ? 20 : 76;
      var SC = assemble ? 0.28 : 0.9;

      var N = chars.length;
      for (var i = 0; i < N; i++) {
        var ch = chars[i];
        // 基础方向：边缘最左两字符 → 左上，最右两字符 → 右上，中间左右对称（上一级配置）
        var dirX, dirY;
        if (!assemble && mainLen >= 4) {
          if (i < 2) { dirX = -1; dirY = -1; }                              // 左上
          else if (i >= mainLen - 2 && i < mainLen) { dirX = 1; dirY = -1; } // 右上
          else { dirX = i % 2 === 0 ? 1 : -1; dirY = (i % 3) - 1; }
        } else {
          dirX = i % 2 === 0 ? 1 : -1;
          dirY = (i % 3) - 1;
        }
        var tx0 = dirX * d * TX;
        var ty0 = dirY * d * TY;
        // 角度偏移：按索引步进 12°、居中对称，相邻字符差 ≥ 10°（基准值），整体扇形更明显
        var offsetDeg = 0;
        if (!assemble && N > 1) {
          offsetDeg = (i - (N - 1) / 2) * 12;
        }
        var off = offsetDeg * Math.PI / 180;
        var cosO = Math.cos(off), sinO = Math.sin(off);
        var tx = tx0 * cosO - ty0 * sinO;          // 旋转位移向量
        var ty = tx0 * sinO + ty0 * cosO;
        var rot = dirX * d * ROT;                  // 字符自旋
        var scale = 1 - d * SC;                    // 缩小
        ch.style.transform =
          "translate(" + tx + "px," + ty + "px) rotate(" + rot + "deg) scale(" + scale + ")";
        ch.style.opacity = op;
      }
    }
    update();
    return update;
  }

  function initAll() {
    updaters = [];
    document.querySelectorAll("[data-logo]").forEach(function (logo) {
      updaters.push(initLogo(logo));
    });
  }

  function updateAll() {
    for (var i = 0; i < updaters.length; i++) updaters[i]();
  }

  window.addEventListener("scroll", updateAll, { passive: true });
  window.addEventListener("resize", updateAll);

  // 根页多语言就地切换后，副标文本变化 → 重新拆字
  document.addEventListener("langchange", initAll);

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initAll);
  } else {
    initAll();
  }
})();
