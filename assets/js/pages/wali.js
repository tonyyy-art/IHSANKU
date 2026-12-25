(function (global) {
  "use strict";
  var esc = global.IHSANKU.escapeHtml;
  var fmt = global.IHSANKU.fmt;
  var ui = global.IHSANKU.ui;
  var icon = global.IHSANKU.icon;
  var resolve = global.IHSANKU.resolveUrl;
  var CHILD_ID = "20261001";

  function renderDashboard() {
    var state = global.IHSANKU.store.get();
    var child = global.IHSANKU.store.getStudentById(CHILD_ID);
    var unpaid = state.invoices.filter(function (i) { return i.status !== "Lunas"; });
    var unpaidSum = unpaid.reduce(function (a, b) { return a + b.amount; }, 0);
    var unread = state.notifications.filter(function (n) { return !n.read; });
    var latestTf = state.tahfidzLogs.filter(function (t) { return t.studentId === CHILD_ID; })[0];

    document.getElementById("page-content").innerHTML =
      ui.pageHeading("Dashboard Wali Santri", "Memantau ananda " + child.name + " (" + child.kelas + ")") +
      '<div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">' +
        ui.statCard({ label: "Rata-rata Akademik", value: child.rataAkademik, sub: "Kehadiran " + child.hadirPct + "%", icon: "graduation", tone: "sky" }) +
        ui.statCard({ label: "Capaian Tahfidz", value: child.capaianJuz + " Juz", sub: "Target " + child.targetJuz + " Juz", icon: "bookOpen", tone: "emerald" }) +
        ui.statCard({ label: "Tagihan Belum Lunas", value: fmt.rupiah(unpaidSum), sub: unpaid.length + " tagihan aktif", icon: "creditCard", tone: unpaid.length ? "rose" : "emerald" }) +
        ui.statCard({ label: "Poin Kedisiplinan", value: child.poinDisiplin + "/100", sub: unread.length + " notifikasi belum dibaca", icon: "shield", tone: "amber" }) +
      '</div>' +
      '<div class="grid grid-cols-1 lg:grid-cols-3 gap-6">' +
        '<div class="card p-5 lg:col-span-2">' +
          '<div class="flex items-center justify-between mb-4"><h2 class="text-base font-bold text-slate-900">Tagihan Aktif</h2><a href="' + resolve("pages/wali/payments.html") + '" class="text-xs font-semibold text-teal-700 hover:underline">Kelola Pembayaran</a></div>' +
          (unpaid.length ? '<div class="space-y-3">' + unpaid.map(function (inv) {
            return '<div class="p-4 rounded-xl border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3"><div><div class="flex items-center gap-2"><p class="text-sm font-bold text-slate-900">' + esc(inv.title) + '</p>' + ui.badge(inv.status) + '</div><p class="text-xs text-slate-500 mt-1">Jatuh tempo: ' + fmt.date(inv.dueDate) + '</p></div><div class="flex items-center gap-3"><span class="text-sm font-bold text-slate-900">' + fmt.rupiah(inv.amount) + '</span><a href="' + resolve("pages/wali/payment-detail.html?id=" + encodeURIComponent(inv.id)) + '" class="btn-primary btn-sm">Bayar</a></div></div>';
          }).join("") + '</div>' : '<p class="text-sm text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl p-4">Alhamdulillah, seluruh tagihan telah lunas.</p>') +
        '</div>' +
        '<div class="space-y-4">' +
          '<div class="card p-5"><h2 class="text-sm font-bold text-slate-900 mb-2">Setoran Tahfidz Terbaru</h2>' +
            (latestTf ? '<p class="text-sm font-semibold text-teal-800">QS. ' + esc(latestTf.surah) + ' (' + esc(latestTf.ayat) + ')</p><p class="text-xs text-slate-500 mt-1">' + esc(latestTf.type) + ' · ' + fmt.date(latestTf.date) + '</p><div class="mt-2">' + ui.badge(latestTf.grade) + '</div><p class="text-xs text-slate-600 mt-2">' + esc(latestTf.note) + '</p>' : '<p class="text-xs text-slate-500">Belum ada setoran.</p>') +
          '</div>' +
          '<div class="card p-5"><h2 class="text-sm font-bold text-slate-900 mb-3">Tautan Cepat</h2><div class="grid grid-cols-2 gap-2">' +
            '<a href="' + resolve("pages/wali/child-profile.html") + '" class="btn-secondary btn-sm">Profil Anak</a>' +
            '<a href="' + resolve("pages/wali/academic.html") + '" class="btn-secondary btn-sm">Nilai</a>' +
            '<a href="' + resolve("pages/wali/health.html") + '" class="btn-secondary btn-sm">Kesehatan</a>' +
            '<a href="' + resolve("pages/wali/discipline.html") + '" class="btn-secondary btn-sm">Disiplin</a>' +
          '</div></div>' +
        '</div>' +
      '</div>';
  }

  function renderChildProfile() {
    var c = global.IHSANKU.store.getStudentById(CHILD_ID);
    document.getElementById("page-content").innerHTML =
      ui.pageHeading("Profil Anak", "Biodata lengkap dan kontak pembina asrama.") +
      '<div class="grid grid-cols-1 lg:grid-cols-3 gap-6">' +
        '<div class="card p-6 text-center">' +
          '<div class="w-24 h-24 rounded-3xl bg-teal-700 text-white text-3xl font-bold mx-auto flex items-center justify-center">' + esc(fmt.initials(c.name)) + '</div>' +
          '<h2 class="mt-4 text-lg font-bold text-slate-900">' + esc(c.name) + '</h2>' +
          '<p class="text-xs font-mono text-slate-500 mt-1">NIS: ' + esc(c.id) + '</p>' +
          '<div class="mt-3 flex justify-center gap-2">' + ui.badge(c.status) + '<span class="badge-teal">' + esc(c.kelas) + '</span></div>' +
        '</div>' +
        '<div class="card p-6 lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">' +
          '<div><p class="text-xs text-slate-500">Asrama &amp; Kamar</p><p class="font-semibold text-slate-900 mt-0.5">' + esc(c.asrama) + ' · Kamar ' + esc(c.kamar) + '</p></div>' +
          '<div><p class="text-xs text-slate-500">Tanggal Masuk</p><p class="font-semibold text-slate-900 mt-0.5">' + fmt.date(c.tglMasuk) + '</p></div>' +
          '<div><p class="text-xs text-slate-500">Golongan Darah</p><p class="font-semibold text-slate-900 mt-0.5">' + esc(c.golDarah) + '</p></div>' +
          '<div><p class="text-xs text-slate-500">Catatan Alergi</p><p class="font-semibold text-slate-900 mt-0.5">' + esc(c.alergi) + '</p></div>' +
          '<div><p class="text-xs text-slate-500">Wali Santri</p><p class="font-semibold text-slate-900 mt-0.5">' + esc(c.wali) + ' (' + esc(c.phoneWali) + ')</p></div>' +
          '<div><p class="text-xs text-slate-500">Pembina Asrama (Musyrif)</p><p class="font-semibold text-slate-900 mt-0.5">Ustadz Ridwan Hakim (0812-0099-1122)</p></div>' +
        '</div>' +
      '</div>';
  }

  function renderAcademic() {
    var grades = global.IHSANKU.store.get().grades.filter(function (g) { return g.studentId === CHILD_ID; });
    var avg = grades.length ? (grades.reduce(function (s, g) { return s + fmt.calcFinalGrade(g.tugas, g.uts, g.uas); }, 0) / grades.length).toFixed(1) : "0";
    var chartItems = grades.map(function (g) {
      return { label: g.subject.split(" ")[0], value: fmt.calcFinalGrade(g.tugas, g.uts, g.uas) };
    });

    document.getElementById("page-content").innerHTML =
      ui.pageHeading("Laporan Akademik", "Semester Ganjil 2026/2027 · Rata-rata Akhir: " + avg) +
      '<div class="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">' +
        '<div class="card p-5 lg:col-span-2"><h2 class="text-sm font-bold text-slate-900 mb-3">Grafik Nilai Akhir per Mata Pelajaran</h2>' + global.IHSANKU.charts.bar(chartItems, { maxValue: 100 }) + '</div>' +
        '<div class="card p-5 flex flex-col justify-center items-center text-center">' +
          '<p class="text-xs uppercase font-semibold text-slate-500">Rata-rata Semester</p>' +
          '<p class="text-5xl font-bold text-teal-700 my-2">' + avg + '</p>' +
          ui.badge("Predikat " + fmt.gradePredicate(avg), "badge-emerald") +
          '<p class="text-xs text-slate-500 mt-3">Bobot: Tugas 30% · UTS 30% · UAS 40%</p>' +
        '</div>' +
      '</div>' +
      '<div class="table-wrap"><table class="data-table"><thead><tr><th>Mata Pelajaran</th><th>Tugas</th><th>UTS</th><th>UAS</th><th>Nilai Akhir</th><th>Predikat</th></tr></thead><tbody>' +
        grades.map(function (g) {
          var fin = fmt.calcFinalGrade(g.tugas, g.uts, g.uas);
          return '<tr><td class="font-semibold text-slate-900">' + esc(g.subject) + '</td><td>' + g.tugas + '</td><td>' + g.uts + '</td><td>' + g.uas + '</td><td class="font-bold text-teal-700">' + fin + '</td><td>' + ui.badge(fmt.gradePredicate(fin), "badge-teal") + '</td></tr>';
        }).join("") +
      '</tbody></table></div>';
  }

  function renderTahfidz() {
    var c = global.IHSANKU.store.getStudentById(CHILD_ID);
    var logs = global.IHSANKU.store.get().tahfidzLogs.filter(function (t) { return t.studentId === CHILD_ID; });
    var pct = Math.min(100, Math.round((c.capaianJuz / c.targetJuz) * 100));

    document.getElementById("page-content").innerHTML =
      ui.pageHeading("Perkembangan Tahfidz", "Pantau setoran ziyadah dan muroja'ah ananda.") +
      '<div class="card p-6 mb-6">' +
        '<div class="flex flex-wrap items-center justify-between gap-3 mb-2"><div><p class="text-xs font-semibold uppercase text-slate-500">Total Hafalan</p><p class="text-2xl font-bold text-slate-900">' + c.capaianJuz + ' dari ' + c.targetJuz + ' Juz</p></div><span class="badge-emerald">' + pct + '% Tercapai</span></div>' +
        '<div class="w-full h-3.5 bg-slate-100 rounded-full overflow-hidden"><div class="h-full bg-teal-600 rounded-full" style="width:' + pct + '%"></div></div>' +
      '</div>' +
      '<div class="table-wrap"><table class="data-table"><thead><tr><th>Tanggal</th><th>Jenis</th><th>Surah &amp; Ayat</th><th>Juz</th><th>Predikat</th><th>Catatan Ustadz</th></tr></thead><tbody>' +
        logs.map(function (t) {
          return '<tr><td>' + fmt.date(t.date) + '</td><td>' + ui.badge(t.type, t.type === "Ziyadah" ? "badge-teal" : "badge-amber") + '</td><td class="font-semibold text-slate-900">QS. ' + esc(t.surah) + ' (' + esc(t.ayat) + ')</td><td>Juz ' + t.juz + '</td><td>' + ui.badge(t.grade) + '</td><td>' + esc(t.note) + '</td></tr>';
        }).join("") +
      '</tbody></table></div>';
  }

  function renderDiscipline() {
    var s = global.IHSANKU.store.get();
    var c = global.IHSANKU.store.getStudentById(CHILD_ID);
    var viols = s.violations.filter(function (v) { return v.studentId === CHILD_ID; });
    var perms = s.permissions.filter(function (p) { return p.studentId === CHILD_ID; });

    document.getElementById("page-content").innerHTML =
      ui.pageHeading("Kedisiplinan & Perizinan", "Skor perilaku, catatan pelanggaran, dan riwayat izin ananda.") +
      '<div class="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">' +
        ui.statCard({ label: "Skor Disiplin", value: c.poinDisiplin + " / 100", icon: "shield", tone: "emerald" }) +
        ui.statCard({ label: "Pelanggaran Tercatat", value: viols.length, icon: "alertTriangle", tone: "amber" }) +
        ui.statCard({ label: "Riwayat Perizinan", value: perms.length, icon: "fileCheck", tone: "sky" }) +
      '</div>' +
      '<div class="grid grid-cols-1 lg:grid-cols-2 gap-6">' +
        '<div class="card p-5"><h2 class="text-base font-bold text-slate-900 mb-3">Catatan Pelanggaran</h2>' +
          (viols.length ? '<div class="space-y-3">' + viols.map(function (v) {
            return '<div class="p-4 rounded-xl border border-slate-200"><div class="flex justify-between gap-2"><p class="text-sm font-bold text-slate-900">' + esc(v.category) + '</p>' + ui.badge(v.severity) + '</div><p class="text-xs text-slate-600 mt-1">' + esc(v.description) + '</p><p class="text-[11px] text-slate-500 mt-2">' + fmt.date(v.date) + ' · Tindakan: ' + esc(v.action) + ' (-' + v.points + ' poin)</p></div>';
          }).join("") + '</div>' : '<p class="text-xs text-slate-500">Tidak ada pelanggaran.</p>') +
        '</div>' +
        '<div class="card p-5"><h2 class="text-base font-bold text-slate-900 mb-3">Riwayat Izin Keluar</h2>' +
          (perms.length ? '<div class="space-y-3">' + perms.map(function (p) {
            return '<div class="p-4 rounded-xl border border-slate-200"><div class="flex justify-between gap-2"><p class="text-sm font-bold text-slate-900">' + esc(p.type) + '</p>' + ui.badge(p.status) + '</div><p class="text-xs text-slate-600 mt-1">' + esc(p.reason) + '</p><p class="text-[11px] text-slate-500 mt-2">' + fmt.date(p.outDate) + ' s/d ' + fmt.date(p.returnDate) + '</p></div>';
          }).join("") + '</div>' : '<p class="text-xs text-slate-500">Belum ada izin diajukan.</p>') +
        '</div>' +
      '</div>';
  }

  function renderHealth() {
    var c = global.IHSANKU.store.getStudentById(CHILD_ID);
    var logs = global.IHSANKU.store.get().healthLogs.filter(function (h) { return h.studentId === CHILD_ID; });

    document.getElementById("page-content").innerHTML =
      ui.pageHeading(
        "Rekam Kesehatan (UKS)",
        "Catatan pemeriksaan klinik pesantren dan informasi darurat.",
        '<a href="tel:+6281200001111" class="btn-secondary btn-sm">' + icon("phone", "w-4 h-4 text-rose-600") + ' Hubungi UKS</a>'
      ) +
      '<div class="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">' +
        ui.statCard({ label: "Golongan Darah", value: c.golDarah, icon: "heart", tone: "rose" }) +
        ui.statCard({ label: "Alergi Tercatat", value: c.alergi, icon: "alertTriangle", tone: "amber" }) +
        ui.statCard({ label: "Kunjungan UKS", value: logs.length + " kali", icon: "activity", tone: "emerald" }) +
      '</div>' +
      '<div class="table-wrap"><table class="data-table"><thead><tr><th>Tanggal</th><th>Keluhan / Jenis</th><th>Suhu</th><th>Penanganan</th><th>Petugas</th><th>Status</th></tr></thead><tbody>' +
        logs.map(function (h) {
          return '<tr><td>' + fmt.date(h.date) + '</td><td class="font-semibold text-slate-900">' + esc(h.complaint) + '</td><td>' + esc(h.temp) + '</td><td>' + esc(h.action) + '</td><td>' + esc(h.doctor) + '</td><td>' + ui.badge(h.status) + '</td></tr>';
        }).join("") +
      '</tbody></table></div>';
  }

  function renderNotifications() {
    var filter = "Semua";
    function draw() {
      var list = global.IHSANKU.store.get().notifications.filter(function (n) { return filter === "Semua" || n.category === filter; });
      var cats = ["Semua", "Tahfidz", "Keuangan", "Kedisiplinan", "Kesehatan"];
      document.getElementById("page-content").innerHTML =
        ui.pageHeading(
          "Pusat Notifikasi",
          "Informasi penting terbaru seputar ananda.",
          '<button type="button" id="btn-read-all" class="btn-secondary btn-sm">' + icon("check", "w-4 h-4") + ' Tandai Semua Dibaca</button>'
        ) +
        '<div class="flex flex-wrap gap-2 mb-5">' + cats.map(function (c) {
          return '<button type="button" data-ncat="' + c + '" class="px-3.5 py-1.5 rounded-xl text-xs font-semibold border ' + (filter === c ? "bg-teal-700 text-white border-teal-700" : "bg-white text-slate-600 border-slate-200") + '">' + c + '</button>';
        }).join("") + '</div>' +
        '<div class="space-y-3">' +
          list.map(function (n) {
            return (
              '<div class="card p-4 flex items-start justify-between gap-4 ' + (!n.read ? "border-l-4 border-l-teal-600 bg-teal-50/30" : "") + '">' +
                '<div>' +
                  '<div class="flex items-center gap-2 mb-1">' + ui.badge(n.category, "badge-teal") + (!n.read ? '<span class="badge-amber">Baru</span>' : '') + '</div>' +
                  '<h3 class="text-sm font-bold text-slate-900">' + esc(n.title) + '</h3>' +
                  '<p class="text-xs text-slate-600 mt-1">' + esc(n.body) + '</p>' +
                  '<p class="text-[11px] text-slate-400 mt-2">' + fmt.datetime(n.date) + '</p>' +
                '</div>' +
                (!n.read ? '<button type="button" data-read="' + esc(n.id) + '" class="btn-secondary btn-sm shrink-0">Tandai Dibaca</button>' : '') +
              '</div>'
            );
          }).join("") +
        '</div>';

      document.querySelectorAll("[data-ncat]").forEach(function (b) { b.addEventListener("click", function () { filter = b.getAttribute("data-ncat"); draw(); }); });
      document.querySelectorAll("[data-read]").forEach(function (b) {
        b.addEventListener("click", function () {
          var id = b.getAttribute("data-read");
          global.IHSANKU.store.update(function (s) {
            var nt = s.notifications.find(function (x) { return x.id === id; });
            if (nt) nt.read = true;
          });
          draw();
        });
      });
      document.getElementById("btn-read-all").addEventListener("click", function () {
        global.IHSANKU.store.update(function (s) { s.notifications.forEach(function (x) { x.read = true; }); });
        global.IHSANKU.toast("Semua notifikasi ditandai sudah dibaca.", "success");
        draw();
      });
    }
    draw();
  }

  function renderPayments() {
    var invs = global.IHSANKU.store.get().invoices;
    var unpaid = invs.filter(function (i) { return i.status !== "Lunas"; });
    var totalUnpaid = unpaid.reduce(function (a, b) { return a + b.amount; }, 0);

    document.getElementById("page-content").innerHTML =
      ui.pageHeading(
        "Tagihan & Pembayaran",
        "Total belum lunas: " + fmt.rupiah(totalUnpaid),
        '<a href="' + resolve("pages/wali/payment-history.html") + '" class="btn-secondary btn-sm">' + icon("receipt", "w-4 h-4") + ' Riwayat Bayar</a>'
      ) +
      '<div class="grid grid-cols-1 md:grid-cols-2 gap-4">' +
        (unpaid.length ? unpaid.map(function (inv) {
          return (
            '<div class="card p-5 flex flex-col justify-between gap-4">' +
              '<div>' +
                '<div class="flex items-center justify-between gap-2 mb-2"><span class="badge-slate">' + esc(inv.category) + '</span>' + ui.badge(inv.status) + '</div>' +
                '<h3 class="text-base font-bold text-slate-900">' + esc(inv.title) + '</h3>' +
                '<p class="text-xs text-slate-500 mt-1">No. Tagihan: ' + esc(inv.id) + ' · Jatuh tempo: ' + fmt.date(inv.dueDate) + '</p>' +
              '</div>' +
              '<div class="pt-3 border-t border-slate-100 flex items-center justify-between">' +
                '<span class="text-xl font-bold text-slate-900">' + fmt.rupiah(inv.amount) + '</span>' +
                '<a href="' + resolve("pages/wali/payment-detail.html?id=" + encodeURIComponent(inv.id)) + '" class="btn-primary btn-sm">Pilih &amp; Bayar ' + icon("arrowRight", "w-3.5 h-3.5") + '</a>' +
              '</div>' +
            '</div>'
          );
        }).join("") : '<div class="md:col-span-2">' + ui.emptyState("Tidak Ada Tagihan Aktif", "Semua kewajiban SPP dan biaya lain telah lunas.", "checkSquare") + '</div>') +
      '</div>';
  }

  function renderPaymentDetail() {
    var invId = global.IHSANKU.getQueryParam("id");
    var state = global.IHSANKU.store.get();
    var inv = state.invoices.find(function (i) { return i.id === invId; }) || state.invoices.find(function (i) { return i.status !== "Lunas"; }) || state.invoices[0];

    document.getElementById("page-content").innerHTML =
      ui.pageHeading(
        "Detail Pembayaran",
        "Tagihan " + inv.id,
        '<a href="' + resolve("pages/wali/payments.html") + '" class="btn-secondary btn-sm">' + icon("arrowLeft", "w-4 h-4") + ' Kembali</a>'
      ) +
      '<div class="grid grid-cols-1 lg:grid-cols-3 gap-6">' +
        '<div class="card p-6 lg:col-span-2 space-y-4">' +
          '<div class="flex items-center justify-between">' + ui.badge(inv.category, "badge-teal") + ui.badge(inv.status) + '</div>' +
          '<h2 class="text-xl font-bold text-slate-900">' + esc(inv.title) + '</h2>' +
          '<div class="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-2 text-sm">' +
            '<div class="flex justify-between"><span class="text-slate-500">Periode</span><span class="font-semibold">' + esc(inv.period) + '</span></div>' +
            '<div class="flex justify-between"><span class="text-slate-500">Jatuh Tempo</span><span class="font-semibold">' + fmt.date(inv.dueDate) + '</span></div>' +
            '<div class="flex justify-between"><span class="text-slate-500">Biaya Admin (Demo)</span><span class="font-semibold text-emerald-700">Rp 0</span></div>' +
            '<div class="flex justify-between pt-2 border-t border-slate-200 text-base font-bold"><span>Total Bayar</span><span class="text-teal-700">' + fmt.rupiah(inv.amount) + '</span></div>' +
          '</div>' +
          (inv.status !== "Lunas"
            ? '<div><label class="form-label">Metode Pembayaran (Simulasi)</label><select id="pay-method" class="select-field"><option value="VA BSI">Virtual Account BSI</option><option value="VA Mandiri">Virtual Account Mandiri</option><option value="QRIS">QRIS Pesantren</option></select></div>' +
              '<button type="button" id="btn-confirm-pay" class="btn-primary w-full py-3">Konfirmasi Pembayaran (Simulasi) ' + icon("check", "w-4 h-4") + '</button>'
            : '<div class="rounded-xl bg-emerald-50 border border-emerald-200 p-4 text-sm text-emerald-800">Tagihan ini sudah <strong>Lunas</strong> pada ' + fmt.datetime(inv.paidAt) + ' melalui ' + esc(inv.method) + ' (Ref: ' + esc(inv.refNo) + ').</div>') +
        '</div>' +
        '<div class="card p-5 text-center h-fit">' +
          '<p class="text-xs font-semibold uppercase text-slate-500 mb-3">Kode QRIS / VA Demo</p>' +
          global.IHSANKU.charts.qr("PAY-" + inv.id, 140) +
          '<p class="mt-3 text-xs text-slate-500">Tidak memotong saldo sungguhan. Hanya memperbarui status lokal di browser.</p>' +
        '</div>' +
      '</div>';

    var btnPay = document.getElementById("btn-confirm-pay");
    if (btnPay) {
      btnPay.addEventListener("click", function () {
        var method = document.getElementById("pay-method").value;
        var refNo = "PAY-SIM-" + Math.floor(100000 + Math.random() * 900000);
        global.IHSANKU.store.update(function (s) {
          var target = s.invoices.find(function (x) { return x.id === inv.id; });
          if (target) {
            target.status = "Lunas";
            target.paidAt = new Date().toISOString();
            target.method = method;
            target.refNo = refNo;
          }
        });
        global.IHSANKU.sync.enqueue("payment", "Pembayaran " + inv.title + " (" + method + ")");
        global.IHSANKU.toast("Pembayaran berhasil dikonfirmasi!", "success");
        setTimeout(function () { window.location.href = resolve("pages/wali/payment-history.html"); }, 500);
      });
    }
  }

  function renderPaymentHistory() {
    var paid = global.IHSANKU.store.get().invoices.filter(function (i) { return i.status === "Lunas"; });
    document.getElementById("page-content").innerHTML =
      ui.pageHeading("Riwayat Pembayaran", "Bukti pembayaran resmi yang telah lunas.") +
      '<div class="table-wrap"><table class="data-table"><thead><tr><th>Referensi</th><th>Tagihan</th><th>Metode</th><th>Waktu Bayar</th><th class="text-right">Nominal</th><th>Aksi</th></tr></thead><tbody>' +
        paid.map(function (p) {
          return '<tr><td class="font-mono text-xs">' + esc(p.refNo) + '</td><td class="font-semibold text-slate-900">' + esc(p.title) + '</td><td>' + ui.badge(p.method, "badge-sky") + '</td><td>' + fmt.datetime(p.paidAt) + '</td><td class="text-right font-bold text-emerald-700">' + fmt.rupiah(p.amount) + '</td><td><button type="button" data-receipt="' + esc(p.id) + '" class="btn-secondary btn-sm">Kuitansi</button></td></tr>';
        }).join("") +
      '</tbody></table></div>';

    document.querySelectorAll("[data-receipt]").forEach(function (b) {
      b.addEventListener("click", function () {
        var inv = paid.find(function (x) { return x.id === b.getAttribute("data-receipt"); });
        ui.showModal(
          "Kuitansi Pembayaran",
          '<div class="space-y-3 print-card p-2">' +
            '<div class="text-center border-b border-slate-200 pb-3"><p class="font-bold text-teal-800">PONDOK PESANTREN IHSANKU</p><p class="text-xs text-slate-500">Bukti Pembayaran Digital (Demo)</p></div>' +
            '<div class="space-y-1.5 text-sm"><div class="flex justify-between"><span class="text-slate-500">No. Referensi</span><span class="font-mono font-semibold">' + esc(inv.refNo) + '</span></div>' +
            '<div class="flex justify-between"><span class="text-slate-500">Item</span><span class="font-semibold">' + esc(inv.title) + '</span></div>' +
            '<div class="flex justify-between"><span class="text-slate-500">Metode</span><span>' + esc(inv.method) + '</span></div>' +
            '<div class="flex justify-between"><span class="text-slate-500">Tanggal</span><span>' + fmt.datetime(inv.paidAt) + '</span></div>' +
            '<div class="flex justify-between pt-2 border-t font-bold text-base"><span>Jumlah Lunas</span><span class="text-emerald-700">' + fmt.rupiah(inv.amount) + '</span></div></div>' +
          '</div>',
          '<button type="button" class="btn-secondary btn-sm" id="rc-close">Tutup</button><button type="button" class="btn-primary btn-sm" id="rc-print">' + icon("printer", "w-4 h-4") + ' Cetak</button>'
        );
        document.getElementById("rc-close").addEventListener("click", ui.closeModal);
        document.getElementById("rc-print").addEventListener("click", function () { window.print(); });
      });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    var page = document.body.getAttribute("data-page");
    var titles = {
      dashboard: "Dashboard Wali Santri",
      "child-profile": "Profil Anak",
      academic: "Laporan Akademik",
      tahfidz: "Progres Tahfidz",
      discipline: "Kedisiplinan",
      health: "Kesehatan (UKS)",
      notifications: "Notifikasi",
      payments: "Pembayaran SPP",
      "payment-detail": "Detail Pembayaran",
      "payment-history": "Riwayat Pembayaran"
    };
    var active = page === "payment-detail" ? "payments" : page;
    var session = global.IHSANKU.layout.initAppShell({ role: "wali", activeId: active, title: titles[page] || "Wali Santri" });
    if (!session) return;
    var map = {
      dashboard: renderDashboard,
      "child-profile": renderChildProfile,
      academic: renderAcademic,
      tahfidz: renderTahfidz,
      discipline: renderDiscipline,
      health: renderHealth,
      notifications: renderNotifications,
      payments: renderPayments,
      "payment-detail": renderPaymentDetail,
      "payment-history": renderPaymentHistory
    };
    if (map[page]) map[page](session);
  });
})(window);
