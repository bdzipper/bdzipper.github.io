// ===== 副图悬停切换 =====
// 对所有带 data-hover-src 的 <img> 启用：
// 鼠标移入 → 切换为副图（淡出→换源→淡入），并略微放大；
// 鼠标移出 → 还原原图并复位。
// 副图路径写在 HTML 的 data-hover-src 属性中，可直接编辑（规则 2）。
(function () {
  function init() {
    var imgs = document.querySelectorAll('img[data-hover-src]');
    Array.prototype.forEach.call(imgs, function (img) {
      if (img.getAttribute('data-hover-bound')) return;
      img.setAttribute('data-hover-bound', '1');

      var original = img.getAttribute('src');
      var altSrc = img.getAttribute('data-hover-src');
      if (!original || !altSrc || altSrc === original) return;

      // 预载副图，避免首次切换闪烁
      var pre = new Image();
      pre.src = altSrc;

      var FADE_MS = 200; // 与 CSS opacity 过渡时长一致
      var token = 0;

      function swap(toAlt) {
        var t = ++token;
        img.classList.add('img-swap--out');
        window.setTimeout(function () {
          if (t !== token) return; // 已被新的悬停/移出动作取代
          img.setAttribute('src', toAlt ? altSrc : original);
          img.classList.remove('img-swap--out');
        }, FADE_MS);
      }

      img.addEventListener('mouseenter', function () {
        img.classList.add('is-hover');
        swap(true);
      });
      img.addEventListener('mouseleave', function () {
        swap(false);
        img.classList.remove('is-hover');
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
