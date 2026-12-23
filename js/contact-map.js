// ===== 联系页地图模块：高德地图 JS API（按需加载） =====
// 仅当 AMAP_CONFIG.key 为真实 Key（非占位）时才动态加载高德脚本，
// 避免占位 Key 时无谓加载外部脚本（其注入的样式可能影响页眉等全局元素）。
// 坐标默认为上海市（与联系地址一致），可在下方 CENTER 处修改。
(function () {
  var cfg = window.AMAP_CONFIG || {};
  var CENTER = [113.661877, 22.913302];
  var MARKER_TITLE = "BDzipper";

  function showFallback(container, msg) {
    container.innerHTML = '<div class="amap-fallback">' + msg + "</div>";
  }

  function initMap() {
    var container = document.getElementById("amapContainer");
    if (!container) return;
    if (typeof AMap === "undefined") {
      showFallback(container, "地图加载失败：请检查高德地图 Key。");
      return;
    }
    var map = new AMap.Map(container, {
      zoom: 13,
      center: CENTER,
      viewMode: "2D",
      resizeEnable: true
    });
    var marker = new AMap.Marker({ position: CENTER, title: MARKER_TITLE });
    map.add(marker);
    var info = new AMap.InfoWindow({
      content: '<div style="padding:6px 8px;white-space:nowrap;">BDzipper</div>',
      offset: new AMap.Pixel(0, -32)
    });
    marker.on("click", function () { info.open(map, CENTER); });
  }

  function loadAmap() {
    window._AMapSecurityConfig = { securityJsCode: cfg.securityJsCode || "" };
    var s = document.createElement("script");
    s.src = "https://webapi.amap.com/maps?v=2.0&key=" + encodeURIComponent(cfg.key);
    s.onload = initMap;
    s.onerror = function () {
      var c = document.getElementById("amapContainer");
      if (c) showFallback(c, "地图加载失败：请检查网络与高德地图 Key。");
    };
    document.head.appendChild(s);
  }

  function start() {
    var container = document.getElementById("amapContainer");
    if (!container) return;
    var key = (cfg.key || "").trim();
    if (key && key !== "YOUR_AMAP_KEY") {
      loadAmap();
    } else {
      showFallback(container, "地图占位：请在 contact.html 中配置高德地图 Key。");
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
