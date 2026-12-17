// ===== 第一模块副标题 → 第二模块副标题：拆分、移动、合成动画 =====
// 边界：开始 = 第一/二模块边界（features 顶部抵达视口底部）；
//       完成 = 第二/三模块边界（features 底部抵达视口底部，即第二模块占满视口）。
// 期间：第一模块副标题拆为粒子并移向第二模块副标题字符位置（合成），
//       第二模块副标题随合成渐显，第二模块内容文字渐隐至完成时完全显性。
(function () {
  var overlay,
    particles = [],
    heroSubEl = null,
    heroSrc = [],
    cardChars = [],
    cardH3Els = [],
    cardPEls = [],
    cardImgEls = [];
  var SEPARATORS = /[\s·,，、]+/;

  // 把元素内文本逐字符包成 <span>，返回 span 数组（保留空格宽度）
  function splitChars(el, text) {
    if (!el) return [];
    el.innerHTML = "";
    var spans = [];
    for (var i = 0; i < text.length; i++) {
      var c = text.charAt(i);
      var s = document.createElement("span");
      s.className = "morph-char";
      s.textContent = c === " " ? " " : c;
      el.appendChild(s);
      spans.push(s);
    }
    return spans;
  }

  function center(rect) {
    return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
  }

  function build() {
    if (!overlay) {
      overlay = document.createElement("div");
      overlay.className = "morph-layer";
      document.body.appendChild(overlay);
    }
    overlay.innerHTML = "";
    particles = [];
    heroSrc = [];
    cardChars = [];
    cardH3Els = [];
    cardPEls = [];
    cardImgEls = [];

    // 1) 拆分第一模块副标题（就地保留全部字符以维持布局与测量），
    //    仅取非分隔符字符作为粒子源。
    heroSubEl = document.querySelector(".hero-subtitle");
    if (heroSubEl) {
      var text = heroSubEl.textContent.trim();
      var all = splitChars(heroSubEl, text);
      for (var i = 0; i < text.length; i++) {
        var ch = text.charAt(i);
        if (!SEPARATORS.test(ch)) heroSrc.push({ span: all[i], ch: ch });
      }
    }

    // 2) 拆分第二模块三个副标题，按顺序收集字符（合成目标）
    cardH3Els = Array.prototype.slice.call(
      document.querySelectorAll("#features .card h3")
    );
    cardH3Els.forEach(function (h3) {
      var t = h3.textContent.trim();
      var sp = splitChars(h3, t);
      for (var j = 0; j < sp.length; j++) cardChars.push(sp[j]);
    });

    cardPEls = Array.prototype.slice.call(
      document.querySelectorAll("#features .card p")
    );
    cardImgEls = Array.prototype.slice.call(
      document.querySelectorAll("#features .card .card-img")
    );

    // 3) 建立 1:1 映射，生成粒子
    var n = Math.min(heroSrc.length, cardChars.length);
    for (var m = 0; m < n; m++) {
      var p = document.createElement("span");
      p.className = "morph-particle";
      p.textContent = heroSrc[m].ch;
      overlay.appendChild(p);
      particles.push({
        el: p,
        src: heroSrc[m].span,
        tgt: cardChars[m]
      });
    }
  }

  function update() {
    if (!heroSubEl || particles.length === 0) return;
    var feats = document.getElementById("features");
    if (!feats) return;
    var rect = feats.getBoundingClientRect();
    var vh = window.innerHeight || document.documentElement.clientHeight || 1;
    var h = rect.height || 1;
    // p：features 顶部在视口底部时为 0；features 底部在视口底部时为 1
    var rawP = (vh - rect.top) / h;
    var p = rawP < 0 ? 0 : rawP > 1 ? 1 : rawP;
    // 内容渐隐进度：随 features 进入渐显，至窗口完全越过第一/二模块
    // 分界线（features 顶部抵达视口顶部，rect.top = 0）时达到 1 完全显现。
    // 不依赖区块高度，适配加大的第二模块范围。
    var contentP = Math.max(0, Math.min(1, (vh - rect.top) / vh));

    // 第一模块副标题：进入移动期即隐藏（由粒子接管）
    heroSubEl.style.opacity = rawP > 0 ? "0" : "1";

    // 隐藏原有的第二模块三个副标题（由合成粒子代替，h3 仅提供目标位置）
    for (var i = 0; i < cardH3Els.length; i++) cardH3Els[i].style.opacity = "0";

    // 第二模块内容文字与图片：移动期间保持渐隐，越过 1/2 分界线时完全显现
    for (var j = 0; j < cardPEls.length; j++) cardPEls[j].style.opacity = String(contentP);
    for (var n = 0; n < cardImgEls.length; n++) cardImgEls[n].style.opacity = String(contentP);

    // 粒子：rawP>0 时可见，由源位移向目标位；到达后停留为目标副标题（不消失）
    if (rawP > 0) {
      for (var m = 0; m < particles.length; m++) {
        var pt = particles[m];
        var s = center(pt.src.getBoundingClientRect());
        var t = center(pt.tgt.getBoundingClientRect());
        var x = s.x + (t.x - s.x) * p;
        var y = s.y + (t.y - s.y) * p;
        // 拆分感：旋转 + 轻微缩放，用 sin 曲线使两端(p=0,p=1)归零、途中峰值
        var swing = Math.sin(p * Math.PI);
        var rot = (m % 2 === 0 ? 1 : -1) * swing * 30;
        var sc = 1 - swing * 0.15;
        pt.el.style.transform =
          "translate(" + x + "px," + y + "px) translate(-50%,-50%) rotate(" +
          rot + "deg) scale(" + sc + ")";
        // 移除分解时的渐隐：粒子在移动期间及完成后均保持完全显性
        pt.el.style.opacity = "1";
      }
    } else {
      for (var k = 0; k < particles.length; k++) particles[k].el.style.opacity = "0";
    }
  }

  function init() {
    build();
    update();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", function () {
    build();
    update();
  });
  // 根页多语言切换后文本变化 → 重建
  document.addEventListener("langchange", function () {
    build();
    update();
  });
})();
