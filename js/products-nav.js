// Products 底部导航：自动收集页面内 .block-title（各副标题/模块标题）
// 在「顶部」与「底部」之间生成导航按钮。
// 编辑时新增 .block-title 即自动加入底部导航，无需改本脚本。
(function () {
  var nav = document.querySelector("[data-products-nav]");
  if (!nav) return;
  var slot = nav.querySelector("[data-products-nav-slot]");
  if (!slot) return;

  function rebuild() {
    slot.innerHTML = "";
    // 扫描 .block-title 与带 data-nav-subtitle 标记的标题，统一进入底部导航
    var titles = document.querySelectorAll(".block-title, [data-nav-subtitle]");
    var seen = Object.create(null);
    var count = 0;
    titles.forEach(function (t) {
      var text = String(t.textContent).trim();
      if (!text || seen[text]) return; // 去重：相同标题只取第一个
      seen[text] = true;
      if (!t.id) t.id = "products-sec-" + count; // 缺 id 则自动补，供锚点跳转
      count++;
      var btn = document.createElement("a");
      btn.className = "bottom-nav-btn"; // 复用现有底部导航按钮样式
      btn.href = "#" + t.id;
      btn.textContent = text; // 跟随当前语言文本
      slot.appendChild(btn);
    });
  }

  rebuild();
  // 语言切换后副标题文本变化，重建导航按钮文案
  document.addEventListener("langchange", rebuild);
})();
