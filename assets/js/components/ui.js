(function (global) {
  "use strict";
  global.IHSANKU = global.IHSANKU || {};
  var esc = global.IHSANKU.escapeHtml;
  var icon = global.IHSANKU.icon;

  function statCard(opts) {
    var toneMap = {
      teal: "bg-teal-50 text-teal-700",
      emerald: "bg-emerald-50 text-emerald-700",
      amber: "bg-amber-50 text-amber-700",
      sky: "bg-sky-50 text-sky-700",
      rose: "bg-rose-50 text-rose-700",
      indigo: "bg-indigo-50 text-indigo-700",
      purple: "bg-purple-50 text-purple-700",
      slate: "bg-slate-100 text-slate-700"
    };
    var iconCls = toneMap[opts.tone || "teal"] || toneMap.teal;
    return (
      '<div class="card p-5 flex items-start justify-between gap-3 card-hover">' +
        '<div class="min-w-0">' +
          '<p class="text-xs font-semibold uppercase tracking-wide text-slate-500">' + esc(opts.label) + '</p>' +
          '<p class="mt-1.5 text-2xl font-bold text-slate-900 truncate">' + esc(opts.value) + '</p>' +
          (opts.sub ? '<p class="mt-1 text-xs text-slate-500">' + esc(opts.sub) + '</p>' : '') +
        '</div>' +
        '<div class="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ' + iconCls + '">' +
          icon(opts.icon || "sparkles", "w-5 h-5") +
        '</div>' +
      '</div>'
    );
  }

  function pageHeading(title, subtitle, rightHtml) {
    return (
      '<div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">' +
        '<div>' +
          '<h1 class="text-2xl font-bold text-slate-900 tracking-tight">' + esc(title) + '</h1>' +
          (subtitle ? '<p class="mt-1 text-sm text-slate-500">' + esc(subtitle) + '</p>' : '') +
        '</div>' +
        (rightHtml ? '<div class="flex flex-wrap items-center gap-2">' + rightHtml + '</div>' : '') +
      '</div>'
    );
  }

  function badge(text, clsOverride) {
    var cls = clsOverride || global.IHSANKU.getBadgeClass(text);
    return '<span class="' + cls + '">' + esc(text) + '</span>';
  }

  function emptyState(title, desc, iconName) {
    return (
      '<div class="card p-10 text-center">' +
        '<div class="w-12 h-12 rounded-2xl bg-slate-100 text-slate-400 mx-auto flex items-center justify-center mb-3">' +
          icon(iconName || "list", "w-6 h-6") +
        '</div>' +
        '<p class="text-sm font-semibold text-slate-700">' + esc(title) + '</p>' +
        '<p class="text-xs text-slate-500 mt-1">' + esc(desc) + '</p>' +
      '</div>'
    );
  }

  function showModal(title, bodyHtml, footerHtml) {
    closeModal();
    var overlay = document.createElement("div");
    overlay.id = "ihsanku-modal-overlay";
    overlay.className = "fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm no-print";
    overlay.innerHTML =
      '<div class="bg-white rounded-2xl shadow-xl border border-slate-200 w-full max-w-lg max-h-[90vh] flex flex-col animate-fade-in" role="dialog" aria-modal="true" aria-label="' + esc(title) + '">' +
        '<div class="flex items-center justify-between px-5 py-4 border-b border-slate-200">' +
          '<h3 class="text-base font-bold text-slate-900">' + esc(title) + '</h3>' +
          '<button type="button" id="ihsanku-modal-close" class="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100" aria-label="Tutup modal">' + icon("x", "w-5 h-5") + '</button>' +
        '</div>' +
        '<div class="p-5 overflow-y-auto text-sm text-slate-700">' + bodyHtml + '</div>' +
        (footerHtml ? '<div class="px-5 py-3.5 border-t border-slate-200 bg-slate-50 rounded-b-2xl flex items-center justify-end gap-2">' + footerHtml + '</div>' : '') +
      '</div>';
    document.body.appendChild(overlay);
    overlay.addEventListener("click", function (e) {
      if (e.target === overlay) closeModal();
    });
    document.getElementById("ihsanku-modal-close").addEventListener("click", closeModal);
  }

  function closeModal() {
    var existing = document.getElementById("ihsanku-modal-overlay");
    if (existing) existing.remove();
  }

  function copyText(text, label) {
    function fallback() {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        global.IHSANKU.toast((label || "Teks") + " berhasil disalin", "success");
      } catch (e) {
        global.IHSANKU.toast("Gagal menyalin otomatis", "warning");
      }
      ta.remove();
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        global.IHSANKU.toast((label || "Teks") + " berhasil disalin", "success");
      }).catch(fallback);
    } else {
      fallback();
    }
  }

  global.IHSANKU.ui = {
    statCard: statCard,
    pageHeading: pageHeading,
    badge: badge,
    emptyState: emptyState,
    showModal: showModal,
    closeModal: closeModal,
    copyText: copyText
  };
})(window);
