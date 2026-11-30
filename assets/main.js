/* 星光 · 交互脚本：主题切换 + 阅读进度 */
(function () {
  "use strict";

  var root = document.documentElement;

  /* 主题切换 */
  var toggle = document.getElementById("theme-toggle");
  if (toggle) {
    toggle.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      toggle.setAttribute(
        "aria-label",
        next === "dark" ? "切换到浅色模式" : "切换到深色模式"
      );
      try {
        localStorage.setItem("theme", next);
      } catch (e) {
        /* 隐私模式下忽略 */
      }
    });
  }

  /* 阅读进度条（仅文章页有 #progress-bar） */
  var bar = document.getElementById("progress-bar");
  if (bar) {
    var update = function () {
      var el = document.documentElement;
      var max = el.scrollHeight - el.clientHeight;
      var ratio = max > 0 ? el.scrollTop / max : 0;
      bar.style.width = (Math.min(1, Math.max(0, ratio)) * 100).toFixed(2) + "%";
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
  }
})();
