(function (global) {
  "use strict";
  global.IHSANKU = global.IHSANKU || {};
  var esc = global.IHSANKU.escapeHtml;

  function ensureContainer() {
    var el = document.getElementById("ihsanku-toast-container");
    if (!el) {
      el = document.createElement("div");
      el.id = "ihsanku-toast-container";
      el.className = "fixed bottom-20 lg:bottom-6 right-4 left-4 sm:left-auto sm:w-96 z-50 flex flex-col gap-2 pointer-events-none no-print";
      document.body.appendChild(el);
    }
    return el;
  }

  function toast(message, type) {
    type = type || "success";
    var wrap = ensureContainer();
    var colorMap = {
      success: "bg-emerald-900 text-white border-emerald-700",
      error: "bg-rose-900 text-white border-rose-700",
      warning: "bg-amber-900 text-white border-amber-700",
      info: "bg-slate-900 text-white border-slate-700"
    };
    var cls = colorMap[type] || colorMap.info;
    var node = document.createElement("div");
    node.className = "pointer-events-auto toast-enter flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-sm shadow-lg " + cls;
    node.innerHTML =
      '<span>' + esc(message) + '</span>' +
      '<button type="button" class="text-white/70 hover:text-white text-xs font-semibold shrink-0" aria-label="Tutup">Tutup</button>';
    node.querySelector("button").addEventListener("click", function () {
      node.remove();
    });
    wrap.appendChild(node);
    setTimeout(function () {
      if (node.parentNode) node.remove();
    }, 3400);
  }

  global.IHSANKU.toast = toast;
})(window);
