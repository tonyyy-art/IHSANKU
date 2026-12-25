(function (global) {
  "use strict";
  global.IHSANKU = global.IHSANKU || {};

  var DEMO_ACCOUNTS = [
    {
      role: "santri",
      id: "20261001",
      idLabel: "NIS",
      name: "Muhammad Raihan Saputra",
      email: "santri@ihsanku.sch.id",
      password: "Password123!",
      unit: "Kelas XI IPA 1 · Asrama Al-Fatih 204",
      tagline: "Akses Dompet Cashless, Kartu Santri Digital, dan Perpustakaan.",
      features: ["Dashboard Ringkas", "Dompet & Riwayat Cashless", "Kartu Identitas QR", "Katalog & Pinjaman Buku"]
    },
    {
      role: "wali",
      id: "WL-2026-001",
      idLabel: "ID Wali",
      name: "Hendra Saputra",
      email: "wali@ihsanku.sch.id",
      password: "Password123!",
      unit: "Wali dari Muhammad Raihan Saputra",
      tagline: "Pantau akademik, tahfidz, kedisiplinan, kesehatan, notifikasi & SPP.",
      features: ["Profil & Akademik Anak", "Progres Tahfidz & Disiplin", "Rekam UKS & Notifikasi", "Tagihan & Bukti Pembayaran"]
    },
    {
      role: "ustadz",
      id: "UST-2019-014",
      idLabel: "NIP",
      name: "Ustadz Ahmad Fauzi, S.Pd.I.",
      email: "ustadz@ihsanku.sch.id",
      password: "Password123!",
      unit: "Pengampu Fiqih & Tahfidz Al-Qur'an",
      tagline: "Kelola data santri, presensi harian, nilai akademik & setoran hafalan.",
      features: ["Presensi Kelas Interaktif", "Input Nilai & Bobot Otomatis", "Setoran Tahfidz & Riwayat", "Detail & Riwayat Mengajar"]
    },
    {
      role: "musyrif",
      id: "MSR-2021-007",
      idLabel: "ID Musyrif",
      name: "Ustadz Ridwan Hakim",
      email: "musyrif@ihsanku.sch.id",
      password: "Password123!",
      unit: "Pembina Asrama Al-Fatih (Lantai 2)",
      tagline: "Awasi asrama, patroli LBS/GPS, perizinan & pencatatan pelanggaran.",
      features: ["Patroli Asrama LBS/GPS", "Persetujuan & Pengajuan Izin", "Pencatatan Pelanggaran", "Daftar Santri Asrama"]
    },
    {
      role: "pimpinan",
      id: "PMP-2015-001",
      idLabel: "Kode",
      name: "K.H. Dr. Hasanuddin Mansur",
      email: "pimpinan@ihsanku.sch.id",
      password: "Password123!",
      unit: "Pimpinan Pondok / Mudir",
      tagline: "Pantau KPI eksekutif dan ekspor laporan lintas unit pesantren.",
      features: ["Dashboard KPI Eksekutif", "Laporan Akademik & Admin", "Rekap Presensi & Keuangan", "Statistik Santri & Ekspor CSV"]
    }
  ];

  var DEFAULT_STATE = {
    currentRoleFilter: "all",
    networkOnline: true,
    syncQueue: [
      {
        id: "SYNC-1001",
        type: "attendance",
        summary: "Presensi XI IPA 1 (12 santri)",
        createdAt: "2026-12-25T07:15:00",
        status: "Synced"
      }
    ],
    students: [
      {
        id: "20261001",
        name: "Muhammad Raihan Saputra",
        kelas: "XI IPA 1",
        asrama: "Gedung Al-Fatih",
        kamar: "204",
        wali: "Hendra Saputra",
        phoneWali: "0812-3456-7890",
        gender: "L",
        status: "Aktif",
        poinDisiplin: 92,
        targetJuz: 10,
        capaianJuz: 7.5,
        rataAkademik: 88.4,
        hadirPct: 96,
        tglMasuk: "2024-07-15",
        golDarah: "O",
        alergi: "Udang / Seafood",
        saldoCashless: 245000,
        limitHarian: 35000
      },
      {
        id: "20261002",
        name: "Ahmad Zaki Pratama",
        kelas: "XI IPA 1",
        asrama: "Gedung Al-Fatih",
        kamar: "204",
        wali: "Bambang Pratama",
        phoneWali: "0813-9901-2210",
        gender: "L",
        status: "Aktif",
        poinDisiplin: 86,
        targetJuz: 10,
        capaianJuz: 6.0,
        rataAkademik: 84.1,
        hadirPct: 93,
        tglMasuk: "2024-07-15",
        golDarah: "A",
        alergi: "Tidak ada",
        saldoCashless: 178000,
        limitHarian: 30000
      },
      {
        id: "20261003",
        name: "Farhan Maulana Hidayat",
        kelas: "XI IPA 1",
        asrama: "Gedung Al-Fatih",
        kamar: "205",
        wali: "Suharto Hidayat",
        phoneWali: "0821-4455-8812",
        gender: "L",
        status: "Izin",
        poinDisiplin: 95,
        targetJuz: 12,
        capaianJuz: 9.2,
        rataAkademik: 91.5,
        hadirPct: 98,
        tglMasuk: "2024-07-15",
        golDarah: "B",
        alergi: "Debu berlebih",
        saldoCashless: 312000,
        limitHarian: 40000
      },
      {
        id: "20261004",
        name: "Nabil Khairul Anam",
        kelas: "XI IPA 2",
        asrama: "Gedung Al-Fatih",
        kamar: "206",
        wali: "M. Yusuf Anam",
        phoneWali: "0852-1234-5567",
        gender: "L",
        status: "Aktif",
        poinDisiplin: 78,
        targetJuz: 8,
        capaianJuz: 4.8,
        rataAkademik: 80.2,
        hadirPct: 89,
        tglMasuk: "2024-07-15",
        golDarah: "AB",
        alergi: "Tidak ada",
        saldoCashless: 95000,
        limitHarian: 25000
      },
      {
        id: "20261005",
        name: "Rizky Darmawan Putra",
        kelas: "X IPA 1",
        asrama: "Gedung An-Nur",
        kamar: "102",
        wali: "Agus Darmawan",
        phoneWali: "0819-7788-3344",
        gender: "L",
        status: "Aktif",
        poinDisiplin: 90,
        targetJuz: 6,
        capaianJuz: 3.5,
        rataAkademik: 85.7,
        hadirPct: 95,
        tglMasuk: "2025-07-14",
        golDarah: "O",
        alergi: "Tidak ada",
        saldoCashless: 210000,
        limitHarian: 30000
      },
      {
        id: "20261006",
        name: "Salman Al-Farisi",
        kelas: "X IPA 1",
        asrama: "Gedung An-Nur",
        kamar: "103",
        wali: "H. Lukman Hakim",
        phoneWali: "0811-6655-4433",
        gender: "L",
        status: "Aktif",
        poinDisiplin: 97,
        targetJuz: 10,
        capaianJuz: 7.0,
        rataAkademik: 90.1,
        hadirPct: 97,
        tglMasuk: "2025-07-14",
        golDarah: "A",
        alergi: "Penisilin",
        saldoCashless: 420000,
        limitHarian: 40000
      },
      {
        id: "20261007",
        name: "Alya Putri Azzahra",
        kelas: "XI IPA 2",
        asrama: "Gedung An-Nur",
        kamar: "301",
        wali: "Drs. Rahmat Santoso",
        phoneWali: "0812-7700-1122",
        gender: "P",
        status: "Aktif",
        poinDisiplin: 96,
        targetJuz: 12,
        capaianJuz: 8.8,
        rataAkademik: 92.4,
        hadirPct: 99,
        tglMasuk: "2024-07-15",
        golDarah: "B",
        alergi: "Tidak ada",
        saldoCashless: 280000,
        limitHarian: 35000
      },
      {
        id: "20261008",
        name: "Nayla Salsabila",
        kelas: "XII IPA 1",
        asrama: "Gedung An-Nur",
        kamar: "305",
        wali: "Ir. Wahyu Nugroho",
        phoneWali: "0815-8899-6677",
        gender: "P",
        status: "Aktif",
        poinDisiplin: 94,
        targetJuz: 15,
        capaianJuz: 12.1,
        rataAkademik: 89.6,
        hadirPct: 94,
        tglMasuk: "2023-07-17",
        golDarah: "O",
        alergi: "Tidak ada",
        saldoCashless: 365000,
        limitHarian: 40000
      }
    ],
    cashlessTx: [
      { id: "TX-901", date: "2026-12-25T12:18:00", merchant: "Kantin Pesantren", category: "Makan", type: "debit", amount: 18000, note: "Nasi ayam bakar & es teh" },
      { id: "TX-902", date: "2026-12-24T16:40:00", merchant: "Koperasi Santri", category: "Alat Tulis", type: "debit", amount: 14500, note: "Buku tulis & pulpen" },
      { id: "TX-903", date: "2026-12-23T09:10:00", merchant: "Top Up Wali (BSI VA)", category: "Top Up", type: "credit", amount: 250000, note: "Kiriman uang saku Desember" },
      { id: "TX-904", date: "2026-12-22T07:25:00", merchant: "Laundry Al-Ihsan", category: "Layanan", type: "debit", amount: 22000, note: "Laundry seragam 2 kg" },
      { id: "TX-905", date: "2026-12-21T13:05:00", merchant: "Kantin Pesantren", category: "Makan", type: "debit", amount: 12000, note: "Roti bakar & susu" }
    ],
    books: [
      { id: "BK-101", title: "Riyadhus Shalihin", author: "Imam An-Nawawi", category: "Hadits", status: "Dipinjam", borrowerId: "20261001", dueDate: "2026-12-30", rack: "Rak A-02" },
      { id: "BK-102", title: "Fathul Qarib Al-Mujib", author: "Ibnu Qasim Al-Ghazzi", category: "Fiqih", status: "Tersedia", borrowerId: null, dueDate: null, rack: "Rak B-05" },
      { id: "BK-103", title: "Sirah Nabawiyah", author: "Syaikh Shafiyyurrahman", category: "Sejarah Islam", status: "Tersedia", borrowerId: null, dueDate: null, rack: "Rak C-01" },
      { id: "BK-104", title: "At-Tibyan fi Adabi Hamalatil Qur'an", author: "Imam An-Nawawi", category: "Tahfidz", status: "Tersedia", borrowerId: null, dueDate: null, rack: "Rak A-04" },
      { id: "BK-105", title: "Matematika Terapan SMA Kelas XI", author: "Tim Kemendikbud", category: "Sains", status: "Dipinjam", borrowerId: "20261002", dueDate: "2026-12-28", rack: "Rak D-03" },
      { id: "BK-106", title: "Bidayatul Mujtahid Jilid 1", author: "Ibnu Rusyd", category: "Fiqih", status: "Tersedia", borrowerId: null, dueDate: null, rack: "Rak B-01" }
    ],
    grades: [
      { id: "GR-1", studentId: "20261001", subject: "Fiqih Ibadah", semester: "Ganjil 2026/2027", tugas: 88, uts: 86, uas: 92 },
      { id: "GR-2", studentId: "20261001", subject: "Tahfidz Al-Qur'an", semester: "Ganjil 2026/2027", tugas: 94, uts: 92, uas: 95 },
      { id: "GR-3", studentId: "20261001", subject: "Bahasa Arab", semester: "Ganjil 2026/2027", tugas: 84, uts: 82, uas: 86 },
      { id: "GR-4", studentId: "20261001", subject: "Matematika", semester: "Ganjil 2026/2027", tugas: 86, uts: 88, uas: 89 },
      { id: "GR-5", studentId: "20261001", subject: "Aqidah Akhlak", semester: "Ganjil 2026/2027", tugas: 91, uts: 90, uas: 93 },
      { id: "GR-6", studentId: "20261002", subject: "Fiqih Ibadah", semester: "Ganjil 2026/2027", tugas: 82, uts: 84, uas: 85 },
      { id: "GR-7", studentId: "20261003", subject: "Fiqih Ibadah", semester: "Ganjil 2026/2027", tugas: 93, uts: 91, uas: 94 },
      { id: "GR-8", studentId: "20261004", subject: "Bahasa Arab", semester: "Ganjil 2026/2027", tugas: 78, uts: 76, uas: 80 },
      { id: "GR-9", studentId: "20261005", subject: "Matematika", semester: "Ganjil 2026/2027", tugas: 85, uts: 84, uas: 87 },
      { id: "GR-10", studentId: "20261006", subject: "Tahfidz Al-Qur'an", semester: "Ganjil 2026/2027", tugas: 92, uts: 90, uas: 91 }
    ],
    tahfidzLogs: [
      { id: "TF-201", studentId: "20261001", date: "2026-12-25", type: "Ziyadah", surah: "Al-Mulk", ayat: "1 - 15", juz: 29, grade: "Mumtaz", note: "Makhraj sangat jelas dan lancar.", ustadz: "Ustadz Ahmad Fauzi" },
      { id: "TF-202", studentId: "20261001", date: "2026-12-23", type: "Muroja'ah", surah: "Al-Waqi'ah", ayat: "1 - 96", juz: 27, grade: "Jayyid Jiddan", note: "Perlu perkuat jeda waqaf ayat 60-an.", ustadz: "Ustadz Ahmad Fauzi" },
      { id: "TF-203", studentId: "20261001", date: "2026-12-20", type: "Ziyadah", surah: "Al-Qalam", ayat: "1 - 20", juz: 29, grade: "Jayyid", note: "Tajwid baik, lanjut ayat berikutnya.", ustadz: "Ustadz Ahmad Fauzi" },
      { id: "TF-204", studentId: "20261003", date: "2026-12-24", type: "Ziyadah", surah: "Al-Baqarah", ayat: "142 - 155", juz: 2, grade: "Mumtaz", note: "Sangat lancar tanpa teguran.", ustadz: "Ustadz Ahmad Fauzi" },
      { id: "TF-205", studentId: "20261006", date: "2026-12-24", type: "Muroja'ah", surah: "Yasin", ayat: "1 - 83", juz: 22, grade: "Jayyid Jiddan", note: "Irama tartil terjaga.", ustadz: "Ustadz Ahmad Fauzi" }
    ],
    attendanceRecords: [
      { id: "AT-301", date: "2026-12-25", kelas: "XI IPA 1", mapel: "Fiqih Ibadah", ustadz: "Ustadz Ahmad Fauzi", hadir: 2, izin: 1, sakit: 0, alpa: 0, details: { "20261001": "Hadir", "20261002": "Hadir", "20261003": "Izin" } },
      { id: "AT-302", date: "2026-12-24", kelas: "XI IPA 1", mapel: "Tahfidz Al-Qur'an", ustadz: "Ustadz Ahmad Fauzi", hadir: 3, izin: 0, sakit: 0, alpa: 0, details: { "20261001": "Hadir", "20261002": "Hadir", "20261003": "Hadir" } },
      { id: "AT-303", date: "2026-12-23", kelas: "X IPA 1", mapel: "Bahasa Arab", ustadz: "Ustadz Ahmad Fauzi", hadir: 2, izin: 0, sakit: 0, alpa: 0, details: { "20261005": "Hadir", "20261006": "Hadir" } }
    ],
    healthLogs: [
      { id: "HL-1", studentId: "20261001", date: "2026-12-18", complaint: "Flu ringan & batuk", action: "Istirahat asrama 1 hari & obat sirup herbal", doctor: "dr. Nisa Rahmawati (UKS)", status: "Pulih", temp: "36.8°C" },
      { id: "HL-2", studentId: "20261001", date: "2026-11-04", complaint: "Pemeriksaan rutin bulanan", action: "Tensi 115/75 mmHg, berat 58 kg, sehat", doctor: "Perawat UKS Siti Aminah", status: "Pulih", temp: "36.5°C" },
      { id: "HL-3", studentId: "20261004", date: "2026-12-24", complaint: "Pusing saat apel pagi", action: "Minum teh hangat & observasi 2 jam", doctor: "Perawat UKS Siti Aminah", status: "Observasi", temp: "37.2°C" }
    ],
    notifications: [
      { id: "NT-1", category: "Tahfidz", title: "Setoran Baru: Al-Mulk 1-15", body: "Muhammad Raihan mendapat predikat Mumtaz dari Ustadz Ahmad Fauzi.", date: "2026-12-25T10:20:00", read: false },
      { id: "NT-2", category: "Keuangan", title: "Tagihan SPP Januari 2027 Terbit", body: "Total Rp 850.000 jatuh tempo 10 Januari 2027. Segera selesaikan melalui menu Pembayaran.", date: "2026-12-24T08:00:00", read: false },
      { id: "NT-3", category: "Kedisiplinan", title: "Apresiasi Kebersihan Kamar 204", body: "Kamar 204 Gedung Al-Fatih meraih predikat kamar terbersih minggu ini (+5 poin).", date: "2026-12-22T17:15:00", read: true },
      { id: "NT-4", category: "Kesehatan", title: "Laporan UKS: Kondisi Pulih", body: "Pemeriksaan lanjutan menyatakan kondisi Raihan sudah pulih dan kembali mengikuti KBM.", date: "2026-12-19T14:00:00", read: true }
    ],
    invoices: [
      { id: "INV-2027-01", title: "SPP Bulan Januari 2027", category: "SPP", studentId: "20261001", amount: 850000, dueDate: "2027-01-10", status: "Belum Bayar", period: "Januari 2027" },
      { id: "INV-2026-12M", title: "Uang Makan & Catering (Tambahan)", category: "Makan", studentId: "20261001", amount: 300000, dueDate: "2026-12-28", status: "Jatuh Tempo", period: "Desember 2026" },
      { id: "INV-2026-12", title: "SPP Bulan Desember 2026", category: "SPP", studentId: "20261001", amount: 850000, dueDate: "2026-12-10", status: "Lunas", period: "Desember 2026", paidAt: "2026-12-06T09:42:00", method: "VA BSI", refNo: "PAY-BSI-261206-881" },
      { id: "INV-2026-11", title: "SPP Bulan November 2026", category: "SPP", studentId: "20261001", amount: 850000, dueDate: "2026-11-10", status: "Lunas", period: "November 2026", paidAt: "2026-11-05T14:12:00", method: "QRIS", refNo: "PAY-QR-261105-442" },
      { id: "INV-2026-10K", title: "Kegiatan Rihlah & Outbound", category: "Kegiatan", studentId: "20261001", amount: 250000, dueDate: "2026-10-20", status: "Lunas", period: "Oktober 2026", paidAt: "2026-10-14T11:30:00", method: "VA Mandiri", refNo: "PAY-MDR-261014-129" }
    ],
    permissions: [
      { id: "IZ-501", studentId: "20261003", studentName: "Farhan Maulana Hidayat", type: "Pulang Keluarga", reason: "Acara walimah kakak kandung", outDate: "2026-12-24", returnDate: "2026-12-26", status: "Disetujui", approvedBy: "Ustadz Ridwan Hakim" },
      { id: "IZ-502", studentId: "20261002", studentName: "Ahmad Zaki Pratama", type: "Berobat Luar", reason: "Kontrol dokter gigi di Kota Malang", outDate: "2026-12-26", returnDate: "2026-12-26", status: "Menunggu", approvedBy: "-" },
      { id: "IZ-503", studentId: "20261001", studentName: "Muhammad Raihan Saputra", type: "Keperluan Sekolah", reason: "Lomba Olimpiade Matematika tingkat kota", outDate: "2026-12-27", returnDate: "2026-12-27", status: "Menunggu", approvedBy: "-" },
      { id: "IZ-504", studentId: "20261004", studentName: "Nabil Khairul Anam", type: "Pulang Liburan", reason: "Kunjungan keluarga akhir pekan", outDate: "2026-12-18", returnDate: "2026-12-20", status: "Selesai", approvedBy: "Ustadz Ridwan Hakim" }
    ],
    violations: [
      { id: "VL-701", studentId: "20261004", studentName: "Nabil Khairul Anam", date: "2026-12-22", category: "Keterlambatan", description: "Terlambat jamaah subuh 15 menit", severity: "Ringan", points: 5, action: "Teguran lisan & membersihkan mushola" },
      { id: "VL-702", studentId: "20261002", studentName: "Ahmad Zaki Pratama", date: "2026-12-19", category: "Kerapihan", description: "Loker asrama tidak tertata saat sidak", severity: "Ringan", points: 4, action: "Merapikan kamar bersama pembina" },
      { id: "VL-703", studentId: "20261001", studentName: "Muhammad Raihan Saputra", date: "2026-12-10", category: "Atribut", description: "Lupa mengenakan peci saat apel pagi", severity: "Ringan", points: 3, action: "Peringatan tertulis ringan" }
    ],
    patrolCheckpoints: [
      { id: "CP-1", code: "M", name: "Masjid Al-Ihsan", lat: -7.92145, lng: 112.59610, mapX: 300, mapY: 54, checkedIn: true, lastCheck: "2026-12-25T21:05:00", note: "Area masjid aman, lampu teras menyala." },
      { id: "CP-2", code: "F", name: "Gedung Al-Fatih Lt.2", lat: -7.92198, lng: 112.59542, mapX: 119, mapY: 149, checkedIn: true, lastCheck: "2026-12-25T21:20:00", note: "Seluruh santri kamar 201-208 sudah berada di kamar." },
      { id: "CP-3", code: "N", name: "Gedung An-Nur", lat: -7.92192, lng: 112.59684, mapX: 480, mapY: 149, checkedIn: false, lastCheck: null, note: "" },
      { id: "CP-4", code: "K", name: "Kantin & Koperasi", lat: -7.92241, lng: 112.59555, mapX: 119, mapY: 243, checkedIn: false, lastCheck: null, note: "" },
      { id: "CP-5", code: "G", name: "Pos Gerbang Utama", lat: -7.92265, lng: 112.59618, mapX: 300, mapY: 246, checkedIn: true, lastCheck: "2026-12-25T20:50:00", note: "Pintu gerbang dikunci pukul 20.45 WIB." }
    ],
    patrolLogs: [
      { id: "PL-1", checkpointId: "CP-2", checkpointName: "Gedung Al-Fatih Lt.2", time: "2026-12-25T21:20:00", coords: "-7.92198, 112.59542", accuracy: "12 m (Simulasi)", note: "Seluruh santri kamar 201-208 sudah di kamar." },
      { id: "PL-2", checkpointId: "CP-1", checkpointName: "Masjid Al-Ihsan", time: "2026-12-25T21:05:00", coords: "-7.92145, 112.59610", accuracy: "10 m (Simulasi)", note: "Area masjid aman, lampu teras menyala." },
      { id: "PL-3", checkpointId: "CP-5", checkpointName: "Pos Gerbang Utama", time: "2026-12-25T20:50:00", coords: "-7.92265, 112.59618", accuracy: "8 m (Simulasi)", note: "Gerbang terkunci sesuai jadwal malam." }
    ],
    schedules: [
      { time: "07:00 - 08:30", kelas: "XI IPA 1", subject: "Fiqih Ibadah", room: "R. Al-Kindi 2" },
      { time: "09:00 - 10:30", kelas: "X IPA 1", subject: "Bahasa Arab", room: "R. Al-Farabi 1" },
      { time: "15:45 - 17:00", kelas: "Halaqah B", subject: "Tahfidz Al-Qur'an", room: "Masjid Lt. 2" }
    ],
    monthlyAttendance: [
      { label: "Agu", value: 94 },
      { label: "Sep", value: 96 },
      { label: "Okt", value: 92 },
      { label: "Nov", value: 95 },
      { label: "Des", value: 97 }
    ],
    monthlyFinance: [
      { label: "Agu", value: 142, display: "142 jt" },
      { label: "Sep", value: 158, display: "158 jt" },
      { label: "Okt", value: 151, display: "151 jt" },
      { label: "Nov", value: 164, display: "164 jt" },
      { label: "Des", value: 172, display: "172 jt" }
    ]
  };

  global.IHSANKU.DEMO_ACCOUNTS = DEMO_ACCOUNTS;
  global.IHSANKU.DEFAULT_STATE = DEFAULT_STATE;
})(window);
