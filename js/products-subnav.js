// ===== 页眉「产品」下拉子导航 =====
// 内容取自 content.js 中 CONTENT.productsSubtitles（与产品页 .block-title 副标题一一对应），
// 每项的 page 指向该副标题对应的子页面。
// 自动在所有页面的页眉「产品」链接下生成下拉子导航：
//   - 链接指向子页面（根目录 page，zh/en 子目录 ../page）；
//   - 当前页正是某子页面时，对应子菜单项标记为 is-current。
// 子菜单链接带 data-i18n，根目录 i18n.js 切换语言时自动更新文案；
// zh/en 静态页面无 i18n.js，初始化时按目录语言取 CONTENT.text 填充。
// 新增副标题 / 子页面的步骤见 content.js 中 productsSubtitles 注释，无需改本脚本或各页面页眉。
(function () {
  var SUB = (window.CONTENT && window.CONTENT.productsSubtitles) || [];

  function detectLang() {
    var p = window.location.pathname;
    if (/\/en\//.test(p)) return "en";
    if (/\/zh\//.test(p)) return "zh";
    var dl = document.documentElement.lang || "";
    if (dl.indexOf("zh") === 0) return "zh";
    if (dl.indexOf("en") === 0) return "en";
    try { var s = localStorage.getItem("lang"); if (s === "zh" || s === "en") return s; } catch (e) {}
    return "zh";
  }

  function isProductsPage() {
    return /products\.html(?:$|[?#])/.test(window.location.pathname);
  }
  function productsBaseUrl() {
    return /\/(zh|en)\//.test(window.location.pathname) ? "../products.html" : "products.html";
  }
  // 子页面 URL：zh/en 子目录补 ../ 前缀
  function subPageUrl(page) {
    if (!page) return null;
    return /\/(zh|en)\//.test(window.location.pathname) ? ("../" + page) : page;
  }
  // 当前页文件名（用于匹配 is-current）
  function currentPageName() {
    var m = /([^\/?#]+\.html?)(?:$|[?#])/.exec(window.location.pathname);
    return m ? m[1] : "";
  }

  function build() {
    var link = document.querySelector('.nav a[href*="products.html"]');
    if (!link) return;
    if (link.closest(".nav-item--has-sub")) return; // 已构建，避免重复

    var nav = link.closest(".nav");

    // 用容器包裹「产品」链接，作为子菜单悬停 / 定位参照
    var wrapper = document.createElement("div");
    wrapper.className = "nav-item nav-item--has-sub";
    link.parentNode.insertBefore(wrapper, link);
    wrapper.appendChild(link);

    var menu = document.createElement("div");
    menu.className = "nav-submenu";

    var lang = detectLang();
    var dict = (window.CONTENT && window.CONTENT.text && window.CONTENT.text[lang]) || {};
    var onPage = isProductsPage();
    var base = productsBaseUrl();
    var curPage = currentPageName();

    SUB.forEach(function (item) {
      var a = document.createElement("a");
      a.setAttribute("data-i18n", item.key); // 供根目录 i18n.js 切换语言时自动更新文案
      a.textContent = dict[item.key] || item.key;
      var url = subPageUrl(item.page);
      if (url) {
        a.href = url;
      } else {
        // 回退：无子页面时用产品页锚点
        a.href = onPage ? ("#" + item.id) : (base + "#" + item.id);
      }
      // 当前子页面高亮
      if (item.page && item.page === curPage) {
        a.classList.add("is-current");
        a.setAttribute("aria-current", "page");
      }
      // 移动端：点击子项后关闭已展开的导航
      a.addEventListener("click", function () {
        if (nav) nav.classList.remove("open");
        var t = document.querySelector(".nav-toggle");
        if (t) t.setAttribute("aria-expanded", "false");
      });
      menu.appendChild(a);
    });

    wrapper.appendChild(menu);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", build);
  } else {
    build();
  }
})();
