(function (global) {
  "use strict";
  var esc = global.IHSANKU.escapeHtml;
  var icon = global.IHSANKU.icon;
  var resolve = global.IHSANKU.resolveUrl;

  function initLogin() {
    var form = document.getElementById("login-form");
    var errBox = document.getElementById("login-error");
    var idInput = document.getElementById("login-identifier");
    var pwInput = document.getElementById("login-password");
    var togglePw = document.getElementById("toggle-password");

    var prefill = global.IHSANKU.getQueryParam("email");
    if (prefill && idInput) idInput.value = prefill;

    if (togglePw && pwInput) {
      togglePw.addEventListener("click", function () {
        var isPw = pwInput.type === "password";
        pwInput.type = isPw ? "text" : "password";
        togglePw.textContent = isPw ? "Sembunyikan" : "Lihat";
      });
    }

    // Quick fill role chips
    var chipWrap = document.getElementById("quick-demo-chips");
    if (chipWrap) {
      chipWrap.innerHTML = global.IHSANKU.DEMO_ACCOUNTS.map(function (acc) {
        var r = global.IHSANKU.ROLES[acc.role];
        return '<button type="button" data-fill-email="' + esc(acc.email) + '" data-fill-pw="' + esc(acc.password) + '" class="badge ' + r.badgeClass + ' cursor-pointer hover:opacity-80">' + esc(r.shortLabel) + '</button>';
      }).join("");
      chipWrap.querySelectorAll("[data-fill-email]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          idInput.value = btn.getAttribute("data-fill-email");
          pwInput.value = btn.getAttribute("data-fill-pw");
          errBox.classList.add("hidden");
        });
      });
    }

    if (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var res = global.IHSANKU.auth.login(idInput.value, pwInput.value);
        if (!res.ok) {
          errBox.textContent = res.message;
          errBox.classList.remove("hidden");
          return;
        }
        global.IHSANKU.toast("Selamat datang, " + res.session.name, "success");
        setTimeout(function () {
          window.location.href = resolve(global.IHSANKU.ROLES[res.session.role].dashboard);
        }, 300);
      });
    }
  }

  function initForgot() {
    var form = document.getElementById("forgot-form");
    var success = document.getElementById("forgot-success");
    if (!form) return;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var email = document.getElementById("forgot-email").value.trim();
      if (!email) return;
      form.classList.add("hidden");
      success.classList.remove("hidden");
      var target = document.getElementById("forgot-target-email");
      if (target) target.textContent = email;
      global.IHSANKU.toast("Tautan reset kata sandi dikirim (simulasi)", "info");
    });
  }

  function initDemoAccounts() {
    var required = global.IHSANKU.getQueryParam("required");
    var notice = document.getElementById("demo-required-notice");
    if (required && global.IHSANKU.ROLES[required] && notice) {
      notice.classList.remove("hidden");
      notice.innerHTML = icon("alertTriangle", "w-4 h-4 shrink-0") + '<span>Halaman yang Anda tuju membutuhkan role <strong>' + esc(global.IHSANKU.ROLES[required].label) + '</strong>. Silakan masuk melalui kartu demo di bawah.</span>';
    }

    var filterWrap = document.getElementById("demo-role-filters");
    var grid = document.getElementById("demo-accounts-grid");
    var activeFilter = "all";

    function renderFilters() {
      var tabs = [{ key: "all", label: "Semua Role (5)" }].concat(
        global.IHSANKU.ROLE_ORDER.map(function (rk) {
          return { key: rk, label: global.IHSANKU.ROLES[rk].label };
        })
      );
      filterWrap.innerHTML = tabs.map(function (t) {
        var isAct = activeFilter === t.key;
        return '<button type="button" data-filter="' + t.key + '" class="px-4 py-2 rounded-xl text-xs font-semibold border transition ' +
          (isAct ? "bg-teal-700 text-white border-teal-700 shadow-sm" : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50") + '">' + esc(t.label) + '</button>';
      }).join("");
      filterWrap.querySelectorAll("[data-filter]").forEach(function (b) {
        b.addEventListener("click", function () {
          activeFilter = b.getAttribute("data-filter");
          renderFilters();
          renderGrid();
        });
      });
    }

    function renderGrid() {
      var session = global.IHSANKU.auth.getSession();
      var list = global.IHSANKU.DEMO_ACCOUNTS.filter(function (a) {
        return activeFilter === "all" || a.role === activeFilter;
      });
      var stripColors = {
        santri: "bg-teal-600",
        wali: "bg-sky-600",
        ustadz: "bg-indigo-600",
        musyrif: "bg-amber-600",
        pimpinan: "bg-purple-700"
      };
      grid.innerHTML = list.map(function (acc) {
        var r = global.IHSANKU.ROLES[acc.role];
        var isCurrent = session && session.role === acc.role;
        var feats = acc.features.map(function (f) {
          return '<li class="flex items-center gap-2 text-xs text-slate-600"><span class="text-emerald-600">' + icon("check", "w-3.5 h-3.5") + '</span><span>' + esc(f) + '</span></li>';
        }).join("");
        return (
          '<article class="card overflow-hidden flex flex-col card-hover ' + (required === acc.role ? "ring-2 ring-teal-500" : "") + '">' +
            '<div class="h-2 ' + (stripColors[acc.role] || "bg-teal-600") + '"></div>' +
            '<div class="p-5 flex-1 flex flex-col justify-between gap-4">' +
              '<div>' +
                '<div class="flex items-center justify-between gap-2 mb-3">' +
                  '<span class="' + r.badgeClass + '">' + esc(r.label) + '</span>' +
                  (isCurrent ? '<span class="badge-emerald">Sedang Aktif</span>' : '<span class="text-xs text-slate-400">' + esc(r.nav.length) + ' menu</span>') +
                '</div>' +
                '<h2 class="text-lg font-bold text-slate-900">' + esc(acc.name) + '</h2>' +
                '<p class="text-xs text-slate-500 mt-0.5">' + esc(acc.unit) + '</p>' +
                '<p class="text-xs text-slate-600 mt-3 leading-relaxed">' + esc(acc.tagline) + '</p>' +
                '<div class="mt-4 rounded-xl bg-slate-50 border border-slate-200 p-3.5 space-y-2 text-xs">' +
                  '<div class="flex items-center justify-between gap-2">' +
                    '<span class="text-slate-500">' + esc(acc.idLabel) + '</span>' +
                    '<span class="font-mono font-semibold text-slate-800">' + esc(acc.id) + '</span>' +
                  '</div>' +
                  '<div class="flex items-center justify-between gap-2">' +
                    '<span class="text-slate-500">Email</span>' +
                    '<div class="flex items-center gap-1.5 min-w-0">' +
                      '<span class="font-mono font-semibold text-slate-800 truncate">' + esc(acc.email) + '</span>' +
                      '<button type="button" data-copy="' + esc(acc.email) + '" data-label="Email ' + esc(r.label) + '" class="p-1 rounded hover:bg-slate-200 text-slate-500" title="Salin Email">' + icon("copy", "w-3.5 h-3.5") + '</button>' +
                    '</div>' +
                  '</div>' +
                  '<div class="flex items-center justify-between gap-2">' +
                    '<span class="text-slate-500">Password</span>' +
                    '<div class="flex items-center gap-1.5">' +
                      '<span class="font-mono font-semibold text-slate-800">' + esc(acc.password) + '</span>' +
                      '<button type="button" data-copy="' + esc(acc.password) + '" data-label="Password" class="p-1 rounded hover:bg-slate-200 text-slate-500" title="Salin Password">' + icon("copy", "w-3.5 h-3.5") + '</button>' +
                    '</div>' +
                  '</div>' +
                '</div>' +
                '<ul class="mt-4 space-y-1.5">' + feats + '</ul>' +
              '</div>' +
              '<div class="pt-3 border-t border-slate-100 flex flex-col sm:flex-row gap-2">' +
                '<button type="button" data-login-role="' + esc(acc.role) + '" class="btn-primary flex-1">' +
                  '<span>Masuk Sebagai ' + esc(r.shortLabel) + '</span>' + icon("arrowRight", "w-4 h-4") +
                '</button>' +
                '<a href="' + resolve("pages/auth/login.html?email=" + encodeURIComponent(acc.email)) + '" class="btn-secondary btn-sm py-2.5">Isi ke Form</a>' +
              '</div>' +
            '</div>' +
          '</article>'
        );
      }).join("");

      grid.querySelectorAll("[data-copy]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          global.IHSANKU.ui.copyText(btn.getAttribute("data-copy"), btn.getAttribute("data-label"));
        });
      });
      grid.querySelectorAll("[data-login-role]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var rk = btn.getAttribute("data-login-role");
          global.IHSANKU.auth.loginDemoByRole(rk);
          global.IHSANKU.toast("Masuk sebagai " + global.IHSANKU.ROLES[rk].label, "success");
          setTimeout(function () {
            window.location.href = resolve(global.IHSANKU.ROLES[rk].dashboard);
          }, 250);
        });
      });
    }

    var resetBtn = document.getElementById("btn-reset-demo-data");
    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        global.IHSANKU.store.reset();
        global.IHSANKU.toast("Data demo dikembalikan ke kondisi awal.", "info");
      });
    }

    renderFilters();
    renderGrid();
  }

  document.addEventListener("DOMContentLoaded", function () {
    var page = document.body.getAttribute("data-page");
    if (page === "login") initLogin();
    else if (page === "forgot") initForgot();
    else if (page === "demo-accounts") initDemoAccounts();
  });
})(window);
