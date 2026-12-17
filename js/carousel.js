// Products 首屏 Banner 轮播：自动播放 + 手动控制（左右箭头、圆点、键盘）
(function () {
  var carousel = document.querySelector("[data-banner]");
  if (!carousel) return;

  var slides = Array.prototype.slice.call(
    carousel.querySelectorAll(".banner-slide")
  );
  var dotsContainer = carousel.querySelector("[data-banner-dots]");
  var prevBtn = carousel.querySelector("[data-banner-prev]");
  var nextBtn = carousel.querySelector("[data-banner-next]");
  if (!slides.length || !dotsContainer) return;

  var index = 0;
  var timer = null;
  var INTERVAL = 5000;

  // 构建圆点导航
  slides.forEach(function (_, i) {
    var dot = document.createElement("button");
    dot.type = "button";
    dot.className = "banner-dot" + (i === 0 ? " is-active" : "");
    dot.setAttribute("role", "tab");
    dot.setAttribute("aria-label", "第 " + (i + 1) + " 张");
    dot.addEventListener("click", function () {
      go(i);
      restart();
    });
    dotsContainer.appendChild(dot);
  });
  var dots = Array.prototype.slice.call(dotsContainer.children);

  function go(i) {
    index = (i + slides.length) % slides.length;
    slides.forEach(function (s, k) {
      s.classList.toggle("is-active", k === index);
    });
    dots.forEach(function (d, k) {
      d.classList.toggle("is-active", k === index);
    });
  }
  function next() { go(index + 1); }
  function prev() { go(index - 1); }
  function start() { stop(); timer = setInterval(next, INTERVAL); }
  function stop() { if (timer) { clearInterval(timer); timer = null; } }
  function restart() { stop(); start(); }

  if (prevBtn) prevBtn.addEventListener("click", function () { prev(); restart(); });
  if (nextBtn) nextBtn.addEventListener("click", function () { next(); restart(); });

  // 悬停暂停、离开继续
  carousel.addEventListener("mouseenter", stop);
  carousel.addEventListener("mouseleave", start);

  // 键盘左右切换
  carousel.setAttribute("tabindex", "0");
  carousel.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") { prev(); restart(); }
    else if (e.key === "ArrowRight") { next(); restart(); }
  });

  // 切走标签页时暂停，回来继续
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) stop(); else start();
  });

  start();
})();
