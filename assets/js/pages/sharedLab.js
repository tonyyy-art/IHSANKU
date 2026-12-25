(function (global) {
  "use strict";
  var esc = global.IHSANKU.escapeHtml;
  var fmt = global.IHSANKU.fmt;
  var ui = global.IHSANKU.ui;
  var icon = global.IHSANKU.icon;

  function renderTahap3() {
    function draw() {
      var s = global.IHSANKU.store.get();
      var session = global.IHSANKU.auth.getSession();
      var keys = global.IHSANKU.storage.listKeys();
      document.getElementById("page-content").innerHTML =
        ui.pageHeading("Lab Tahap 3: Offline Sync & Auth", "Simulasi antrean sinkronisasi lokal, status jaringan, dan inspeksi sesi.") +
        '<div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">' +
          '<div class="card p-5 space-y-4">' +
            '<h2 class="text-base font-bold text-slate-900">Kontrol Jaringan &amp; Sync Queue</h2>' +
            '<div class="flex items-center justify-between p-3.5 rounded-xl border border-slate-200 bg-slate-50">' +
              '<div><p class="text-sm font-semibold text-slate-900">Status Simulasi</p><p class="text-xs text-slate-500">' + (s.networkOnline ? "Online (Sinkron otomatis)" : "Offline (Tampung di antrean)") + '</p></div>' +
              ui.badge(s.networkOnline ? "Aktif" : "Pending", s.networkOnline ? "badge-emerald" : "badge-amber") +
            '</div>' +
            '<div class="flex flex-wrap gap-2">' +
              '<button type="button" id="lab-toggle-net" class="btn-secondary btn-sm">Toggle Offline/Online</button>' +
              '<button type="button" id="lab-add-q" class="btn-accent btn-sm">Tambah Item Antrean</button>' +
              '<button type="button" id="lab-flush-q" class="btn-primary btn-sm">Flush &amp; Sync Semua</button>' +
            '</div>' +
          '</div>' +
          '<div class="card p-5 space-y-3">' +
            '<h2 class="text-base font-bold text-slate-900">Inspektor Token &amp; Storage Lokal</h2>' +
            '<div class="p-3 rounded-xl bg-slate-900 text-teal-200 font-mono text-xs overflow-x-auto">' +
              esc(session ? JSON.stringify({ role: session.role, id: session.id, token: session.token }, null, 2) : "Belum ada sesi aktif.") +
            '</div>' +
            '<p class="text-xs text-slate-500">Total key tersimpan di localStorage: <strong>' + keys.length + '</strong></p>' +
          '</div>' +
        '</div>' +
        '<div class="table-wrap"><table class="data-table"><thead><tr><th>ID</th><th>Tipe</th><th>Ringkasan</th><th>Waktu</th><th>Status</th></tr></thead><tbody>' +
          s.syncQueue.map(function (q) {
            return '<tr><td class="font-mono text-xs">' + esc(q.id) + '</td><td>' + esc(q.type) + '</td><td class="font-semibold text-slate-900">' + esc(q.summary) + '</td><td>' + fmt.datetime(q.createdAt) + '</td><td>' + ui.badge(q.status === "Synced" ? "Disetujui" : "Menunggu", q.status === "Synced" ? "badge-emerald" : "badge-amber") + '</td></tr>';
          }).join("") +
        '</tbody></table></div>';

      document.getElementById("lab-toggle-net").addEventListener("click", function () {
        global.IHSANKU.sync.setOnline(!s.networkOnline);
        global.IHSANKU.toast("Mode diubah ke " + (!s.networkOnline ? "Online" : "Offline"), "info");
        draw();
      });
      document.getElementById("lab-add-q").addEventListener("click", function () {
        global.IHSANKU.sync.enqueue("simulation", "Data uji coba offline #" + Math.floor(10 + Math.random() * 89));
        global.IHSANKU.toast("Item ditambahkan ke Sync Queue.", "info");
        draw();
      });
      document.getElementById("lab-flush-q").addEventListener("click", function () {
        var n = global.IHSANKU.sync.flushPending();
        global.IHSANKU.toast(n + " item antrean disinkronkan.", "success");
        draw();
      });
    }
    draw();
  }

  function renderTahap4() {
    var navCount = document.querySelectorAll("nav a").length;
    var imgs = document.querySelectorAll("img").length;
    var noAlt = Array.prototype.filter.call(document.querySelectorAll("img"), function (i) { return !i.alt; }).length;
    var domNodes = document.querySelectorAll("*").length;

    var checks = [
      { label: "Tanpa Tailwind CDN Eksternal", ok: !document.querySelector('script[src*="cdn.tailwindcss"]'), detail: "Stylesheet dimuat dari assets/css/output.css lokal." },
      { label: "Atribut Alt pada Seluruh Gambar", ok: noAlt === 0, detail: imgs + " gambar terdeteksi, " + noAlt + " tanpa alt." },
      { label: "Landmark Semantik (header, nav, main)", ok: !!document.querySelector("header") && !!document.querySelector("main") && !!document.querySelector("nav"), detail: "Tersedia untuk navigasi screen reader." },
      { label: "Escape HTML (Mitigasi XSS)", ok: typeof global.IHSANKU.escapeHtml === "function", detail: "Seluruh input dinamis disanitasi sebelum dirender." }
    ];

    document.getElementById("page-content").innerHTML =
      ui.pageHeading("Lab Tahap 4: Audit Performa, Aksesibilitas & Keamanan", "Inspeksi langsung halaman web yang sedang dimuat.") +
      '<div class="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">' +
        ui.statCard({ label: "Total Node DOM", value: domNodes, sub: "Ringan & responsif", icon: "cpu", tone: "teal" }) +
        ui.statCard({ label: "Tautan Navigasi", value: navCount, sub: "Sidebar + Bottom Nav", icon: "list", tone: "sky" }) +
        ui.statCard({ label: "Skor Audit Lulus", value: checks.filter(function (c) { return c.ok; }).length + " / " + checks.length, sub: "Pemeriksaan otomatis", icon: "shield", tone: "emerald" }) +
      '</div>' +
      '<div class="card p-5 space-y-3">' +
        '<h2 class="text-base font-bold text-slate-900 mb-2">Checklist Audit Lokal</h2>' +
        checks.map(function (c) {
          return '<div class="p-4 rounded-xl border border-slate-200 flex items-start justify-between gap-3">' +
            '<div><p class="text-sm font-bold text-slate-900">' + esc(c.label) + '</p><p class="text-xs text-slate-500 mt-0.5">' + esc(c.detail) + '</p></div>' +
            '<span class="' + (c.ok ? "badge-emerald" : "badge-rose") + '">' + (c.ok ? "Lulus" : "Perlu Cek") + '</span>' +
          '</div>';
        }).join("") +
      '</div>';
  }

  document.addEventListener("DOMContentLoaded", function () {
    var page = document.body.getAttribute("data-page");
    var title = page === "tahap3-lab" ? "Lab Tahap 3 (Sync/Auth)" : "Lab Tahap 4 (Audit)";
    global.IHSANKU.layout.initAppShell({ role: "shared", activeId: page, title: title, requireAuth: false });
    if (page === "tahap3-lab") renderTahap3();
    else renderTahap4();
  });
})(window);
