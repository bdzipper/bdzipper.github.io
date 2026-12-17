// 记住用户手动选择的语言（供根目录检测/渲染沿用）
(function () {
  document.querySelectorAll(".lang-btn[hreflang], .lang-btn[data-lang]").forEach(function (el) {
    el.addEventListener("click", function () {
      var lang = el.getAttribute("hreflang") || el.getAttribute("data-lang");
      if (lang) {
        try { localStorage.setItem("lang", lang); } catch (e) {}
      }
    });
  });
})();

// 移动端导航切换
(function () {
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".nav");

  if (!toggle || !nav) return;

  toggle.addEventListener("click", function () {
    var isOpen = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });

  nav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
})();

// 底部导航「顶部」按钮：可靠置顶。
// 吸顶页眉锚点(#top)在已向下滚动时仍被视为"已在视口顶部"，不会回到 y=0，
// 故改用 scrollTo 强制回到文档绝对顶部，覆盖默认锚点跳转。
(function () {
  document.querySelectorAll('.bottom-nav-btn[href="#top"]').forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
    });
  });
})();
