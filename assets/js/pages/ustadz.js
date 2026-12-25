(function (global) {
  "use strict";
  var esc = global.IHSANKU.escapeHtml;
  var fmt = global.IHSANKU.fmt;
  var ui = global.IHSANKU.ui;
  var icon = global.IHSANKU.icon;
  var resolve = global.IHSANKU.resolveUrl;

  function renderDashboard(session) {
    var s = global.IHSANKU.store.get();
    document.getElementById("page-content").innerHTML =
      ui.pageHeading(
        "Dashboard Ustadz",
        "Selamat datang, " + session.name + " · Kelola pembelajaran dan tahfidz hari ini.",
        '<a href="' + resolve("pages/ustadz/attendance.html") + '" class="btn-primary btn-sm">' + icon("checkSquare", "w-4 h-4") + ' Presensi Baru</a>'
      ) +
      '<div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">' +
        ui.statCard({ label: "Total Santri", value: s.students.length, sub: "Aktif di 4 rombel", icon: "users", tone: "indigo" }) +
        ui.statCard({ label: "Sesi Presensi", value: s.attendanceRecords.length, sub: "Tercatat semester ini", icon: "checkSquare", tone: "emerald" }) +
        ui.statCard({ label: "Setoran Tahfidz", value: s.tahfidzLogs.length, sub: "Ziyadah & Muroja'ah", icon: "bookOpen", tone: "teal" }) +
        ui.statCard({ label: "Data Nilai", value: s.grades.length, sub: "Mata pelajaran diinput", icon: "award", tone: "amber" }) +
      '</div>' +
      '<div class="grid grid-cols-1 lg:grid-cols-3 gap-6">' +
        '<div class="card p-5 lg:col-span-2">' +
          '<h2 class="text-base font-bold text-slate-900 mb-4">Jadwal Mengajar Hari Ini</h2>' +
          '<div class="space-y-3">' +
            s.schedules.map(function (sc) {
              return '<div class="p-4 rounded-xl border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">' +
                '<div><span class="badge-indigo">' + esc(sc.time) + '</span><h3 class="text-sm font-bold text-slate-900 mt-1.5">' + esc(sc.subject) + '</h3><p class="text-xs text-slate-500">' + esc(sc.kelas) + ' · ' + esc(sc.room) + '</p></div>' +
                '<a href="' + resolve("pages/ustadz/attendance.html") + '" class="btn-secondary btn-sm shrink-0">Isi Presensi</a>' +
              '</div>';
            }).join("") +
          '</div>' +
        '</div>' +
        '<div class="card p-5 space-y-3">' +
          '<h2 class="text-base font-bold text-slate-900">Aksi Cepat</h2>' +
          '<a href="' + resolve("pages/ustadz/tahfidz.html") + '" class="btn-primary w-full justify-start">' + icon("bookOpen", "w-4 h-4") + ' Catat Setoran Tahfidz</a>' +
          '<a href="' + resolve("pages/ustadz/grades.html") + '" class="btn-secondary w-full justify-start">' + icon("award", "w-4 h-4") + ' Input Nilai Santri</a>' +
          '<a href="' + resolve("pages/ustadz/students.html") + '" class="btn-secondary w-full justify-start">' + icon("users", "w-4 h-4") + ' Lihat Data Santri</a>' +
          '<a href="' + resolve("pages/ustadz/history.html") + '" class="btn-secondary w-full justify-start">' + icon("history", "w-4 h-4") + ' Riwayat Aktivitas</a>' +
        '</div>' +
      '</div>';
  }

  function renderStudents() {
    var q = "";
    var kelas = "Semua";
    function draw() {
      var list = global.IHSANKU.store.get().students.filter(function (st) {
        var mK = kelas === "Semua" || st.kelas === kelas;
        var mQ = !q || st.name.toLowerCase().indexOf(q.toLowerCase()) !== -1 || st.id.indexOf(q) !== -1;
        return mK && mQ;
      });
      var classes = ["Semua", "X IPA 1", "XI IPA 1", "XI IPA 2", "XII IPA 1"];
      document.getElementById("page-content").innerHTML =
        ui.pageHeading("Data Santri Binaan", "Cari santri untuk melihat progres akademik dan tahfidz.") +
        '<div class="card p-4 mb-5 flex flex-col sm:flex-row gap-3">' +
          '<input id="ust-st-q" type="search" value="' + esc(q) + '" placeholder="Cari nama atau NIS santri..." class="input-field flex-1">' +
          '<select id="ust-st-k" class="select-field sm:w-44">' + classes.map(function (c) { return '<option value="' + c + '"' + (c === kelas ? " selected" : "") + '>' + c + '</option>'; }).join("") + '</select>' +
        '</div>' +
        '<div class="table-wrap"><table class="data-table"><thead><tr><th>NIS</th><th>Nama Santri</th><th>Kelas</th><th>Rata-rata</th><th>Tahfidz</th><th>Status</th><th>Aksi</th></tr></thead><tbody>' +
          list.map(function (st) {
            return '<tr><td class="font-mono text-xs">' + esc(st.id) + '</td><td class="font-semibold text-slate-900">' + esc(st.name) + '</td><td>' + esc(st.kelas) + '</td><td class="font-bold text-indigo-700">' + st.rataAkademik + '</td><td>' + st.capaianJuz + ' / ' + st.targetJuz + ' Juz</td><td>' + ui.badge(st.status) + '</td><td><a href="' + resolve("pages/ustadz/student-detail.html?id=" + encodeURIComponent(st.id)) + '" class="btn-secondary btn-sm">Detail</a></td></tr>';
          }).join("") +
        '</tbody></table></div>';
      document.getElementById("ust-st-q").addEventListener("input", function (e) { q = e.target.value; draw(); });
      document.getElementById("ust-st-k").addEventListener("change", function (e) { kelas = e.target.value; draw(); });
    }
    draw();
  }

  function renderStudentDetail() {
    var id = global.IHSANKU.getQueryParam("id");
    var st = global.IHSANKU.store.getStudentById(id);
    var state = global.IHSANKU.store.get();
    var grades = state.grades.filter(function (g) { return g.studentId === st.id; });
    var tfs = state.tahfidzLogs.filter(function (t) { return t.studentId === st.id; });

    document.getElementById("page-content").innerHTML =
      ui.pageHeading(
        st.name,
        "NIS " + st.id + " · " + st.kelas + " · " + st.asrama,
        '<a href="' + resolve("pages/ustadz/students.html") + '" class="btn-secondary btn-sm">' + icon("arrowLeft", "w-4 h-4") + ' Kembali</a>'
      ) +
      '<div class="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">' +
        ui.statCard({ label: "Rata-rata Nilai", value: st.rataAkademik, icon: "award", tone: "indigo" }) +
        ui.statCard({ label: "Kehadiran", value: st.hadirPct + "%", icon: "checkSquare", tone: "emerald" }) +
        ui.statCard({ label: "Tahfidz", value: st.capaianJuz + " / " + st.targetJuz + " Juz", icon: "bookOpen", tone: "teal" }) +
      '</div>' +
      '<div class="grid grid-cols-1 lg:grid-cols-2 gap-6">' +
        '<div class="card p-5"><h2 class="text-base font-bold text-slate-900 mb-3">Nilai Mata Pelajaran</h2>' +
          (grades.length ? '<div class="table-wrap"><table class="data-table"><thead><tr><th>Mapel</th><th>Tugas</th><th>UTS</th><th>UAS</th><th>Akhir</th></tr></thead><tbody>' + grades.map(function (g) {
            return '<tr><td class="font-semibold">' + esc(g.subject) + '</td><td>' + g.tugas + '</td><td>' + g.uts + '</td><td>' + g.uas + '</td><td class="font-bold text-teal-700">' + fmt.calcFinalGrade(g.tugas, g.uts, g.uas) + '</td></tr>';
          }).join("") + '</tbody></table></div>' : '<p class="text-xs text-slate-500">Belum ada data nilai.</p>') +
        '</div>' +
        '<div class="card p-5"><h2 class="text-base font-bold text-slate-900 mb-3">Setoran Tahfidz Terakhir</h2>' +
          (tfs.length ? '<div class="space-y-2.5">' + tfs.map(function (t) {
            return '<div class="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs flex justify-between gap-2"><div><p class="font-bold text-slate-900">QS. ' + esc(t.surah) + ' (' + esc(t.ayat) + ')</p><p class="text-slate-500">' + fmt.date(t.date) + ' · ' + esc(t.note) + '</p></div>' + ui.badge(t.grade) + '</div>';
          }).join("") + '</div>' : '<p class="text-xs text-slate-500">Belum ada setoran tercatat.</p>') +
        '</div>' +
      '</div>';
  }

  function renderAttendance(session) {
    var selectedKelas = "XI IPA 1";
    var statuses = {};
    function draw() {
      var students = global.IHSANKU.store.get().students.filter(function (s) { return s.kelas === selectedKelas; });
      students.forEach(function (st) { if (!statuses[st.id]) statuses[st.id] = "Hadir"; });

      document.getElementById("page-content").innerHTML =
        ui.pageHeading(
          "Presensi Kelas",
          "Simpan absensi harian (mendukung antrean offline otomatis).",
          '<a href="' + resolve("pages/ustadz/attendance-history.html") + '" class="btn-secondary btn-sm">Riwayat Presensi</a>'
        ) +
        '<form id="att-form" class="card p-5 space-y-5">' +
          '<div class="grid grid-cols-1 sm:grid-cols-3 gap-4">' +
            '<div><label class="form-label">Tanggal</label><input id="att-date" type="date" value="' + fmt.todayIso() + '" class="input-field" required></div>' +
            '<div><label class="form-label">Kelas</label><select id="att-kelas" class="select-field">' +
              ["XI IPA 1", "XI IPA 2", "X IPA 1", "XII IPA 1"].map(function (c) { return '<option value="' + c + '"' + (c === selectedKelas ? " selected" : "") + '>' + c + '</option>'; }).join("") +
            '</select></div>' +
            '<div><label class="form-label">Mata Pelajaran</label><input id="att-mapel" type="text" value="Fiqih Ibadah" class="input-field" required></div>' +
          '</div>' +
          '<div class="table-wrap"><table class="data-table"><thead><tr><th>NIS</th><th>Nama Santri</th><th>Status Kehadiran</th></tr></thead><tbody>' +
            students.map(function (st) {
              var cur = statuses[st.id];
              return '<tr><td class="font-mono text-xs">' + esc(st.id) + '</td><td class="font-semibold text-slate-900">' + esc(st.name) + '</td><td><div class="flex flex-wrap gap-1.5">' +
                ["Hadir", "Izin", "Sakit", "Alpa"].map(function (opt) {
                  var active = cur === opt;
                  var cls = active ? "bg-teal-700 text-white border-teal-700" : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50";
                  return '<button type="button" data-att-st="' + st.id + '" data-att-val="' + opt + '" class="px-3 py-1 rounded-lg border text-xs font-semibold transition ' + cls + '">' + opt + '</button>';
                }).join("") +
              '</div></td></tr>';
            }).join("") +
          '</tbody></table></div>' +
          '<div class="flex justify-end"><button type="submit" class="btn-primary">Simpan Presensi ' + icon("check", "w-4 h-4") + '</button></div>' +
        '</form>';

      document.getElementById("att-kelas").addEventListener("change", function (e) { selectedKelas = e.target.value; draw(); });
      document.querySelectorAll("[data-att-st]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          statuses[btn.getAttribute("data-att-st")] = btn.getAttribute("data-att-val");
          draw();
        });
      });
      document.getElementById("att-form").addEventListener("submit", function (e) {
        e.preventDefault();
        var mapel = document.getElementById("att-mapel").value.trim();
        var date = document.getElementById("att-date").value;
        var counts = { hadir: 0, izin: 0, sakit: 0, alpa: 0 };
        var details = {};
        students.forEach(function (st) {
          var v = statuses[st.id] || "Hadir";
          details[st.id] = v;
          counts[v.toLowerCase()]++;
        });
        global.IHSANKU.store.update(function (s) {
          s.attendanceRecords.unshift({
            id: "AT-" + Math.floor(400 + Math.random() * 599),
            date: date,
            kelas: selectedKelas,
            mapel: mapel,
            ustadz: session.name,
            hadir: counts.hadir,
            izin: counts.izin,
            sakit: counts.sakit,
            alpa: counts.alpa,
            details: details
          });
        });
        var q = global.IHSANKU.sync.enqueue("attendance", "Presensi " + selectedKelas + " - " + mapel + " (" + students.length + " santri)");
        global.IHSANKU.toast(q.status === "Pending" ? "Disimpan offline ke antrean sinkronisasi!" : "Presensi berhasil disimpan!", q.status === "Pending" ? "warning" : "success");
        setTimeout(function () { window.location.href = resolve("pages/ustadz/attendance-history.html"); }, 450);
      });
    }
    draw();
  }

  function renderAttendanceHistory() {
    var recs = global.IHSANKU.store.get().attendanceRecords;
    document.getElementById("page-content").innerHTML =
      ui.pageHeading("Riwayat Presensi", "Rekap sesi presensi kelas yang telah dicatat.", '<a href="' + resolve("pages/ustadz/attendance.html") + '" class="btn-primary btn-sm">Presensi Baru</a>') +
      '<div class="table-wrap"><table class="data-table"><thead><tr><th>Tanggal</th><th>Kelas</th><th>Mata Pelajaran</th><th>Hadir</th><th>Izin</th><th>Sakit</th><th>Alpa</th></tr></thead><tbody>' +
        recs.map(function (r) {
          return '<tr><td>' + fmt.date(r.date) + '</td><td><span class="badge-indigo">' + esc(r.kelas) + '</span></td><td class="font-semibold text-slate-900">' + esc(r.mapel) + '</td><td class="font-bold text-emerald-700">' + r.hadir + '</td><td class="text-amber-700 font-semibold">' + r.izin + '</td><td class="text-sky-700 font-semibold">' + r.sakit + '</td><td class="text-rose-700 font-semibold">' + r.alpa + '</td></tr>';
        }).join("") +
      '</tbody></table></div>';
  }

  function renderGrades() {
    function draw() {
      var s = global.IHSANKU.store.get();
      document.getElementById("page-content").innerHTML =
        ui.pageHeading("Input Nilai Akademik", "Perhitungan otomatis: Tugas 30% + UTS 30% + UAS 40%.") +
        '<div class="grid grid-cols-1 lg:grid-cols-3 gap-6">' +
          '<form id="grade-form" class="card p-5 space-y-4 h-fit">' +
            '<h2 class="text-base font-bold text-slate-900">Tambah / Perbarui Nilai</h2>' +
            '<div><label class="form-label">Santri</label><select id="gr-st" class="select-field">' + s.students.map(function (st) { return '<option value="' + esc(st.id) + '">' + esc(st.name) + ' (' + esc(st.kelas) + ')</option>'; }).join("") + '</select></div>' +
            '<div><label class="form-label">Mata Pelajaran</label><input id="gr-subj" type="text" value="Fiqih Ibadah" class="input-field" required></div>' +
            '<div class="grid grid-cols-3 gap-2">' +
              '<div><label class="form-label">Tugas</label><input id="gr-t" type="number" min="0" max="100" value="85" class="input-field" required></div>' +
              '<div><label class="form-label">UTS</label><input id="gr-uts" type="number" min="0" max="100" value="88" class="input-field" required></div>' +
              '<div><label class="form-label">UAS</label><input id="gr-uas" type="number" min="0" max="100" value="90" class="input-field" required></div>' +
            '</div>' +
            '<button type="submit" class="btn-primary w-full">Simpan Nilai</button>' +
          '</form>' +
          '<div class="lg:col-span-2 table-wrap"><table class="data-table"><thead><tr><th>Santri</th><th>Mata Pelajaran</th><th>Tugas</th><th>UTS</th><th>UAS</th><th>Akhir</th><th>Predikat</th></tr></thead><tbody>' +
            s.grades.map(function (g) {
              var st = s.students.find(function (x) { return x.id === g.studentId; });
              var fin = fmt.calcFinalGrade(g.tugas, g.uts, g.uas);
              return '<tr><td class="font-semibold text-slate-900">' + esc(st ? st.name : g.studentId) + '</td><td>' + esc(g.subject) + '</td><td>' + g.tugas + '</td><td>' + g.uts + '</td><td>' + g.uas + '</td><td class="font-bold text-teal-700">' + fin + '</td><td>' + ui.badge(fmt.gradePredicate(fin), "badge-teal") + '</td></tr>';
            }).join("") +
          '</tbody></table></div>' +
        '</div>';

      document.getElementById("grade-form").addEventListener("submit", function (e) {
        e.preventDefault();
        var stId = document.getElementById("gr-st").value;
        var subj = document.getElementById("gr-subj").value.trim();
        var t = Number(document.getElementById("gr-t").value);
        var uts = Number(document.getElementById("gr-uts").value);
        var uas = Number(document.getElementById("gr-uas").value);
        global.IHSANKU.store.update(function (st) {
          var existing = st.grades.find(function (x) { return x.studentId === stId && x.subject.toLowerCase() === subj.toLowerCase(); });
          if (existing) { existing.tugas = t; existing.uts = uts; existing.uas = uas; }
          else { st.grades.unshift({ id: "GR-" + Date.now(), studentId: stId, subject: subj, semester: "Ganjil 2026/2027", tugas: t, uts: uts, uas: uas }); }
        });
        global.IHSANKU.sync.enqueue("grade", "Input nilai " + subj + " (" + stId + ")");
        global.IHSANKU.toast("Nilai berhasil disimpan!", "success");
        draw();
      });
    }
    draw();
  }

  function renderTahfidz(session) {
    var s = global.IHSANKU.store.get();
    document.getElementById("page-content").innerHTML =
      ui.pageHeading("Setoran Tahfidz", "Catat setoran ziyadah atau muroja'ah santri.", '<a href="' + resolve("pages/ustadz/tahfidz-history.html") + '" class="btn-secondary btn-sm">Riwayat Tahfidz</a>') +
      '<form id="tf-form" class="card p-6 max-w-2xl space-y-4">' +
        '<div class="grid grid-cols-1 sm:grid-cols-2 gap-4">' +
          '<div><label class="form-label">Santri</label><select id="tf-st" class="select-field">' + s.students.map(function (st) { return '<option value="' + esc(st.id) + '">' + esc(st.name) + '</option>'; }).join("") + '</select></div>' +
          '<div><label class="form-label">Jenis Setoran</label><select id="tf-type" class="select-field"><option value="Ziyadah">Ziyadah (Hafalan Baru)</option><option value="Muroja\'ah">Muroja\'ah (Mengulang)</option></select></div>' +
        '</div>' +
        '<div class="grid grid-cols-1 sm:grid-cols-3 gap-4">' +
          '<div><label class="form-label">Nama Surah</label><input id="tf-surah" type="text" placeholder="mis. Al-Mulk" value="Al-Ma'arij" class="input-field" required></div>' +
          '<div><label class="form-label">Rentang Ayat</label><input id="tf-ayat" type="text" placeholder="1 - 20" value="1 - 18" class="input-field" required></div>' +
          '<div><label class="form-label">Juz</label><input id="tf-juz" type="number" min="1" max="30" value="29" class="input-field" required></div>' +
        '</div>' +
        '<div><label class="form-label">Predikat Kelancaran</label><select id="tf-grade" class="select-field"><option value="Mumtaz">Mumtaz (Sangat Lancar)</option><option value="Jayyid Jiddan">Jayyid Jiddan (Lancar)</option><option value="Jayyid">Jayyid (Cukup Lancar)</option><option value="Maqbul">Maqbul (Perlu Pengulangan)</option></select></div>' +
        '<div><label class="form-label">Catatan Ustadz</label><textarea id="tf-note" rows="3" class="input-field" placeholder="Catatan tajwid, makhraj, atau target lanjutan..."></textarea></div>' +
        '<button type="submit" class="btn-primary">Simpan Setoran Tahfidz</button>' +
      '</form>';

    document.getElementById("tf-form").addEventListener("submit", function (e) {
      e.preventDefault();
      var entry = {
        id: "TF-" + Math.floor(300 + Math.random() * 699),
        studentId: document.getElementById("tf-st").value,
        date: fmt.todayIso(),
        type: document.getElementById("tf-type").value,
        surah: document.getElementById("tf-surah").value.trim(),
        ayat: document.getElementById("tf-ayat").value.trim(),
        juz: Number(document.getElementById("tf-juz").value),
        grade: document.getElementById("tf-grade").value,
        note: document.getElementById("tf-note").value.trim() || "Bacaan baik dan tartil.",
        ustadz: session.name
      };
      global.IHSANKU.store.update(function (st) { st.tahfidzLogs.unshift(entry); });
      global.IHSANKU.sync.enqueue("tahfidz", "Setoran " + entry.surah + " (" + entry.studentId + ")");
      global.IHSANKU.toast("Setoran tahfidz tersimpan!", "success");
      setTimeout(function () { window.location.href = resolve("pages/ustadz/tahfidz-history.html"); }, 450);
    });
  }

  function renderTahfidzHistory() {
    var s = global.IHSANKU.store.get();
    document.getElementById("page-content").innerHTML =
      ui.pageHeading("Riwayat Setoran Tahfidz", "Daftar log ziyadah & muroja'ah seluruh santri.", '<a href="' + resolve("pages/ustadz/tahfidz.html") + '" class="btn-primary btn-sm">Setoran Baru</a>') +
      '<div class="table-wrap"><table class="data-table"><thead><tr><th>Tanggal</th><th>Santri</th><th>Jenis</th><th>Surah &amp; Ayat</th><th>Predikat</th><th>Catatan</th></tr></thead><tbody>' +
        s.tahfidzLogs.map(function (t) {
          var st = s.students.find(function (x) { return x.id === t.studentId; });
          return '<tr><td>' + fmt.date(t.date) + '</td><td class="font-semibold text-slate-900">' + esc(st ? st.name : t.studentId) + '</td><td>' + ui.badge(t.type, t.type === "Ziyadah" ? "badge-teal" : "badge-amber") + '</td><td>QS. ' + esc(t.surah) + ' (' + esc(t.ayat) + ')</td><td>' + ui.badge(t.grade) + '</td><td>' + esc(t.note) + '</td></tr>';
        }).join("") +
      '</tbody></table></div>';
  }

  function renderHistory() {
    var s = global.IHSANKU.store.get();
    var events = [];
    s.attendanceRecords.forEach(function (a) { events.push({ date: a.date, cat: "Presensi", title: a.kelas + " · " + a.mapel, desc: "Hadir " + a.hadir + ", Izin " + a.izin + ", Sakit " + a.sakit + ", Alpa " + a.alpa }); });
    s.tahfidzLogs.forEach(function (t) { events.push({ date: t.date, cat: "Tahfidz", title: t.type + " QS. " + t.surah, desc: t.grade + " · " + t.note }); });
    events.sort(function (a, b) { return a.date < b.date ? 1 : -1; });

    document.getElementById("page-content").innerHTML =
      ui.pageHeading("Riwayat Aktivitas Mengajar", "Gabungan catatan presensi kelas dan setoran tahfidz.") +
      '<div class="space-y-3">' +
        events.map(function (ev) {
          return '<div class="card p-4 flex items-center justify-between gap-4"><div><div class="flex items-center gap-2">' + ui.badge(ev.cat, ev.cat === "Presensi" ? "badge-indigo" : "badge-teal") + '<span class="text-xs text-slate-400">' + fmt.date(ev.date) + '</span></div><p class="text-sm font-bold text-slate-900 mt-1">' + esc(ev.title) + '</p><p class="text-xs text-slate-500 mt-0.5">' + esc(ev.desc) + '</p></div></div>';
        }).join("") +
      '</div>';
  }

  document.addEventListener("DOMContentLoaded", function () {
    var page = document.body.getAttribute("data-page");
    var titles = {
      dashboard: "Dashboard Ustadz",
      students: "Data Santri",
      "student-detail": "Detail Santri",
      attendance: "Presensi Kelas",
      "attendance-history": "Riwayat Presensi",
      grades: "Input Nilai",
      tahfidz: "Setoran Tahfidz",
      "tahfidz-history": "Riwayat Tahfidz",
      history: "Riwayat Aktivitas"
    };
    var active = page === "student-detail" ? "students" : page;
    var session = global.IHSANKU.layout.initAppShell({ role: "ustadz", activeId: active, title: titles[page] || "Ustadz" });
    if (!session) return;
    var map = {
      dashboard: renderDashboard,
      students: renderStudents,
      "student-detail": renderStudentDetail,
      attendance: renderAttendance,
      "attendance-history": renderAttendanceHistory,
      grades: renderGrades,
      tahfidz: renderTahfidz,
      "tahfidz-history": renderTahfidzHistory,
      history: renderHistory
    };
    if (map[page]) map[page](session);
  });
})(window);
