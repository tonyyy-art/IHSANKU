(function (global) {
  "use strict";
  global.IHSANKU = global.IHSANKU || {};
  var esc = global.IHSANKU.escapeHtml;
  var icon = global.IHSANKU.icon;
  var resolve = global.IHSANKU.resolveUrl;

  function renderOfflineBanner() {
    var state = global.IHSANKU.store.get();
    var pending = global.IHSANKU.sync.pendingCount();
    if (state.networkOnline && pending === 0) return "";
    if (!state.networkOnline) {
      return (
        '<div id="offline-banner" class="bg-amber-600 text-white px-4 py-2 text-xs font-medium flex flex-wrap items-center justify-between gap-2 no-print">' +
          '<div class="flex items-center gap-2">' + icon("wifiOff", "w-4 h-4 shrink-0") +
            '<span>Mode Offline Aktif (Simulasi). Perubahan disimpan di antrean lokal (' + pending + ' menunggu sinkronisasi).</span>' +
          '</div>' +
          '<button type="button" id="btn-banner-sync" class="bg-white/20 hover:bg-white/30 px-2.5 py-1 rounded-lg font-semibold transition">Kembali Online &amp; Sync</button>' +
        '</div>'
      );
    }
    return (
      '<div id="offline-banner" class="bg-sky-700 text-white px-4 py-2 text-xs font-medium flex flex-wrap items-center justify-between gap-2 no-print">' +
        '<div class="flex items-center gap-2">' + icon("refresh", "w-4 h-4 shrink-0") +
          '<span>Koneksi kembali normal. Terdapat ' + pending + ' data antrean siap disinkronkan.</span>' +
        '</div>' +
        '<button type="button" id="btn-banner-sync" class="bg-white/20 hover:bg-white/30 px-2.5 py-1 rounded-lg font-semibold transition">Sinkronkan Sekarang</button>' +
      '</div>'
    );
  }

  function renderNavItems(items, activePageId, roleKey) {
    return items.map(function (item) {
      var active = item.id === activePageId;
      var cls = active
        ? "bg-teal-50 text-teal-800 border-teal-200 font-semibold"
        : "text-slate-600 border-transparent hover:bg-slate-100 hover:text-slate-900 font-medium";
      return (
        '<a href="' + resolve(item.href) + '" class="flex items-center gap-3 px-3 py-2.5 rounded-xl border text-sm transition ' + cls + '">' +
          '<span class="' + (active ? "text-teal-700" : "text-slate-400") + '">' + icon(item.icon, "w-4 h-4") + '</span>' +
          '<span class="truncate">' + esc(item.label) + '</span>' +
        '</a>'
      );
    }).join("");
  }

  function initAppShell(options) {
    options = options || {};
    var roleKey = options.role;
    var activeId = options.activeId || "dashboard";
    var pageTitle = options.title || "IHSANKU";

    var session;
    if (options.requireAuth !== false && roleKey && roleKey !== "shared") {
      session = global.IHSANKU.auth.requireRole(roleKey);
      if (!session) return null;
    } else {
      session = global.IHSANKU.auth.getSession() || {
        role: "shared",
        name: "Tamu / Developer",
        id: "DEV-LAB",
        idLabel: "Mode",
        unit: "Shared Module Inspector"
      };
    }

    var effectiveRole = (roleKey && roleKey !== "shared") ? roleKey : (global.IHSANKU.ROLES[session.role] ? session.role : "santri");
    var roleCfg = global.IHSANKU.ROLES[effectiveRole];
    var state = global.IHSANKU.store.get();

    var mount = document.getElementById("app-shell");
    if (!mount) return session;

    var contentHtml = mount.innerHTML;
    var unreadCount = state.notifications.filter(function (n) { return !n.read; }).length;
    var bottomItems = roleCfg.nav.filter(function (n) { return n.bottom; }).slice(0, 4);

    var sidebarHtml =
      '<aside id="app-sidebar" class="fixed inset-y-0 left-0 z-40 w-64 bg-white border-r border-slate-200 flex flex-col transform -translate-x-full lg:translate-x-0 transition-transform duration-200 no-print">' +
        '<div class="h-16 px-4 border-b border-slate-200 flex items-center justify-between shrink-0">' +
          '<a href="' + resolve("index.html") + '" class="flex items-center gap-2.5">' +
            '<img src="' + resolve("assets/img/logo-ihsanku.svg") + '" alt="IHSANKU" class="w-9 h-9 rounded-xl">' +
            '<div class="leading-tight">' +
              '<p class="font-bold text-slate-900 text-sm tracking-tight">IHSANKU</p>' +
              '<p class="text-[11px] text-slate-500">Web Edition</p>' +
            '</div>' +
          '</a>' +
          '<button type="button" id="btn-close-sidebar" class="lg:hidden p-1.5 rounded-lg text-slate-500 hover:bg-slate-100" aria-label="Tutup menu">' + icon("x", "w-5 h-5") + '</button>' +
        '</div>' +
        '<div class="px-4 py-3 border-b border-slate-100">' +
          '<span class="' + roleCfg.badgeClass + '">' + esc(roleCfg.label) + '</span>' +
          '<p class="mt-2 text-sm font-semibold text-slate-900 truncate">' + esc(session.name) + '</p>' +
          '<p class="text-xs text-slate-500 truncate">' + esc(session.idLabel || "ID") + ': ' + esc(session.id) + '</p>' +
        '</div>' +
        '<nav class="flex-1 overflow-y-auto px-3 py-4 space-y-5" aria-label="Navigasi utama">' +
          '<div>' +
            '<p class="px-3 mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">Menu ' + esc(roleCfg.label) + '</p>' +
            '<div class="space-y-1">' + renderNavItems(roleCfg.nav, activeId, effectiveRole) + '</div>' +
          '</div>' +
          '<div>' +
            '<p class="px-3 mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">Modul Lab &amp; Sistem</p>' +
            '<div class="space-y-1">' + renderNavItems(global.IHSANKU.SHARED_NAV, activeId, "shared") + '</div>' +
          '</div>' +
        '</nav>' +
        '<div class="p-3 border-t border-slate-200 space-y-1.5 shrink-0">' +
          '<a href="' + resolve("pages/auth/demo-accounts.html") + '" class="btn-secondary w-full btn-sm justify-start">' + icon("key", "w-4 h-4 text-teal-700") + '<span>Ganti Akun Demo</span></a>' +
          '<button type="button" id="btn-logout" class="btn-ghost w-full btn-sm justify-start text-rose-600 hover:bg-rose-50 hover:text-rose-700">' + icon("logout", "w-4 h-4") + '<span>Keluar</span></button>' +
        '</div>' +
      '</aside>' +
      '<div id="sidebar-backdrop" class="fixed inset-0 z-30 bg-slate-900/40 hidden lg:hidden no-print"></div>';

    var headerHtml =
      '<header class="sticky top-0 z-20 bg-white/95 backdrop-blur border-b border-slate-200 no-print">' +
        renderOfflineBanner() +
        '<div class="h-16 px-4 sm:px-6 flex items-center justify-between gap-3">' +
          '<div class="flex items-center gap-3 min-w-0">' +
            '<button type="button" id="btn-open-sidebar" class="lg:hidden p-2 -ml-2 rounded-xl text-slate-600 hover:bg-slate-100" aria-label="Buka menu">' + icon("menu", "w-5 h-5") + '</button>' +
            '<div class="min-w-0">' +
              '<p class="text-sm sm:text-base font-bold text-slate-900 truncate">' + esc(pageTitle) + '</p>' +
              '<p class="hidden sm:block text-xs text-slate-500 truncate">' + esc(session.unit || roleCfg.description) + '</p>' +
            '</div>' +
          '</div>' +
          '<div class="flex items-center gap-2 shrink-0">' +
            '<button type="button" id="btn-toggle-network" class="hidden sm:inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold border transition ' +
              (state.networkOnline ? "bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100" : "bg-amber-50 text-amber-800 border-amber-200 hover:bg-amber-100") +
              '" title="Klik untuk simulasi mode Offline/Online">' +
              icon(state.networkOnline ? "wifi" : "wifiOff", "w-3.5 h-3.5") +
              '<span>' + (state.networkOnline ? "Online" : "Offline") + '</span>' +
            '</button>' +
            (effectiveRole === "wali"
              ? '<a href="' + resolve("pages/wali/notifications.html") + '" class="relative p-2 rounded-xl text-slate-600 hover:bg-slate-100" aria-label="Notifikasi">' +
                  icon("bell", "w-5 h-5") +
                  (unreadCount > 0 ? '<span class="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-rose-500"></span>' : '') +
                '</a>'
              : '') +
            '<div class="w-9 h-9 rounded-xl bg-teal-700 text-white text-xs font-bold flex items-center justify-center shadow-sm" title="' + esc(session.name) + '">' +
              esc(global.IHSANKU.fmt.initials(session.name)) +
            '</div>' +
          '</div>' +
        '</div>' +
      '</header>';

    var bottomNavHtml =
      '<nav class="lg:hidden fixed bottom-0 inset-x-0 z-20 bg-white border-t border-slate-200 px-2 py-1.5 grid grid-cols-4 gap-1 no-print" aria-label="Navigasi bawah mobile">' +
        bottomItems.map(function (item) {
          var active = item.id === activeId;
          return (
            '<a href="' + resolve(item.href) + '" class="flex flex-col items-center justify-center py-1 rounded-xl text-[11px] font-medium transition ' +
              (active ? "text-teal-700 bg-teal-50" : "text-slate-500 hover:text-slate-800") + '">' +
              icon(item.icon, "w-5 h-5 mb-0.5") +
              '<span class="truncate max-w-full">' + esc(item.label.split(" ")[0]) + '</span>' +
            '</a>'
          );
        }).join("") +
      '</nav>';

    mount.innerHTML =
      '<div class="min-h-screen bg-slate-50">' +
        sidebarHtml +
        '<div class="lg:pl-64 flex flex-col min-h-screen">' +
          headerHtml +
          '<main class="flex-1 p-4 sm:p-6 pb-24 lg:pb-8 max-w-7xl w-full mx-auto animate-fade-in" id="page-content">' +
            contentHtml +
          '</main>' +
          '<footer class="px-6 py-4 border-t border-slate-200 bg-white text-xs text-slate-500 flex flex-wrap items-center justify-between gap-2 no-print">' +
            '<span>&copy; 2026 IHSANKU Web Edition · Mode Data Demo Lokal (Tanpa Backend / Tanpa CDN)</span>' +
            '<a href="' + resolve("pages/auth/demo-accounts.html") + '" class="text-teal-700 font-semibold hover:underline">Daftar Akun Demo</a>' +
          '</footer>' +
        '</div>' +
        bottomNavHtml +
      '</div>';

    // Bind shell interactions
    var sidebar = document.getElementById("app-sidebar");
    var backdrop = document.getElementById("sidebar-backdrop");
    function closeDrawer() {
      sidebar.classList.add("-translate-x-full");
      backdrop.classList.add("hidden");
    }
    var btnOpen = document.getElementById("btn-open-sidebar");
    var btnClose = document.getElementById("btn-close-sidebar");
    if (btnOpen) btnOpen.addEventListener("click", function () {
      sidebar.classList.remove("-translate-x-full");
      backdrop.classList.remove("hidden");
    });
    if (btnClose) btnClose.addEventListener("click", closeDrawer);
    if (backdrop) backdrop.addEventListener("click", closeDrawer);

    var btnLogout = document.getElementById("btn-logout");
    if (btnLogout) btnLogout.addEventListener("click", function () {
      global.IHSANKU.auth.logout();
      window.location.href = resolve("pages/auth/login.html");
    });

    var btnNet = document.getElementById("btn-toggle-network");
    if (btnNet) btnNet.addEventListener("click", function () {
      var cur = global.IHSANKU.store.get().networkOnline;
      global.IHSANKU.sync.setOnline(!cur);
      global.IHSANKU.toast(!cur ? "Kembali Online (Simulasi)" : "Mode Offline diaktifkan (Simulasi)", !cur ? "success" : "warning");
      setTimeout(function () { window.location.reload(); }, 400);
    });

    var btnBannerSync = document.getElementById("btn-banner-sync");
    if (btnBannerSync) btnBannerSync.addEventListener("click", function () {
      var synced = global.IHSANKU.sync.flushPending();
      global.IHSANKU.toast(synced > 0 ? synced + " antrean berhasil disinkronkan!" : "Status kembali Online & tersinkron.", "success");
      setTimeout(function () { window.location.reload(); }, 450);
    });

    return session;
  }

  global.IHSANKU.layout = {
    initAppShell: initAppShell
  };
})(window);
