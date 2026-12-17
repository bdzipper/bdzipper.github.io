// ===== 第三模块：多图轮播（不同尺寸拼接 + 左右按钮 + 自动轮播） =====
// 数据由各页面内联 window.GALLERY_CONFIG 提供：
//   images: 显式设置的图片（可编辑，上限 max）
//   pool:   产品页面图片池（不满 max 时随机补足）
//   max:    上限，默认 20
(function () {
  var cfg = window.GALLERY_CONFIG;
  var track = document.getElementById("galleryTrack");
  if (!cfg || !track) return;

  var max = cfg.max || 20;
  var images = (cfg.images || []).slice(0, max);
  var pool = cfg.pool || [];

  // 不满 max 则随机从产品图池补足
  while (images.length < max && pool.length) {
    images.push(pool[Math.floor(Math.random() * pool.length)]);
  }

  // 尺寸循环（不同尺寸拼接）
  var sizes = ["lg", "md", "sm", "md", "lg", "sm", "md"];

  // 副图映射：按文件名映射，路径前缀随原 src 自动保留（兼容 ../pictures/）
  var ALT_MAP = {
    "metal-zipper.jpg": "resin-zipper.jpg",
    "resin-zipper.jpg": "nylon-zipper.jpg",
    "nylon-zipper.jpg": "hardware.jpg",
    "hardware.jpg": "metal-zipper.jpg",
    "quality.jpg": "metal-zipper.jpg",
    "sales.jpg": "service.jpg",
    "service.jpg": "sales.jpg"
  };
  function altFor(src) {
    var slash = src.lastIndexOf('/');
    var name = slash >= 0 ? src.substring(slash + 1) : src;
    var prefix = slash >= 0 ? src.substring(0, slash + 1) : "";
    var alt = ALT_MAP[name] || "metal-zipper.jpg";
    return prefix + alt;
  }

  images.forEach(function (src, i) {
    var tile = document.createElement("div");
    tile.className = "gallery-tile gallery-tile--" + sizes[i % sizes.length];
    var img = document.createElement("img");
    img.src = src;
    img.alt = "";
    img.loading = "lazy";
    img.setAttribute("data-hover-src", altFor(src));
    tile.appendChild(img);
    track.appendChild(tile);
  });

  var viewport = track.parentElement;
  var offset = 0;
  var timer = null;
  var INTERVAL = 4000;

  function maxOffset() {
    return Math.max(0, track.scrollWidth - viewport.clientWidth);
  }
  function step() {
    return viewport.clientWidth * 0.85;
  }
  function render() {
    track.style.transform = "translateX(" + (-offset) + "px)";
  }
  function next() {
    var mo = maxOffset();
    if (offset >= mo - 1) offset = 0; // 到达末尾循环回首
    else offset = Math.min(offset + step(), mo);
    render();
  }
  function prev() {
    var mo = maxOffset();
    if (offset <= 1) offset = mo;
    else offset = Math.max(offset - step(), 0);
    render();
  }
  function startAuto() { stopAuto(); timer = setInterval(next, INTERVAL); }
  function stopAuto() { if (timer) { clearInterval(timer); timer = null; } }

  var nextBtn = document.getElementById("galleryNext");
  var prevBtn = document.getElementById("galleryPrev");
  if (nextBtn) nextBtn.addEventListener("click", function () { next(); startAuto(); });
  if (prevBtn) prevBtn.addEventListener("click", function () { prev(); startAuto(); });

  // 悬停暂停自动轮播
  viewport.addEventListener("mouseenter", stopAuto);
  viewport.addEventListener("mouseleave", startAuto);

  window.addEventListener("resize", function () {
    if (offset > maxOffset()) offset = maxOffset();
    render();
  });

  // 初始化
  offset = 0;
  render();
  startAuto();
})();
