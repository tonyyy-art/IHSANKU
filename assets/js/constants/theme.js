(function (global) {
  "use strict";
  global.IHSANKU = global.IHSANKU || {};

  global.IHSANKU.STATUS_BADGES = {
    // Kehadiran
    Hadir: "badge-emerald",
    Izin: "badge-amber",
    Sakit: "badge-sky",
    Alpa: "badge-rose",
    // Perizinan
    Menunggu: "badge-amber",
    Disetujui: "badge-emerald",
    Ditolak: "badge-rose",
    Selesai: "badge-slate",
    // Pembayaran
    Lunas: "badge-emerald",
    "Belum Bayar": "badge-rose",
    "Jatuh Tempo": "badge-amber",
    // Perpustakaan
    Tersedia: "badge-emerald",
    Dipinjam: "badge-amber",
    Terlambat: "badge-rose",
    Dikembalikan: "badge-slate",
    // Tahfidz
    Mumtaz: "badge-emerald",
    "Jayyid Jiddan": "badge-teal",
    Jayyid: "badge-sky",
    Maqbul: "badge-amber",
    // Pelanggaran
    Ringan: "badge-amber",
    Sedang: "badge-purple",
    Berat: "badge-rose",
    // Kesehatan
    Pulih: "badge-emerald",
    Observasi: "badge-amber",
    "Rujuk Klinik": "badge-rose",
    // Umum
    Aktif: "badge-emerald",
    Nonaktif: "badge-slate"
  };

  global.IHSANKU.getBadgeClass = function (status) {
    return global.IHSANKU.STATUS_BADGES[status] || "badge-slate";
  };
})(window);
