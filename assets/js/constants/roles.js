(function (global) {
  "use strict";
  global.IHSANKU = global.IHSANKU || {};

  var ROLES = {
    santri: {
      key: "santri",
      label: "Santri",
      shortLabel: "Santri",
      badgeClass: "badge-teal",
      accentColor: "teal",
      gradientFrom: "from-teal-600",
      gradientTo: "to-emerald-700",
      dashboard: "pages/santri/dashboard.html",
      description: "Portal mandiri santri untuk saldo cashless, kartu identitas digital, dan perpustakaan.",
      nav: [
        { id: "dashboard", label: "Dashboard", href: "pages/santri/dashboard.html", icon: "home", bottom: true },
        { id: "cashless", label: "Dompet Cashless", href: "pages/santri/cashless.html", icon: "wallet", bottom: true },
        { id: "identity-card", label: "Kartu Santri", href: "pages/santri/identity-card.html", icon: "idCard", bottom: true },
        { id: "library", label: "Perpustakaan", href: "pages/santri/library.html", icon: "bookOpen", bottom: true }
      ]
    },
    wali: {
      key: "wali",
      label: "Wali Santri",
      shortLabel: "Wali",
      badgeClass: "badge-sky",
      accentColor: "sky",
      gradientFrom: "from-sky-600",
      gradientTo: "to-teal-700",
      dashboard: "pages/wali/dashboard.html",
      description: "Pantau perkembangan akademik, tahfidz, kedisiplinan, kesehatan, notifikasi, dan pembayaran SPP anak.",
      nav: [
        { id: "dashboard", label: "Dashboard", href: "pages/wali/dashboard.html", icon: "home", bottom: true },
        { id: "child-profile", label: "Profil Anak", href: "pages/wali/child-profile.html", icon: "user", bottom: false },
        { id: "academic", label: "Akademik", href: "pages/wali/academic.html", icon: "graduation", bottom: true },
        { id: "tahfidz", label: "Tahfidz", href: "pages/wali/tahfidz.html", icon: "bookOpen", bottom: false },
        { id: "discipline", label: "Kedisiplinan", href: "pages/wali/discipline.html", icon: "shield", bottom: false },
        { id: "health", label: "Kesehatan", href: "pages/wali/health.html", icon: "heart", bottom: false },
        { id: "payments", label: "Pembayaran", href: "pages/wali/payments.html", icon: "creditCard", bottom: true },
        { id: "payment-history", label: "Riwayat Bayar", href: "pages/wali/payment-history.html", icon: "receipt", bottom: false },
        { id: "notifications", label: "Notifikasi", href: "pages/wali/notifications.html", icon: "bell", bottom: true }
      ]
    },
    ustadz: {
      key: "ustadz",
      label: "Ustadz",
      shortLabel: "Ustadz",
      badgeClass: "badge-indigo",
      accentColor: "indigo",
      gradientFrom: "from-indigo-600",
      gradientTo: "to-teal-700",
      dashboard: "pages/ustadz/dashboard.html",
      description: "Kelola presensi kelas, nilai akademik, setoran tahfidz, data santri binaan, dan riwayat mengajar.",
      nav: [
        { id: "dashboard", label: "Dashboard", href: "pages/ustadz/dashboard.html", icon: "home", bottom: true },
        { id: "students", label: "Data Santri", href: "pages/ustadz/students.html", icon: "users", bottom: true },
        { id: "attendance", label: "Presensi Kelas", href: "pages/ustadz/attendance.html", icon: "checkSquare", bottom: true },
        { id: "attendance-history", label: "Riwayat Presensi", href: "pages/ustadz/attendance-history.html", icon: "clock", bottom: false },
        { id: "grades", label: "Input Nilai", href: "pages/ustadz/grades.html", icon: "award", bottom: false },
        { id: "tahfidz", label: "Setoran Tahfidz", href: "pages/ustadz/tahfidz.html", icon: "bookOpen", bottom: true },
        { id: "tahfidz-history", label: "Riwayat Tahfidz", href: "pages/ustadz/tahfidz-history.html", icon: "list", bottom: false },
        { id: "history", label: "Riwayat Aktivitas", href: "pages/ustadz/history.html", icon: "history", bottom: false }
      ]
    },
    musyrif: {
      key: "musyrif",
      label: "Musyrif",
      shortLabel: "Musyrif",
      badgeClass: "badge-amber",
      accentColor: "amber",
      gradientFrom: "from-amber-600",
      gradientTo: "to-orange-700",
      dashboard: "pages/musyrif/dashboard.html",
      description: "Pengawasan asrama, patroli berbasis LBS/GPS, perizinan keluar-masuk santri, dan pencatatan pelanggaran.",
      nav: [
        { id: "dashboard", label: "Dashboard", href: "pages/musyrif/dashboard.html", icon: "home", bottom: true },
        { id: "students", label: "Santri Asrama", href: "pages/musyrif/students.html", icon: "users", bottom: false },
        { id: "patrol-lbs", label: "Patroli LBS", href: "pages/musyrif/patrol-lbs.html", icon: "mapPin", bottom: true },
        { id: "permissions", label: "Perizinan", href: "pages/musyrif/permissions.html", icon: "fileCheck", bottom: true },
        { id: "permission-request", label: "Ajukan Izin", href: "pages/musyrif/permission-request.html", icon: "plusCircle", bottom: false },
        { id: "permission-history", label: "Riwayat Izin", href: "pages/musyrif/permission-history.html", icon: "clock", bottom: false },
        { id: "violations", label: "Pelanggaran", href: "pages/musyrif/violations.html", icon: "alertTriangle", bottom: true }
      ]
    },
    pimpinan: {
      key: "pimpinan",
      label: "Pimpinan",
      shortLabel: "Pimpinan",
      badgeClass: "badge-purple",
      accentColor: "purple",
      gradientFrom: "from-purple-700",
      gradientTo: "to-teal-800",
      dashboard: "pages/pimpinan/dashboard.html",
      description: "Ringkasan eksekutif pesantren: laporan akademik, administrasi, presensi, keuangan, dan statistik santri.",
      nav: [
        { id: "dashboard", label: "Dashboard", href: "pages/pimpinan/dashboard.html", icon: "home", bottom: true },
        { id: "reports", label: "Pusat Laporan", href: "pages/pimpinan/reports.html", icon: "barChart", bottom: true },
        { id: "academic-reports", label: "Lap. Akademik", href: "pages/pimpinan/academic-reports.html", icon: "graduation", bottom: false },
        { id: "admin-reports", label: "Lap. Administrasi", href: "pages/pimpinan/admin-reports.html", icon: "shield", bottom: false },
        { id: "attendance-summary", label: "Rekap Presensi", href: "pages/pimpinan/attendance-summary.html", icon: "checkSquare", bottom: true },
        { id: "finance-summary", label: "Rekap Keuangan", href: "pages/pimpinan/finance-summary.html", icon: "wallet", bottom: true },
        { id: "student-summary", label: "Rekap Santri", href: "pages/pimpinan/student-summary.html", icon: "users", bottom: false }
      ]
    }
  };

  var SHARED_NAV = [
    { id: "tahap3-lab", label: "Lab Tahap 3 (Sync/Auth)", href: "pages/shared/tahap3-lab.html", icon: "cpu" },
    { id: "tahap4-lab", label: "Lab Tahap 4 (Audit)", href: "pages/shared/tahap4-lab.html", icon: "activity" }
  ];

  global.IHSANKU.ROLES = ROLES;
  global.IHSANKU.ROLE_ORDER = ["santri", "wali", "ustadz", "musyrif", "pimpinan"];
  global.IHSANKU.SHARED_NAV = SHARED_NAV;
})(window);
