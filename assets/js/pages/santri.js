(function (global) {
  "use strict";
  var esc = global.IHSANKU.escapeHtml;
  var fmt = global.IHSANKU.fmt;
  var ui = global.IHSANKU.ui;
  var icon = global.IHSANKU.icon;
  var resolve = global.IHSANKU.resolveUrl;

  function renderDashboard(session) {
    var state = global.IHSANKU.store.get();
    var me = global.IHSANKU.store.getStudentById(session.id);
    var myLoans = state.books.filter(function (b) { return b.borrowerId === me.id && b.status === "Dipinjam"; });
    var recentTx = state.cashlessTx.slice(0, 4);
    var pct = Math.min(100, Math.round((me.capaianJuz / me.targetJuz) * 100));

    document.getElementById("page-content").innerHTML =
      ui.pageHeading(
        "Assalamu'alaikum, " + me.name.split(" ")[0],
        me.kelas + " · " + me.asrama + " Kamar " + me.kamar,
        '<a href="' + resolve("pages/santri/identity-card.html") + '" class="btn-secondary btn-sm">' + icon("idCard", "w-4 h-4") + ' Lihat Kartu Santri</a>'
      ) +
      '<div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">' +
        ui.statCard({ label: "Saldo Cashless", value: fmt.rupiah(me.saldoCashless), sub: "Limit harian " + fmt.rupiah(me.limitHarian), icon: "wallet", tone: "teal" }) +
        ui.statCard({ label: "Capaian Tahfidz", value: me.capaianJuz + " / " + me.targetJuz + " Juz", sub: pct + "% dari target tahunan", icon: "bookOpen", tone: "emerald" }) +
        ui.statCard({ label: "Pinjaman Buku", value: myLoans.length + " Buku", sub: myLoans.length ? "Jatuh tempo " + fmt.date(myLoans[0].dueDate) : "Tidak ada pinjaman aktif", icon: "graduation", tone: "sky" }) +
        ui.statCard({ label: "Poin Kedisiplinan", value: me.poinDisiplin + " / 100", sub: "Predikat Baik", icon: "shield", tone: "amber" }) +
      '</div>' +
      '<div class="grid grid-cols-1 lg:grid-cols-3 gap-6">' +
        '<div class="card p-5 lg:col-span-2">' +
          '<div class="flex items-center justify-between mb-4">' +
            '<h2 class="text-base font-bold text-slate-900">Transaksi Cashless Terakhir</h2>' +
            '<a href="' + resolve("pages/santri/cashless.html") + '" class="text-xs font-semibold text-teal-700 hover:underline">Lihat Semua</a>' +
          '</div>' +
          '<div class="divide-y divide-slate-100">' +
            recentTx.map(function (tx) {
              var isCredit = tx.type === "credit";
              return (
                '<div class="py-3 flex items-center justify-between gap-3">' +
                  '<div class="min-w-0">' +
                    '<p class="text-sm font-semibold text-slate-800 truncate">' + esc(tx.merchant) + '</p>' +
                    '<p class="text-xs text-slate-500">' + esc(tx.note) + ' · ' + fmt.datetime(tx.date) + '</p>' +
                  '</div>' +
                  '<span class="text-sm font-bold shrink-0 ' + (isCredit ? "text-emerald-600" : "text-rose-600") + '">' + (isCredit ? "+" : "-") + fmt.rupiah(tx.amount) + '</span>' +
                '</div>'
              );
            }).join("") +
          '</div>' +
        '</div>' +
        '<div class="card p-5 flex flex-col justify-between gap-4">' +
          '<div>' +
            '<h2 class="text-base font-bold text-slate-900 mb-3">Target Hafalan Tahun Ini</h2>' +
            '<div class="flex justify-between text-xs text-slate-600 mb-1.5"><span>Progres</span><span class="font-bold text-teal-700">' + pct + '%</span></div>' +
            '<div class="w-full h-3 bg-slate-100 rounded-full overflow-hidden"><div class="h-full bg-teal-600 rounded-full" style="width:' + pct + '%"></div></div>' +
            '<p class="mt-3 text-xs text-slate-500">Pertahankan muroja\'ah harian bada Subuh bersama halaqah.</p>' +
          '</div>' +
          '<div class="rounded-xl bg-teal-50 border border-teal-100 p-3.5 text-xs text-teal-800">' +
            '<p class="font-bold mb-1">Akses Cepat</p>' +
            '<div class="flex flex-wrap gap-2 mt-2">' +
              '<a href="' + resolve("pages/santri/cashless.html") + '" class="badge-teal hover:opacity-80">QR Bayar</a>' +
              '<a href="' + resolve("pages/santri/library.html") + '" class="badge-teal hover:opacity-80">Pinjam Buku</a>' +
              '<a href="' + resolve("pages/santri/identity-card.html") + '" class="badge-teal hover:opacity-80">Kartu Digital</a>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';
  }

  function renderCashless(session) {
    var filter = "all";
    function draw() {
      var state = global.IHSANKU.store.get();
      var me = global.IHSANKU.store.getStudentById(session.id);
      var txs = state.cashlessTx.filter(function (t) { return filter === "all" || t.type === filter; });

      document.getElementById("page-content").innerHTML =
        ui.pageHeading("Dompet Cashless Santri", "Transaksi non-tunai kantin, koperasi, dan laundry pesantren.") +
        '<div class="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">' +
          '<div class="card p-6 bg-gradient-to-br from-teal-700 to-emerald-800 text-white lg:col-span-2 flex flex-col justify-between gap-6">' +
            '<div class="flex items-start justify-between">' +
              '<div>' +
                '<p class="text-xs uppercase tracking-wider text-teal-100">Saldo Tersedia</p>' +
                '<p class="mt-2 text-3xl sm:text-4xl font-bold">' + fmt.rupiah(me.saldoCashless) + '</p>' +
              '</div>' +
              '<span class="px-3 py-1 rounded-full bg-white/15 text-xs font-semibold">Limit: ' + fmt.rupiah(me.limitHarian) + '/hari</span>' +
            '</div>' +
            '<div class="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/15">' +
              '<div class="text-xs text-teal-100"><p class="font-semibold text-white">' + esc(me.name) + '</p><p>NIS ' + esc(me.id) + '</p></div>' +
              '<div class="flex gap-2">' +
                '<button type="button" id="btn-sim-pay" class="btn bg-amber-500 text-white hover:bg-amber-600 btn-sm">Simulasi Bayar Kantin</button>' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div class="card p-5 flex flex-col items-center justify-center text-center">' +
            '<p class="text-xs font-semibold uppercase tracking-wide text-slate-500 mb-3">QR Pembayaran Santri</p>' +
            global.IHSANKU.charts.qr("CASHLESS-" + me.id, 136) +
            '<p class="mt-3 text-xs font-mono text-slate-600">IHSK-' + esc(me.id) + '</p>' +
            '<p class="text-[11px] text-slate-400 mt-1">Tunjukkan di kasir kantin / koperasi (Demo Lokal)</p>' +
          '</div>' +
        '</div>' +
        '<div class="card p-5">' +
          '<div class="flex flex-wrap items-center justify-between gap-3 mb-4">' +
            '<h2 class="text-base font-bold text-slate-900">Riwayat Transaksi</h2>' +
            '<div class="flex gap-1.5">' +
              '<button type="button" data-tx-filter="all" class="btn-sm rounded-lg border ' + (filter === "all" ? "bg-teal-700 text-white border-teal-700" : "bg-white text-slate-600 border-slate-200") + '">Semua</button>' +
              '<button type="button" data-tx-filter="debit" class="btn-sm rounded-lg border ' + (filter === "debit" ? "bg-teal-700 text-white border-teal-700" : "bg-white text-slate-600 border-slate-200") + '">Pengeluaran</button>' +
              '<button type="button" data-tx-filter="credit" class="btn-sm rounded-lg border ' + (filter === "credit" ? "bg-teal-700 text-white border-teal-700" : "bg-white text-slate-600 border-slate-200") + '">Top Up</button>' +
            '</div>' +
          '</div>' +
          '<div class="table-wrap">' +
            '<table class="data-table"><thead><tr><th>Waktu</th><th>Merchant</th><th>Kategori</th><th>Catatan</th><th class="text-right">Nominal</th></tr></thead><tbody>' +
              txs.map(function (t) {
                var cr = t.type === "credit";
                return '<tr><td>' + fmt.datetime(t.date) + '</td><td class="font-semibold text-slate-900">' + esc(t.merchant) + '</td><td>' + ui.badge(t.category, cr ? "badge-emerald" : "badge-slate") + '</td><td>' + esc(t.note) + '</td><td class="text-right font-bold ' + (cr ? "text-emerald-600" : "text-rose-600") + '">' + (cr ? "+" : "-") + fmt.rupiah(t.amount) + '</td></tr>';
              }).join("") +
            '</tbody></table>' +
          '</div>' +
        '</div>';

      document.querySelectorAll("[data-tx-filter]").forEach(function (b) {
        b.addEventListener("click", function () { filter = b.getAttribute("data-tx-filter"); draw(); });
      });

      document.getElementById("btn-sim-pay").addEventListener("click", function () {
        ui.showModal(
          "Simulasi Pembayaran Cashless",
          '<form id="pay-kantin-form" class="space-y-4">' +
            '<div><label class="form-label">Merchant</label><select id="pk-merchant" class="select-field"><option value="Kantin Pesantren">Kantin Pesantren</option><option value="Koperasi Santri">Koperasi Santri</option><option value="Laundry Al-Ihsan">Laundry Al-Ihsan</option></select></div>' +
            '<div><label class="form-label">Nominal (Rp)</label><input id="pk-amount" type="number" min="1000" max="' + me.saldoCashless + '" value="15000" class="input-field" required></div>' +
            '<div><label class="form-label">Catatan</label><input id="pk-note" type="text" value="Pembelian makanan siang" class="input-field" required></div>' +
          '</form>',
          '<button type="button" class="btn-secondary btn-sm" id="pk-cancel">Batal</button>' +
          '<button type="button" class="btn-primary btn-sm" id="pk-submit">Bayar Sekarang</button>'
        );
        document.getElementById("pk-cancel").addEventListener("click", ui.closeModal);
        document.getElementById("pk-submit").addEventListener("click", function () {
          var amt = Number(document.getElementById("pk-amount").value || 0);
          var merchant = document.getElementById("pk-merchant").value;
          var note = document.getElementById("pk-note").value.trim();
          if (amt <= 0 || amt > me.saldoCashless) {
            global.IHSANKU.toast("Nominal tidak valid atau saldo kurang.", "error");
            return;
          }
          global.IHSANKU.store.update(function (s) {
            var st = s.students.find(function (x) { return x.id === me.id; });
            if (st) st.saldoCashless -= amt;
            s.cashlessTx.unshift({
              id: "TX-" + Math.floor(1000 + Math.random() * 9000),
              date: new Date().toISOString(),
              merchant: merchant,
              category: "Transaksi",
              type: "debit",
              amount: amt,
              note: note
            });
          });
          global.IHSANKU.sync.enqueue("cashless", "Pembayaran " + merchant + " " + fmt.rupiah(amt));
          ui.closeModal();
          global.IHSANKU.toast("Transaksi berhasil dicatat!", "success");
          draw();
        });
      });
    }
    draw();
  }

  function renderIdentityCard(session) {
    var me = global.IHSANKU.store.getStudentById(session.id);
    document.getElementById("page-content").innerHTML =
      ui.pageHeading(
        "Kartu Identitas Santri Digital",
        "Kartu resmi terintegrasi untuk absensi, perpustakaan, dan transaksi cashless.",
        '<button type="button" id="btn-flip-card" class="btn-secondary btn-sm no-print">' + icon("refresh", "w-4 h-4") + ' Balik Kartu</button>' +
        '<button type="button" id="btn-print-card" class="btn-primary btn-sm no-print">' + icon("printer", "w-4 h-4") + ' Cetak Kartu</button>'
      ) +
      '<div class="max-w-lg mx-auto">' +
        '<div class="flip-scene">' +
          '<div id="id-card-flip" class="flip-card h-80 sm:h-72">' +
            '<!-- Depan -->' +
            '<div class="flip-face absolute inset-0 rounded-3xl overflow-hidden shadow-xl print-card bg-gradient-to-br from-teal-800 via-teal-700 to-emerald-700 text-white p-6 flex flex-col justify-between">' +
              '<div class="flex items-center justify-between">' +
                '<div class="flex items-center gap-2.5">' +
                  '<img src="' + resolve("assets/img/logo-ihsanku.svg") + '" alt="IHSANKU" class="w-10 h-10 rounded-xl bg-white/10 p-0.5">' +
                  '<div><p class="font-bold tracking-wide text-sm">PONDOK PESANTREN IHSANKU</p><p class="text-[11px] text-teal-100">Kartu Tanda Santri Digital</p></div>' +
                '</div>' +
                '<span class="px-2.5 py-0.5 rounded-full bg-amber-400 text-amber-950 text-[10px] font-bold uppercase">Aktif</span>' +
              '</div>' +
              '<div class="flex items-center gap-4 my-2">' +
                '<div class="w-20 h-24 rounded-2xl bg-white/15 border border-white/30 flex items-center justify-center text-2xl font-bold shrink-0">' + esc(fmt.initials(me.name)) + '</div>' +
                '<div class="min-w-0">' +
                  '<p class="text-lg font-bold leading-snug">' + esc(me.name) + '</p>' +
                  '<p class="text-xs font-mono text-teal-100 mt-1">NIS: ' + esc(me.id) + '</p>' +
                  '<p class="text-xs text-teal-50 mt-2">' + esc(me.kelas) + ' · ' + esc(me.asrama) + ' (' + esc(me.kamar) + ')</p>' +
                  '<p class="text-xs text-teal-100">Gol. Darah: ' + esc(me.golDarah) + ' · Masuk: ' + fmt.date(me.tglMasuk) + '</p>' +
                '</div>' +
              '</div>' +
              '<div class="flex items-center justify-between text-[11px] text-teal-100 border-t border-white/20 pt-2.5">' +
                '<span>Wali: ' + esc(me.wali) + '</span>' +
                '<span>Berlaku s/d 2028</span>' +
              '</div>' +
            '</div>' +
            '<!-- Belakang -->' +
            '<div class="flip-face flip-back absolute inset-0 rounded-3xl overflow-hidden shadow-xl print-card bg-white border border-slate-200 p-6 flex flex-col items-center justify-center text-center">' +
              '<p class="text-xs font-semibold uppercase tracking-wider text-teal-700 mb-3">Kode QR Verifikasi Santri</p>' +
              global.IHSANKU.charts.qr("IDCARD-" + me.id + "-IHSANKU", 136) +
              '<p class="mt-3 font-mono text-xs font-bold text-slate-800">' + esc(me.id) + '</p>' +
              '<p class="mt-2 text-xs text-slate-500 max-w-xs">Kartu ini digunakan untuk verifikasi presensi, peminjaman perpustakaan, dan transaksi cashless di lingkungan pesantren.</p>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<p class="text-center text-xs text-slate-500 mt-4 no-print">Klik "Balik Kartu" untuk melihat kode QR verifikasi bagian belakang.</p>' +
      '</div>';

    document.getElementById("btn-flip-card").addEventListener("click", function () {
      document.getElementById("id-card-flip").classList.toggle("is-flipped");
    });
    document.getElementById("btn-print-card").addEventListener("click", function () { window.print(); });
  }

  function renderLibrary(session) {
    var query = "";
    var cat = "Semua";
    function draw() {
      var state = global.IHSANKU.store.get();
      var cats = ["Semua", "Fiqih", "Hadits", "Tahfidz", "Sejarah Islam", "Sains"];
      var filtered = state.books.filter(function (b) {
        var matchCat = cat === "Semua" || b.category === cat;
        var q = query.toLowerCase();
        var matchQ = !q || b.title.toLowerCase().indexOf(q) !== -1 || b.author.toLowerCase().indexOf(q) !== -1;
        return matchCat && matchQ;
      });
      var myLoans = state.books.filter(function (b) { return b.borrowerId === session.id && b.status === "Dipinjam"; });

      document.getElementById("page-content").innerHTML =
        ui.pageHeading("Perpustakaan Digital Pesantren", "Cari katalog kitab, buku pelajaran, dan kelola peminjaman aktif.") +
        '<div class="grid grid-cols-1 lg:grid-cols-4 gap-6">' +
          '<div class="lg:col-span-3 space-y-4">' +
            '<div class="card p-4 flex flex-col sm:flex-row gap-3">' +
              '<div class="relative flex-1"><input id="lib-search" type="search" value="' + esc(query) + '" placeholder="Cari judul buku atau penulis..." class="input-field"></div>' +
              '<select id="lib-cat" class="select-field sm:w-48">' + cats.map(function (c) { return '<option value="' + esc(c) + '"' + (c === cat ? " selected" : "") + '>' + esc(c) + '</option>'; }).join("") + '</select>' +
            '</div>' +
            '<div class="grid grid-cols-1 sm:grid-cols-2 gap-4">' +
              (filtered.length ? filtered.map(function (b) {
                var isMine = b.borrowerId === session.id && b.status === "Dipinjam";
                return (
                  '<div class="card p-5 flex flex-col justify-between gap-3">' +
                    '<div>' +
                      '<div class="flex items-center justify-between gap-2 mb-2">' +
                        '<span class="badge-slate">' + esc(b.category) + '</span>' +
                        ui.badge(b.status) +
                      '</div>' +
                      '<h3 class="text-sm font-bold text-slate-900">' + esc(b.title) + '</h3>' +
                      '<p class="text-xs text-slate-500 mt-1">' + esc(b.author) + ' · ' + esc(b.rack) + '</p>' +
                    '</div>' +
                    '<div class="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">' +
                      '<span class="text-[11px] text-slate-500">' + (b.dueDate ? "Kembali: " + fmt.date(b.dueDate) : "Siap dipinjam 7 hari") + '</span>' +
                      (b.status === "Tersedia"
                        ? '<button type="button" data-borrow="' + esc(b.id) + '" class="btn-primary btn-sm">Pinjam</button>'
                        : (isMine ? '<button type="button" data-return="' + esc(b.id) + '" class="btn-secondary btn-sm">Kembalikan</button>' : '<span class="text-xs text-slate-400">Dipinjam santri lain</span>')) +
                    '</div>' +
                  '</div>'
                );
              }).join("") : '<div class="sm:col-span-2">' + ui.emptyState("Buku tidak ditemukan", "Coba ubah kata kunci atau kategori.", "bookOpen") + '</div>') +
            '</div>' +
          '</div>' +
          '<div class="card p-5 h-fit">' +
            '<h2 class="text-sm font-bold text-slate-900 mb-3">Pinjaman Saya (' + myLoans.length + ')</h2>' +
            (myLoans.length
              ? '<div class="space-y-3">' + myLoans.map(function (l) {
                  return '<div class="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs"><p class="font-bold text-slate-900">' + esc(l.title) + '</p><p class="text-amber-800 mt-1">Batas kembali: ' + fmt.date(l.dueDate) + '</p></div>';
                }).join("") + '</div>'
              : '<p class="text-xs text-slate-500">Belum ada buku yang sedang dipinjam.</p>') +
          '</div>' +
        '</div>';

      document.getElementById("lib-search").addEventListener("input", function (e) { query = e.target.value; draw(); });
      document.getElementById("lib-cat").addEventListener("change", function (e) { cat = e.target.value; draw(); });
      document.querySelectorAll("[data-borrow]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var id = btn.getAttribute("data-borrow");
          var due = new Date(Date.now() + 7 * 86400000).toISOString().slice(0, 10);
          global.IHSANKU.store.update(function (s) {
            var bk = s.books.find(function (x) { return x.id === id; });
            if (bk) { bk.status = "Dipinjam"; bk.borrowerId = session.id; bk.dueDate = due; }
          });
          global.IHSANKU.toast("Buku berhasil dipinjam!", "success");
          draw();
        });
      });
      document.querySelectorAll("[data-return]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var id = btn.getAttribute("data-return");
          global.IHSANKU.store.update(function (s) {
            var bk = s.books.find(function (x) { return x.id === id; });
            if (bk) { bk.status = "Tersedia"; bk.borrowerId = null; bk.dueDate = null; }
          });
          global.IHSANKU.toast("Buku berhasil dikembalikan.", "info");
          draw();
        });
      });
    }
    draw();
  }

  document.addEventListener("DOMContentLoaded", function () {
    var page = document.body.getAttribute("data-page");
    var titleMap = {
      dashboard: "Dashboard Santri",
      cashless: "Dompet Cashless",
      "identity-card": "Kartu Santri Digital",
      library: "Perpustakaan Pesantren"
    };
    var session = global.IHSANKU.layout.initAppShell({ role: "santri", activeId: page, title: titleMap[page] || "Santri" });
    if (!session) return;
    if (page === "dashboard") renderDashboard(session);
    else if (page === "cashless") renderCashless(session);
    else if (page === "identity-card") renderIdentityCard(session);
    else if (page === "library") renderLibrary(session);
  });
})(window);
