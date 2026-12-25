(function (global) {
  "use strict";
  var esc = global.IHSANKU.escapeHtml;
  var fmt = global.IHSANKU.fmt;
  var ui = global.IHSANKU.ui;
  var icon = global.IHSANKU.icon;
  var resolve = global.IHSANKU.resolveUrl;

  function renderDashboard() {
    var s = global.IHSANKU.store.get();
    var pendingPerm = s.permissions.filter(function (p) { return p.status === "Menunggu"; }).length;
    var checked = s.patrolCheckpoints.filter(function (c) { return c.checkedIn; }).length;

    document.getElementById("page-content").innerHTML =
      ui.pageHeading(
        "Dashboard Musyrif Asrama",
        "Pengawasan harian Gedung Al-Fatih & perizinan santri.",
        '<a href="' + resolve("pages/musyrif/patrol-lbs.html") + '" class="btn-accent btn-sm">' + icon("mapPin", "w-4 h-4") + ' Mulai Patroli LBS</a>'
      ) +
      '<div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">' +
        ui.statCard({ label: "Santri Binaan", value: s.students.length, sub: "Seluruh kamar terpantau", icon: "users", tone: "amber" }) +
        ui.statCard({ label: "Izin Menunggu", value: pendingPerm, sub: "Perlu persetujuan", icon: "fileCheck", tone: pendingPerm ? "rose" : "emerald" }) +
        ui.statCard({ label: "Titik Patroli", value: checked + " / " + s.patrolCheckpoints.length, sub: "Sesi malam ini", icon: "mapPin", tone: "teal" }) +
        ui.statCard({ label: "Pelanggaran", value: s.violations.length, sub: "Total tercatat", icon: "alertTriangle", tone: "purple" }) +
      '</div>' +
      '<div class="grid grid-cols-1 lg:grid-cols-2 gap-6">' +
        '<div class="card p-5"><div class="flex justify-between items-center mb-3"><h2 class="text-base font-bold text-slate-900">Pengajuan Izin Terbaru</h2><a href="' + resolve("pages/musyrif/permissions.html") + '" class="text-xs font-semibold text-teal-700 hover:underline">Kelola</a></div>' +
          '<div class="space-y-3">' + s.permissions.slice(0, 3).map(function (p) {
            return '<div class="p-3.5 rounded-xl border border-slate-200 flex items-center justify-between gap-2"><div><p class="text-sm font-bold text-slate-900">' + esc(p.studentName) + '</p><p class="text-xs text-slate-500">' + esc(p.type) + ' · ' + fmt.date(p.outDate) + '</p></div>' + ui.badge(p.status) + '</div>';
          }).join("") + '</div></div>' +
        '<div class="card p-5"><div class="flex justify-between items-center mb-3"><h2 class="text-base font-bold text-slate-900">Log Patroli Terakhir</h2><a href="' + resolve("pages/musyrif/patrol-lbs.html") + '" class="text-xs font-semibold text-teal-700 hover:underline">Buka Peta</a></div>' +
          '<div class="space-y-3">' + s.patrolLogs.slice(0, 3).map(function (l) {
            return '<div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs"><div class="flex justify-between"><span class="font-bold text-slate-900">' + esc(l.checkpointName) + '</span><span class="text-slate-400">' + fmt.datetime(l.time) + '</span></div><p class="text-slate-600 mt-1">' + esc(l.note) + '</p></div>';
          }).join("") + '</div></div>' +
      '</div>';
  }

  function renderStudents() {
    var asrama = "Semua";
    function draw() {
      var list = global.IHSANKU.store.get().students.filter(function (st) { return asrama === "Semua" || st.asrama === asrama; });
      document.getElementById("page-content").innerHTML =
        ui.pageHeading("Daftar Santri Asrama", "Filter berdasarkan gedung asrama dan kamar.") +
        '<div class="flex gap-2 mb-5">' + ["Semua", "Gedung Al-Fatih", "Gedung An-Nur"].map(function (g) {
          return '<button type="button" data-gd="' + g + '" class="px-3.5 py-2 rounded-xl text-xs font-semibold border ' + (asrama === g ? "bg-teal-700 text-white border-teal-700" : "bg-white text-slate-600 border-slate-200") + '">' + g + '</button>';
        }).join("") + '</div>' +
        '<div class="table-wrap"><table class="data-table"><thead><tr><th>NIS</th><th>Nama Santri</th><th>Gedung / Kamar</th><th>Wali</th><th>Poin</th><th>Status</th><th>Aksi</th></tr></thead><tbody>' +
          list.map(function (st) {
            return '<tr><td class="font-mono text-xs">' + esc(st.id) + '</td><td class="font-semibold text-slate-900">' + esc(st.name) + '</td><td>' + esc(st.asrama) + ' · ' + esc(st.kamar) + '</td><td>' + esc(st.wali) + '</td><td class="font-bold">' + st.poinDisiplin + '</td><td>' + ui.badge(st.status) + '</td><td><a href="' + resolve("pages/musyrif/student-detail.html?id=" + encodeURIComponent(st.id)) + '" class="btn-secondary btn-sm">Detail</a></td></tr>';
          }).join("") +
        '</tbody></table></div>';
      document.querySelectorAll("[data-gd]").forEach(function (b) { b.addEventListener("click", function () { asrama = b.getAttribute("data-gd"); draw(); }); });
    }
    draw();
  }

  function renderStudentDetail() {
    var st = global.IHSANKU.store.getStudentById(global.IHSANKU.getQueryParam("id"));
    var s = global.IHSANKU.store.get();
    var perms = s.permissions.filter(function (p) { return p.studentId === st.id; });
    var viols = s.violations.filter(function (v) { return v.studentId === st.id; });
    document.getElementById("page-content").innerHTML =
      ui.pageHeading(st.name, st.asrama + " · Kamar " + st.kamar + " · Wali: " + st.wali, '<a href="' + resolve("pages/musyrif/students.html") + '" class="btn-secondary btn-sm">Kembali</a>') +
      '<div class="grid grid-cols-1 lg:grid-cols-2 gap-6">' +
        '<div class="card p-5"><h2 class="text-base font-bold text-slate-900 mb-3">Riwayat Perizinan (' + perms.length + ')</h2>' + (perms.length ? perms.map(function (p) { return '<div class="p-3 rounded-xl border border-slate-200 mb-2 text-xs"><div class="flex justify-between"><strong>' + esc(p.type) + '</strong>' + ui.badge(p.status) + '</div><p class="text-slate-600 mt-1">' + esc(p.reason) + '</p></div>'; }).join("") : '<p class="text-xs text-slate-500">Belum ada izin.</p>') + '</div>' +
        '<div class="card p-5"><h2 class="text-base font-bold text-slate-900 mb-3">Riwayat Pelanggaran (' + viols.length + ')</h2>' + (viols.length ? viols.map(function (v) { return '<div class="p-3 rounded-xl border border-slate-200 mb-2 text-xs"><div class="flex justify-between"><strong>' + esc(v.category) + '</strong>' + ui.badge(v.severity) + '</div><p class="text-slate-600 mt-1">' + esc(v.description) + '</p></div>'; }).join("") : '<p class="text-xs text-slate-500">Nihil pelanggaran.</p>') + '</div>' +
      '</div>';
  }

  function renderPatrolLbs() {
    var activeId = "CP-3";
    function draw() {
      var s = global.IHSANKU.store.get();
      var cps = s.patrolCheckpoints;
      var activeCp = cps.find(function (c) { return c.id === activeId; }) || cps[0];
      document.getElementById("page-content").innerHTML =
        ui.pageHeading("Patroli Asrama Berbasis LBS", "Check-in lokasi titik pantau menggunakan GPS perangkat atau simulasi lokal.") +
        '<div class="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">' +
          '<div class="card p-5 lg:col-span-2">' +
            '<div class="flex items-center justify-between mb-3"><h2 class="text-sm font-bold text-slate-900">Denah Area Pesantren (Offline SVG Map)</h2><span class="badge-teal">Zero Map CDN</span></div>' +
            global.IHSANKU.charts.dormMap(cps, activeId) +
            '<p class="text-[11px] text-slate-500 mt-2">Hijau = Sudah diperiksa · Oranye = Titik terpilih · Abu = Belum diperiksa</p>' +
          '</div>' +
          '<div class="card p-5 space-y-4">' +
            '<h2 class="text-sm font-bold text-slate-900">Check-in Titik Patroli</h2>' +
            '<div><label class="form-label">Pilih Checkpoint</label><select id="lbs-cp" class="select-field">' +
              cps.map(function (c) { return '<option value="' + c.id + '"' + (c.id === activeId ? " selected" : "") + '>' + esc(c.name) + (c.checkedIn ? " ✓" : "") + '</option>'; }).join("") +
            '</select></div>' +
            '<div class="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1">' +
              '<p><span class="text-slate-500">Koordinat acuan:</span> <span class="font-mono font-semibold">' + activeCp.lat + ', ' + activeCp.lng + '</span></p>' +
              '<p><span class="text-slate-500">Status:</span> ' + (activeCp.checkedIn ? "Sudah diperiksa" : "Belum diperiksa") + '</p>' +
            '</div>' +
            '<div><label class="form-label">Catatan Situasi</label><textarea id="lbs-note" rows="3" class="input-field" placeholder="Contoh: Lampu koridor menyala, kondisi kondusif..."></textarea></div>' +
            '<button type="button" id="btn-checkin-lbs" class="btn-primary w-full">' + icon("mapPin", "w-4 h-4") + ' Check-in Sekarang</button>' +
          '</div>' +
        '</div>' +
        '<div class="table-wrap"><table class="data-table"><thead><tr><th>Waktu</th><th>Checkpoint</th><th>Koordinat</th><th>Akurasi</th><th>Catatan</th></tr></thead><tbody>' +
          s.patrolLogs.map(function (l) {
            return '<tr><td>' + fmt.datetime(l.time) + '</td><td class="font-semibold text-slate-900">' + esc(l.checkpointName) + '</td><td class="font-mono text-xs">' + esc(l.coords) + '</td><td>' + esc(l.accuracy) + '</td><td>' + esc(l.note) + '</td></tr>';
          }).join("") +
        '</tbody></table></div>';

      document.getElementById("lbs-cp").addEventListener("change", function (e) { activeId = e.target.value; draw(); });
      document.getElementById("btn-checkin-lbs").addEventListener("click", function () {
        var note = document.getElementById("lbs-note").value.trim() || "Kondisi aman dan kondusif.";
        function saveLog(coords, acc) {
          global.IHSANKU.store.update(function (st) {
            var cp = st.patrolCheckpoints.find(function (x) { return x.id === activeCp.id; });
            if (cp) { cp.checkedIn = true; cp.lastCheck = new Date().toISOString(); cp.note = note; }
            st.patrolLogs.unshift({
              id: "PL-" + Date.now(),
              checkpointId: activeCp.id,
              checkpointName: activeCp.name,
              time: new Date().toISOString(),
              coords: coords,
              accuracy: acc,
              note: note
            });
          });
          global.IHSANKU.sync.enqueue("patrol", "Patroli LBS " + activeCp.name);
          global.IHSANKU.toast("Check-in patroli " + activeCp.name + " berhasil!", "success");
          draw();
        }
        if (navigator.geolocation) {
          navigator.geolocation.getCurrentPosition(
            function (pos) {
              saveLog(pos.coords.latitude.toFixed(5) + ", " + pos.coords.longitude.toFixed(5), Math.round(pos.coords.accuracy) + " m (GPS)");
            },
            function () {
              saveLog(activeCp.lat + ", " + activeCp.lng, "10 m (Simulasi)");
            },
            { timeout: 2000 }
          );
        } else {
          saveLog(activeCp.lat + ", " + activeCp.lng, "10 m (Simulasi)");
        }
      });
    }
    draw();
  }

  function renderPermissions(session) {
    function draw() {
      var list = global.IHSANKU.store.get().permissions.filter(function (p) { return p.status === "Menunggu" || p.status === "Disetujui"; });
      document.getElementById("page-content").innerHTML =
        ui.pageHeading(
          "Perizinan Santri",
          "Tinjau pengajuan izin keluar-masuk asrama.",
          '<a href="' + resolve("pages/musyrif/permission-request.html") + '" class="btn-primary btn-sm">' + icon("plusCircle", "w-4 h-4") + ' Ajukan Izin</a>' +
          '<a href="' + resolve("pages/musyrif/permission-history.html") + '" class="btn-secondary btn-sm">Riwayat</a>'
        ) +
        (list.length ? '<div class="grid grid-cols-1 md:grid-cols-2 gap-4">' + list.map(function (p) {
          return '<div class="card p-5 flex flex-col justify-between gap-4">' +
            '<div><div class="flex justify-between items-center mb-2">' + ui.badge(p.type, "badge-sky") + ui.badge(p.status) + '</div>' +
            '<h3 class="text-base font-bold text-slate-900">' + esc(p.studentName) + '</h3>' +
            '<p class="text-xs text-slate-600 mt-1">' + esc(p.reason) + '</p>' +
            '<p class="text-[11px] text-slate-500 mt-2">Keluar: ' + fmt.date(p.outDate) + ' · Kembali: ' + fmt.date(p.returnDate) + '</p></div>' +
            '<div class="pt-3 border-t border-slate-100 flex gap-2">' +
              (p.status === "Menunggu"
                ? '<button type="button" data-perm-act="Disetujui" data-id="' + p.id + '" class="btn-primary btn-sm flex-1">Setujui</button><button type="button" data-perm-act="Ditolak" data-id="' + p.id + '" class="btn-danger btn-sm flex-1">Tolak</button>'
                : '<button type="button" data-perm-act="Selesai" data-id="' + p.id + '" class="btn-secondary btn-sm w-full">Tandai Sudah Kembali</button>') +
            '</div>' +
          '</div>';
        }).join("") + '</div>' : ui.emptyState("Tidak ada izin aktif", "Semua pengajuan izin sudah selesai diproses.", "fileCheck"));

      document.querySelectorAll("[data-perm-act]").forEach(function (b) {
        b.addEventListener("click", function () {
          var id = b.getAttribute("data-id");
          var next = b.getAttribute("data-perm-act");
          global.IHSANKU.store.update(function (st) {
            var p = st.permissions.find(function (x) { return x.id === id; });
            if (p) { p.status = next; p.approvedBy = session.name; }
          });
          global.IHSANKU.sync.enqueue("permission", "Izin " + id + " -> " + next);
          global.IHSANKU.toast("Status izin diubah menjadi " + next, "success");
          draw();
        });
      });
    }
    draw();
  }

  function renderPermissionRequest() {
    var students = global.IHSANKU.store.get().students;
    document.getElementById("page-content").innerHTML =
      ui.pageHeading("Ajukan Izin Santri", "Catat permohonan izin keluar atau pulang sementara.", '<a href="' + resolve("pages/musyrif/permissions.html") + '" class="btn-secondary btn-sm">Kembali</a>') +
      '<form id="pr-form" class="card p-6 max-w-2xl space-y-4">' +
        '<div><label class="form-label">Pilih Santri</label><select id="pr-st" class="select-field">' + students.map(function (st) { return '<option value="' + esc(st.id) + '" data-name="' + esc(st.name) + '">' + esc(st.name) + ' (' + esc(st.kelas) + ')</option>'; }).join("") + '</select></div>' +
        '<div><label class="form-label">Jenis Izin</label><select id="pr-type" class="select-field"><option>Pulang Keluarga</option><option>Berobat Luar</option><option>Keperluan Sekolah</option><option>Pulang Liburan</option></select></div>' +
        '<div class="grid grid-cols-1 sm:grid-cols-2 gap-4"><div><label class="form-label">Tanggal Keluar</label><input id="pr-out" type="date" value="' + fmt.todayIso() + '" class="input-field" required></div><div><label class="form-label">Tanggal Kembali</label><input id="pr-ret" type="date" value="' + fmt.todayIso() + '" class="input-field" required></div></div>' +
        '<div><label class="form-label">Alasan Izin</label><textarea id="pr-reason" rows="3" class="input-field" placeholder="Tuliskan keperluan izin secara jelas..." required></textarea></div>' +
        '<button type="submit" class="btn-primary">Kirim Pengajuan Izin</button>' +
      '</form>';

    document.getElementById("pr-form").addEventListener("submit", function (e) {
      e.preventDefault();
      var sel = document.getElementById("pr-st");
      var stName = sel.options[sel.selectedIndex].getAttribute("data-name");
      global.IHSANKU.store.update(function (st) {
        st.permissions.unshift({
          id: "IZ-" + Math.floor(600 + Math.random() * 399),
          studentId: sel.value,
          studentName: stName,
          type: document.getElementById("pr-type").value,
          reason: document.getElementById("pr-reason").value.trim(),
          outDate: document.getElementById("pr-out").value,
          returnDate: document.getElementById("pr-ret").value,
          status: "Menunggu",
          approvedBy: "-"
        });
      });
      global.IHSANKU.toast("Pengajuan izin berhasil dibuat!", "success");
      setTimeout(function () { window.location.href = resolve("pages/musyrif/permissions.html"); }, 450);
    });
  }

  function renderPermissionHistory() {
    var list = global.IHSANKU.store.get().permissions;
    document.getElementById("page-content").innerHTML =
      ui.pageHeading("Riwayat Perizinan", "Seluruh arsip permohonan izin santri.") +
      '<div class="table-wrap"><table class="data-table"><thead><tr><th>ID</th><th>Santri</th><th>Jenis</th><th>Jadwal</th><th>Alasan</th><th>Status</th><th>Pembina</th></tr></thead><tbody>' +
        list.map(function (p) {
          return '<tr><td class="font-mono text-xs">' + esc(p.id) + '</td><td class="font-semibold text-slate-900">' + esc(p.studentName) + '</td><td>' + esc(p.type) + '</td><td>' + fmt.date(p.outDate) + ' - ' + fmt.date(p.returnDate) + '</td><td>' + esc(p.reason) + '</td><td>' + ui.badge(p.status) + '</td><td>' + esc(p.approvedBy) + '</td></tr>';
        }).join("") +
      '</tbody></table></div>';
  }

  function renderViolations() {
    function draw() {
      var s = global.IHSANKU.store.get();
      document.getElementById("page-content").innerHTML =
        ui.pageHeading("Catatan Pelanggaran Asrama", "Pencatatan pembinaan kedisiplinan santri.") +
        '<div class="grid grid-cols-1 lg:grid-cols-3 gap-6">' +
          '<form id="vl-form" class="card p-5 space-y-4 h-fit">' +
            '<h2 class="text-base font-bold text-slate-900">Catat Pelanggaran Baru</h2>' +
            '<div><label class="form-label">Santri</label><select id="vl-st" class="select-field">' + s.students.map(function (st) { return '<option value="' + esc(st.id) + '" data-name="' + esc(st.name) + '">' + esc(st.name) + '</option>'; }).join("") + '</select></div>' +
            '<div class="grid grid-cols-2 gap-2"><div><label class="form-label">Kategori</label><select id="vl-cat" class="select-field"><option>Keterlambatan</option><option>Kerapihan</option><option>Atribut</option><option>Ibadah</option><option>Lainnya</option></select></div><div><label class="form-label">Tingkat</label><select id="vl-sev" class="select-field"><option>Ringan</option><option>Sedang</option><option>Berat</option></select></div></div>' +
            '<div><label class="form-label">Deskripsi</label><input id="vl-desc" type="text" class="input-field" placeholder="Kronologi singkat..." required></div>' +
            '<div><label class="form-label">Tindakan Pembinaan</label><input id="vl-act" type="text" class="input-field" placeholder="mis. Teguran lisan" required></div>' +
            '<button type="submit" class="btn-danger w-full">Simpan Catatan</button>' +
          '</form>' +
          '<div class="lg:col-span-2 table-wrap"><table class="data-table"><thead><tr><th>Tanggal</th><th>Santri</th><th>Kategori</th><th>Deskripsi</th><th>Tingkat</th><th>Tindakan</th></tr></thead><tbody>' +
            s.violations.map(function (v) {
              return '<tr><td>' + fmt.date(v.date) + '</td><td class="font-semibold text-slate-900">' + esc(v.studentName) + '</td><td>' + esc(v.category) + '</td><td>' + esc(v.description) + '</td><td>' + ui.badge(v.severity) + '</td><td>' + esc(v.action) + '</td></tr>';
            }).join("") +
          '</tbody></table></div>' +
        '</div>';

      document.getElementById("vl-form").addEventListener("submit", function (e) {
        e.preventDefault();
        var sel = document.getElementById("vl-st");
        var sev = document.getElementById("vl-sev").value;
        var pts = sev === "Berat" ? 20 : (sev === "Sedang" ? 10 : 5);
        global.IHSANKU.store.update(function (st) {
          st.violations.unshift({
            id: "VL-" + Math.floor(800 + Math.random() * 199),
            studentId: sel.value,
            studentName: sel.options[sel.selectedIndex].getAttribute("data-name"),
            date: fmt.todayIso(),
            category: document.getElementById("vl-cat").value,
            description: document.getElementById("vl-desc").value.trim(),
            severity: sev,
            points: pts,
            action: document.getElementById("vl-act").value.trim()
          });
          var student = st.students.find(function (x) { return x.id === sel.value; });
          if (student) student.poinDisiplin = Math.max(0, student.poinDisiplin - pts);
        });
        global.IHSANKU.sync.enqueue("violation", "Pelanggaran " + sel.value);
        global.IHSANKU.toast("Catatan pelanggaran disimpan.", "warning");
        draw();
      });
    }
    draw();
  }

  document.addEventListener("DOMContentLoaded", function () {
    var page = document.body.getAttribute("data-page");
    var titles = {
      dashboard: "Dashboard Musyrif",
      students: "Santri Asrama",
      "student-detail": "Detail Santri Asrama",
      "patrol-lbs": "Patroli Asrama LBS",
      permissions: "Perizinan Santri",
      "permission-request": "Ajukan Izin",
      "permission-history": "Riwayat Perizinan",
      violations: "Pelanggaran Santri"
    };
    var active = page === "student-detail" ? "students" : page;
    var session = global.IHSANKU.layout.initAppShell({ role: "musyrif", activeId: active, title: titles[page] || "Musyrif" });
    if (!session) return;
    var map = {
      dashboard: renderDashboard,
      students: renderStudents,
      "student-detail": renderStudentDetail,
      "patrol-lbs": renderPatrolLbs,
      permissions: renderPermissions,
      "permission-request": renderPermissionRequest,
      "permission-history": renderPermissionHistory,
      violations: renderViolations
    };
    if (map[page]) map[page](session);
  });
})(window);
