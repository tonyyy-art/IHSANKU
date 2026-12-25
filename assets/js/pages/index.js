(function (global) {
  "use strict";
  var esc = global.IHSANKU.escapeHtml;
  var icon = global.IHSANKU.icon;
  var resolve = global.IHSANKU.resolveUrl;

  var slides = [
    {
      title: "Satu Portal, Lima Peran Terintegrasi",
      desc: "Santri, Wali Santri, Ustadz, Musyrif, dan Pimpinan terhubung dalam satu sistem web modular yang responsif.",
      badge: "Arsitektur Multi-Role",
      icon: "users"
    },
    {
      title: "Siap Coba Instan Lewat Akun Demo",
      desc: "Tidak perlu backend atau konfigurasi rumit. Masuk sekali klik ke setiap role untuk mengeksplorasi seluruh halaman.",
      badge: "Demo Lokal · Offline Ready",
      icon: "key"
    },
    {
      title: "Tailwind CSS Lokal Tanpa CDN",
      desc: "Seluruh aset CSS, ikon SVG, grafik, dan QR dibangun lokal agar tetap cepat dan konsisten di jaringan tertutup.",
      badge: "Build Lokal · Zero CDN",
      icon: "cpu"
    }
  ];

  document.addEventListener("DOMContentLoaded", function () {
    var grid = document.getElementById("landing-roles-grid");
    if (grid) {
      grid.innerHTML = global.IHSANKU.DEMO_ACCOUNTS.map(function (acc) {
        var r = global.IHSANKU.ROLES[acc.role];
        return (
          '<div class="card p-5 card-hover flex flex-col justify-between gap-4">' +
            '<div>' +
              '<div class="flex items-center justify-between gap-2 mb-3">' +
                '<span class="' + r.badgeClass + '">' + esc(r.label) + '</span>' +
                '<span class="text-xs font-mono text-slate-400">' + esc(r.nav.length) + ' halaman</span>' +
              '</div>' +
              '<h3 class="text-base font-bold text-slate-900">' + esc(acc.name) + '</h3>' +
              '<p class="text-xs text-slate-500 mt-1">' + esc(r.description) + '</p>' +
            '</div>' +
            '<div class="flex items-center gap-2 pt-3 border-t border-slate-100">' +
              '<button type="button" data-quick-role="' + esc(acc.role) + '" class="btn-primary btn-sm flex-1">Masuk Demo ' + icon("arrowRight", "w-3.5 h-3.5") + '</button>' +
            '</div>' +
          '</div>'
        );
      }).join("");

      grid.querySelectorAll("[data-quick-role]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var role = btn.getAttribute("data-quick-role");
          var s = global.IHSANKU.auth.loginDemoByRole(role);
          if (s) window.location.href = resolve(global.IHSANKU.ROLES[role].dashboard);
        });
      });
    }

    // Onboarding carousel
    var cur = 0;
    var box = document.getElementById("onboarding-box");
    var dots = document.getElementById("onboarding-dots");
    function renderSlide() {
      if (!box) return;
      var sl = slides[cur];
      box.innerHTML =
        '<div class="flex items-start gap-4">' +
          '<div class="w-12 h-12 rounded-2xl bg-teal-600 text-white flex items-center justify-center shrink-0">' + icon(sl.icon, "w-6 h-6") + '</div>' +
          '<div>' +
            '<span class="badge-teal">' + esc(sl.badge) + '</span>' +
            '<h2 class="mt-2 text-lg font-bold text-slate-900">' + esc(sl.title) + '</h2>' +
            '<p class="mt-1 text-sm text-slate-600">' + esc(sl.desc) + '</p>' +
          '</div>' +
        '</div>';
      if (dots) {
        dots.innerHTML = slides.map(function (_, i) {
          return '<button type="button" data-slide="' + i + '" class="h-2 rounded-full transition-all ' + (i === cur ? "w-8 bg-teal-700" : "w-2 bg-slate-300") + '" aria-label="Slide ' + (i + 1) + '"></button>';
        }).join("");
        dots.querySelectorAll("[data-slide]").forEach(function (b) {
          b.addEventListener("click", function () {
            cur = Number(b.getAttribute("data-slide"));
            renderSlide();
          });
        });
      }
    }
    var prevBtn = document.getElementById("onb-prev");
    var nextBtn = document.getElementById("onb-next");
    if (prevBtn) prevBtn.addEventListener("click", function () { cur = (cur - 1 + slides.length) % slides.length; renderSlide(); });
    if (nextBtn) nextBtn.addEventListener("click", function () { cur = (cur + 1) % slides.length; renderSlide(); });
    renderSlide();
  });
})(window);
