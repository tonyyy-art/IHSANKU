(function (global) {
  "use strict";
  var esc = global.IHSANKU.escapeHtml;
  var fmt = global.IHSANKU.fmt;
  var ui = global.IHSANKU.ui;
  var icon = global.IHSANKU.icon;
  var resolve = global.IHSANKU.resolveUrl;

  function renderDashboard() {
    var s = global.IHSANKU.store.get();
    var avgAkad = (s.students.reduce(function (a, b) { return a + b.rataAkademik; }, 0) / s.students.length).toFixed(1);
    var avgHadir = Math.round(s.students.reduce(function (a, b) { return a + b.hadirPct; }, 0) / s.students.length);
    var paidAmt = s.invoices.filter(function (i) { return i.status === "Lunas"; }).reduce(function (a, b) { return a + b.amount; }, 0);

    document.getElementById("page-content").innerHTML =
      ui.pageHeading(
        "Dashboard Eksekutif Pimpinan",
        "Ikhtisar kinerja akademik, presensi, asrama, dan keuangan pesantren.",
        '<a href="' + resolve("pages/pimpinan/reports.html") + '" class="btn-primary btn-sm">' + icon("barChart", "w-4 h-4") + ' Pusat Laporan</a>'
      ) +
      '<div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">' +
        ui.statCard({ label: "Total Santri Aktif", value: s.students.length + " Santri", sub: "Sampel data demo", icon: "users", tone: "purple" }) +
        ui.statCard({ label: "Rata-rata Akademik", value: avgAkad, sub: "Target minimal 82.0", icon: "graduation", tone: "indigo" }) +
        ui.statCard({ label: "Tingkat Kehadiran", value: avgHadir + "%", sub: "Akumulasi semester", icon: "checkSquare", tone: "emerald" }) +
        ui.statCard({ label: "SPP Terbayar (Sampel)", value: fmt.rupiah(paidAmt), sub: "Periode berjalan", icon: "wallet", tone: "teal" }) +
      '</div>' +
      '<div class="grid grid-cols-1 lg:grid-cols-2 gap-6">' +
        '<div class="card p-5"><h2 class="text-sm font-bold text-slate-900 mb-3">Tren Kehadiran Bulanan (%)</h2>' + global.IHSANKU.charts.bar(s.monthlyAttendance, { maxValue: 100, unit: "%", barColor: "#0f766e" }) + '</div>' +
        '<div class="card p-5"><h2 class="text-sm font-bold text-slate-900 mb-3">Realisasi Penerimaan Keuangan (Juta Rp)</h2>' + global.IHSANKU.charts.bar(s.monthlyFinance, { barColor: "#7c3aed" }) + '</div>' +
      '</div>';
  }

  function renderReports() {
    var items = [
      { title: "Laporan Akademik", desc: "Rata-rata mata pelajaran, capaian nilai akhir & peringkat santri.", href: "pages/pimpinan/academic-reports.html", icon: "graduation", badge: "Akademik" },
      { title: "Laporan Administrasi", desc: "Rekap perizinan, pelanggaran asrama, dan kepatuhan patroli LBS.", href: "pages/pimpinan/admin-reports.html", icon: "shield", badge: "Asrama" },
      { title: "Rekap Presensi", desc: "Statistik kehadiran bulanan per kelas dan persentase alpa/izin.", href: "pages/pimpinan/attendance-summary.html", icon: "checkSquare", badge: "Presensi" },
      { title: "Rekap Keuangan", desc: "Status pelunasan SPP, tunggakan, dan ringkasan penerimaan.", href: "pages/pimpinan/finance-summary.html", icon: "wallet", badge: "Keuangan" },
      { title: "Rekap Data Santri", desc: "Demografi santri per gedung asrama, kelas, dan status aktif.", href: "pages/pimpinan/student-summary.html", icon: "users", badge: "Demografi" }
    ];
    document.getElementById("page-content").innerHTML =
      ui.pageHeading("Pusat Laporan Eksekutif", "Pilih modul laporan untuk melihat analisis lengkap dan ekspor CSV.") +
      '<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">' +
        items.map(function (it) {
          return '<a href="' + resolve(it.href) + '" class="card p-5 card-hover flex flex-col justify-between gap-4">' +
            '<div><div class="flex justify-between items-center mb-3"><div class="w-10 h-10 rounded-xl bg-purple-50 text-purple-700 flex items-center justify-center">' + icon(it.icon, "w-5 h-5") + '</div><span class="badge-purple">' + it.badge + '</span></div>' +
            '<h3 class="text-base font-bold text-slate-900">' + it.title + '</h3><p class="text-xs text-slate-500 mt-1">' + it.desc + '</p></div>' +
            '<span class="text-xs font-semibold text-teal-700 inline-flex items-center gap-1">Buka Laporan ' + icon("arrowRight", "w-3.5 h-3.5") + '</span>' +
          '</a>';
        }).join("") +
      '</div>';
  }

  function renderAcademicReports() {
    var s = global.IHSANKU.store.get();
    var sorted = s.students.slice().sort(function (a, b) { return b.rataAkademik - a.rataAkademik; });
    document.getElementById("page-content").innerHTML =
      ui.pageHeading("Laporan Akademik", "Peringkat rata-rata akademik dan capaian tahfidz.", '<button type="button" id="btn-exp-akad" class="btn-primary btn-sm">' + icon("download", "w-4 h-4") + ' Ekspor CSV</button>') +
      '<div class="card p-5 mb-6">' + global.IHSANKU.charts.bar(sorted.map(function (st) { return { label: st.name.split(" ")[0], value: st.rataAkademik }; }), { maxValue: 100, barColor: "#4f46e5" }) + '</div>' +
      '<div class="table-wrap"><table class="data-table"><thead><tr><th>Rank</th><th>Santri</th><th>Kelas</th><th>Rata-rata</th><th>Tahfidz (Juz)</th><th>Predikat</th></tr></thead><tbody>' +
        sorted.map(function (st, i) {
          return '<tr><td class="font-bold">#' + (i + 1) + '</td><td class="font-semibold text-slate-900">' + esc(st.name) + '</td><td>' + esc(st.kelas) + '</td><td class="font-bold text-indigo-700">' + st.rataAkademik + '</td><td>' + st.capaianJuz + ' / ' + st.targetJuz + '</td><td>' + ui.badge(fmt.gradePredicate(st.rataAkademik), "badge-emerald") + '</td></tr>';
        }).join("") +
      '</tbody></table></div>';
    document.getElementById("btn-exp-akad").addEventListener("click", function () {
      global.IHSANKU.exportToCsv("laporan-akademik-ihsanku.csv", ["Rank", "NIS", "Nama", "Kelas", "Rata-rata", "Tahfidz Juz"], sorted.map(function (st, i) { return [i + 1, st.id, st.name, st.kelas, st.rataAkademik, st.capaianJuz]; }));
      global.IHSANKU.toast("CSV laporan akademik diunduh.", "success");
    });
  }

  function renderAdminReports() {
    var s = global.IHSANKU.store.get();
    var checked = s.patrolCheckpoints.filter(function (c) { return c.checkedIn; }).length;
    document.getElementById("page-content").innerHTML =
      ui.pageHeading("Laporan Administrasi & Asrama", "Ringkasan kepatuhan patroli, perizinan, dan pelanggaran.") +
      '<div class="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">' +
        ui.statCard({ label: "Kepatuhan Patroli", value: Math.round((checked / s.patrolCheckpoints.length) * 100) + "%", sub: checked + "/" + s.patrolCheckpoints.length + " checkpoint", icon: "mapPin", tone: "teal" }) +
        ui.statCard({ label: "Total Perizinan", value: s.permissions.length, icon: "fileCheck", tone: "sky" }) +
        ui.statCard({ label: "Total Pelanggaran", value: s.violations.length, icon: "alertTriangle", tone: "amber" }) +
      '</div>' +
      '<div class="table-wrap"><table class="data-table"><thead><tr><th>ID</th><th>Santri</th><th>Jenis Izin</th><th>Jadwal</th><th>Status</th></tr></thead><tbody>' +
        s.permissions.map(function (p) {
          return '<tr><td class="font-mono text-xs">' + esc(p.id) + '</td><td class="font-semibold text-slate-900">' + esc(p.studentName) + '</td><td>' + esc(p.type) + '</td><td>' + fmt.date(p.outDate) + ' - ' + fmt.date(p.returnDate) + '</td><td>' + ui.badge(p.status) + '</td></tr>';
        }).join("") +
      '</tbody></table></div>';
  }

  function renderAttendanceSummary() {
    var s = global.IHSANKU.store.get();
    document.getElementById("page-content").innerHTML =
      ui.pageHeading("Rekap Presensi Keseluruhan", "Monitoring tren kehadiran santri per bulan.") +
      '<div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">' +
        '<div class="card p-5"><h2 class="text-sm font-bold text-slate-900 mb-3">Tren Kehadiran (%)</h2>' + global.IHSANKU.charts.bar(s.monthlyAttendance, { maxValue: 100, unit: "%", barColor: "#059669" }) + '</div>' +
        '<div class="card p-5"><h2 class="text-sm font-bold text-slate-900 mb-3">Distribusi Status Sesi Terbaru</h2>' + global.IHSANKU.charts.donut([
          { label: "Hadir", value: s.attendanceRecords.reduce(function (a, b) { return a + b.hadir; }, 0), color: "#059669" },
          { label: "Izin", value: s.attendanceRecords.reduce(function (a, b) { return a + b.izin; }, 0), color: "#d97706" },
          { label: "Sakit", value: s.attendanceRecords.reduce(function (a, b) { return a + b.sakit; }, 0), color: "#0284c7" },
          { label: "Alpa", value: s.attendanceRecords.reduce(function (a, b) { return a + b.alpa; }, 0), color: "#e11d48" }
        ], "Entri") + '</div>' +
      '</div>';
  }

  function renderFinanceSummary() {
    var s = global.IHSANKU.store.get();
    var lunas = s.invoices.filter(function (i) { return i.status === "Lunas"; });
    var belum = s.invoices.filter(function (i) { return i.status !== "Lunas"; });
    var sumL = lunas.reduce(function (a, b) { return a + b.amount; }, 0);
    var sumB = belum.reduce(function (a, b) { return a + b.amount; }, 0);

    document.getElementById("page-content").innerHTML =
      ui.pageHeading("Rekap Keuangan Pesantren", "Realisasi SPP dan daftar tagihan aktif.", '<button type="button" id="btn-exp-fin" class="btn-primary btn-sm">' + icon("download", "w-4 h-4") + ' Ekspor CSV</button>') +
      '<div class="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">' +
        ui.statCard({ label: "Total Lunas (Sampel)", value: fmt.rupiah(sumL), icon: "checkSquare", tone: "emerald" }) +
        ui.statCard({ label: "Menunggu Bayar", value: fmt.rupiah(sumB), icon: "clock", tone: "rose" }) +
        ui.statCard({ label: "Collection Rate", value: Math.round((sumL / Math.max(1, sumL + sumB)) * 100) + "%", icon: "wallet", tone: "teal" }) +
      '</div>' +
      '<div class="table-wrap"><table class="data-table"><thead><tr><th>No. Tagihan</th><th>Item</th><th>Periode</th><th>Nominal</th><th>Status</th></tr></thead><tbody>' +
        s.invoices.map(function (inv) {
          return '<tr><td class="font-mono text-xs">' + esc(inv.id) + '</td><td class="font-semibold text-slate-900">' + esc(inv.title) + '</td><td>' + esc(inv.period) + '</td><td class="font-bold">' + fmt.rupiah(inv.amount) + '</td><td>' + ui.badge(inv.status) + '</td></tr>';
        }).join("") +
      '</tbody></table></div>';
    document.getElementById("btn-exp-fin").addEventListener("click", function () {
      global.IHSANKU.exportToCsv("rekap-keuangan-ihsanku.csv", ["ID", "Item", "Periode", "Nominal", "Status"], s.invoices.map(function (inv) { return [inv.id, inv.title, inv.period, inv.amount, inv.status]; }));
      global.IHSANKU.toast("CSV rekap keuangan diunduh.", "success");
    });
  }

  function renderStudentSummary() {
    var s = global.IHSANKU.store.get();
    var male = s.students.filter(function (x) { return x.gender === "L"; }).length;
    var female = s.students.filter(function (x) { return x.gender === "P"; }).length;
    var fatih = s.students.filter(function (x) { return x.asrama === "Gedung Al-Fatih"; }).length;
    var nur = s.students.filter(function (x) { return x.asrama === "Gedung An-Nur"; }).length;

    document.getElementById("page-content").innerHTML =
      ui.pageHeading("Rekap Data Santri", "Demografi santri berdasarkan gender dan penempatan asrama.", '<button type="button" id="btn-exp-st" class="btn-primary btn-sm">' + icon("download", "w-4 h-4") + ' Ekspor CSV</button>') +
      '<div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">' +
        '<div class="card p-5"><h2 class="text-sm font-bold text-slate-900 mb-3">Distribusi Asrama</h2>' + global.IHSANKU.charts.donut([{ label: "Gedung Al-Fatih", value: fatih, color: "#0f766e" }, { label: "Gedung An-Nur", value: nur, color: "#0284c7" }], "Santri") + '</div>' +
        '<div class="card p-5"><h2 class="text-sm font-bold text-slate-900 mb-3">Distribusi Putra / Putri</h2>' + global.IHSANKU.charts.donut([{ label: "Putra (L)", value: male, color: "#4f46e5" }, { label: "Putri (P)", value: female, color: "#d97706" }], "Santri") + '</div>' +
      '</div>' +
      '<div class="table-wrap"><table class="data-table"><thead><tr><th>NIS</th><th>Nama</th><th>L/P</th><th>Kelas</th><th>Asrama</th><th>Status</th></tr></thead><tbody>' +
        s.students.map(function (st) {
          return '<tr><td class="font-mono text-xs">' + esc(st.id) + '</td><td class="font-semibold text-slate-900">' + esc(st.name) + '</td><td>' + st.gender + '</td><td>' + esc(st.kelas) + '</td><td>' + esc(st.asrama) + '</td><td>' + ui.badge(st.status) + '</td></tr>';
        }).join("") +
      '</tbody></table></div>';
    document.getElementById("btn-exp-st").addEventListener("click", function () {
      global.IHSANKU.exportToCsv("rekap-santri-ihsanku.csv", ["NIS", "Nama", "Gender", "Kelas", "Asrama", "Status"], s.students.map(function (st) { return [st.id, st.name, st.gender, st.kelas, st.asrama, st.status]; }));
      global.IHSANKU.toast("CSV rekap santri diunduh.", "success");
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    var page = document.body.getAttribute("data-page");
    var titles = {
      dashboard: "Dashboard Pimpinan",
      reports: "Pusat Laporan",
      "academic-reports": "Laporan Akademik",
      "admin-reports": "Laporan Administrasi",
      "attendance-summary": "Rekap Presensi",
      "finance-summary": "Rekap Keuangan",
      "student-summary": "Rekap Santri"
    };
    var session = global.IHSANKU.layout.initAppShell({ role: "pimpinan", activeId: page, title: titles[page] || "Pimpinan" });
    if (!session) return;
    var map = {
      dashboard: renderDashboard,
      reports: renderReports,
      "academic-reports": renderAcademicReports,
      "admin-reports": renderAdminReports,
      "attendance-summary": renderAttendanceSummary,
      "finance-summary": renderFinanceSummary,
      "student-summary": renderStudentSummary
    };
    if (map[page]) map[page](session);
  });
})(window);
