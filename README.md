# INSANKU-Pondok — Sistem Informasi Manajemen Pondok Pesantren

INSANKU-Pondok adalah aplikasi web demonstrasi untuk membantu menggambarkan pengelolaan informasi dan aktivitas pondok pesantren. Aplikasi menyediakan antarmuka berdasarkan lima peran pengguna: **Santri, Wali Santri, Ustadz, Musyrif, dan Pimpinan**.

Versi dalam repositori ini menggunakan **HTML5, CSS hasil build Tailwind CSS lokal, dan Vanilla JavaScript**. Data contoh serta perubahan selama simulasi disimpan pada `localStorage` browser. Versi ini belum menggunakan backend atau basis data server.

## Daftar Isi

- [Fitur](#fitur)
- [Teknologi](#teknologi)
- [Persyaratan](#persyaratan)
- [Menjalankan Aplikasi](#menjalankan-aplikasi)
- [Akun Demo](#akun-demo)
- [Panduan Fitur Berdasarkan Peran](#panduan-fitur-berdasarkan-peran)
- [Struktur Direktori](#struktur-direktori)
- [Arsitektur JavaScript](#arsitektur-javascript)
- [Penyimpanan Data](#penyimpanan-data)
- [Konfigurasi](#konfigurasi)
- [Batasan Versi Demo](#batasan-versi-demo)
- [Pengembangan Lanjutan](#pengembangan-lanjutan)

## Fitur

### Santri
- Dashboard ringkasan informasi santri.
- Cashless dan simulasi transaksi.
- Kartu identitas santri dengan tampilan kode QR.
- Perpustakaan, pencarian buku, peminjaman, dan pengembalian simulasi.

### Wali Santri
- Dashboard dan profil anak.
- Informasi akademik dan tahfidz.
- Informasi kedisiplinan dan kesehatan.
- Notifikasi.
- Informasi tagihan, detail pembayaran, dan riwayat pembayaran simulasi.

### Ustadz
- Dashboard pengajar.
- Daftar dan detail santri.
- Pencatatan presensi dan riwayat presensi.
- Pengelolaan nilai.
- Pencatatan tahfidz dan riwayat tahfidz.
- Riwayat aktivitas.

### Musyrif
- Dashboard pemantauan.
- Daftar dan detail santri.
- Patroli LBS/checkpoint.
- Pengelolaan perizinan, pengajuan izin, dan riwayat perizinan.
- Pencatatan pelanggaran.

### Pimpinan
- Dashboard ringkasan pesantren.
- Laporan akademik.
- Laporan administrasi.
- Rekap presensi.
- Rekap keuangan.
- Rekap data santri.
- Ekspor laporan ke CSV pada halaman yang menyediakan tombol ekspor.

## Teknologi

| Teknologi | Kegunaan |
|---|---|
| HTML5 | Struktur halaman dan antarmuka |
| Tailwind CSS lokal | Styling antarmuka; file CSS hasil build tersedia di proyek |
| Vanilla JavaScript | Interaksi, navigasi, autentikasi demo, dan logika halaman |
| Browser `localStorage` | Penyimpanan data simulasi pada browser |
| SVG | Ikon, grafik, dan elemen visual |
| CSV | Ekspor data laporan |

Aplikasi tidak memerlukan framework JavaScript seperti React atau Vue untuk dijalankan.

## Persyaratan

Untuk membuka versi demo:
- Browser modern (Chrome, Edge, Firefox, atau browser lain yang mendukung JavaScript).
- Seluruh folder dan file proyek harus tetap berada dalam struktur direktori yang sama.

Node.js tidak diperlukan untuk sekadar menjalankan website karena file CSS hasil build sudah disertakan.

## Menjalankan Aplikasi

### Opsi 1 — Membuka langsung

1. Unduh atau salin folder proyek.
2. Ekstrak arsip ZIP jika proyek masih berbentuk arsip.
3. Buka folder proyek.
4. Jalankan `index.html` menggunakan browser.
5. Pada halaman awal, pilih **Masuk** atau **Akun Demo**.

### Opsi 2 — Menggunakan Visual Studio Code dan Live Server

1. Buka folder proyek melalui Visual Studio Code.
2. Pasang ekstensi **Live Server** jika belum tersedia.
3. Klik kanan `index.html`.
4. Pilih **Open with Live Server**.
5. Website akan terbuka pada alamat localhost yang disediakan Live Server.

Penggunaan localhost disarankan apabila browser membatasi fitur tertentu saat halaman dibuka melalui skema `file://`, misalnya akses lokasi.

### Catatan proses build CSS

Arsip proyek ini menyertakan `assets/css/output.css` sehingga website dapat dijalankan tanpa proses build. File `src/css/input.css` disertakan sebagai sumber CSS.

Pada arsip yang didokumentasikan, berkas `package.json`, `tailwind.config.js`, dan `postcss.config.js` tidak tersedia. Karena itu, perintah `npm install`, `npm run build:css`, atau `npm run watch:css` belum dapat dijalankan dari arsip ini sebelum konfigurasi proyek Node.js/Tailwind tersebut ditambahkan.

## Akun Demo

Buka halaman `pages/auth/demo-accounts.html` untuk melihat akun demo dan menggunakan pilihan masuk yang tersedia.

| Peran | Email | ID / Identitas | Kata sandi |
|---|---|---|---|
| Santri | `santri@ihsanku.sch.id` | `20261001` | `Password123!` |
| Wali Santri | `wali@ihsanku.sch.id` | `WL-2026-001` | `Password123!` |
| Ustadz | `ustadz@ihsanku.sch.id` | `UST-2019-014` | `Password123!` |
| Musyrif | `musyrif@ihsanku.sch.id` | `MSR-2021-007` | `Password123!` |
| Pimpinan | `pimpinan@ihsanku.sch.id` | `PMP-2015-001` | `Password123!` |

**Penting:** akun dan kata sandi di atas hanya untuk demonstrasi. Jangan gunakan kredensial demo untuk layanan produksi atau data nyata.

## Panduan Fitur Berdasarkan Peran

1. Buka website melalui `index.html`.
2. Masuk menggunakan akun demo sesuai peran.
3. Setelah login, sistem menampilkan halaman dan navigasi yang sesuai dengan peran akun.
4. Pilih menu melalui navigasi aplikasi.
5. Untuk fitur yang menyediakan formulir, lengkapi data lalu gunakan tombol simpan/kirim yang tersedia.
6. Gunakan menu keluar/logout untuk mengakhiri sesi.

Nama menu dapat mengikuti label yang ditampilkan pada antarmuka website.

## Struktur Direktori

```text
ihsanku-web/
├── index.html
├── .env.example
├── .gitignore
├── README.md
├── src/
│   └── css/
│       └── input.css
├── assets/
│   ├── css/
│   │   └── output.css
│   ├── img/
│   │   └── logo-ihsanku.svg
│   └── js/
│       ├── config/
│       │   └── env.js
│       ├── constants/
│       │   ├── roles.js
│       │   └── theme.js
│       ├── data/
│       │   └── mockData.js
│       ├── utils/
│       │   ├── csvExport.js
│       │   ├── formatters.js
│       │   ├── svgCharts.js
│       │   └── urlSafety.js
│       ├── services/
│       │   ├── authService.js
│       │   ├── notificationService.js
│       │   ├── stateStore.js
│       │   ├── storageService.js
│       │   └── syncQueue.js
│       ├── components/
│       │   ├── icons.js
│       │   ├── layout.js
│       │   └── ui.js
│       └── pages/
│           ├── auth.js
│           ├── index.js
│           ├── musyrif.js
│           ├── pimpinan.js
│           ├── santri.js
│           ├── sharedLab.js
│           ├── ustadz.js
│           └── wali.js
└── pages/
    ├── auth/
    │   ├── demo-accounts.html
    │   ├── forgot-password.html
    │   └── login.html
    ├── santri/
    │   ├── cashless.html
    │   ├── dashboard.html
    │   ├── identity-card.html
    │   └── library.html
    ├── wali/
    │   ├── academic.html
    │   ├── child-profile.html
    │   ├── dashboard.html
    │   ├── discipline.html
    │   ├── health.html
    │   ├── notifications.html
    │   ├── payment-detail.html
    │   ├── payment-history.html
    │   ├── payments.html
    │   └── tahfidz.html
    ├── ustadz/
    │   ├── attendance-history.html
    │   ├── attendance.html
    │   ├── dashboard.html
    │   ├── grades.html
    │   ├── history.html
    │   ├── student-detail.html
    │   ├── students.html
    │   ├── tahfidz-history.html
    │   └── tahfidz.html
    ├── musyrif/
    │   ├── dashboard.html
    │   ├── patrol-lbs.html
    │   ├── permission-history.html
    │   ├── permission-request.html
    │   ├── permissions.html
    │   ├── student-detail.html
    │   ├── students.html
    │   └── violations.html
    ├── pimpinan/
    │   ├── academic-reports.html
    │   ├── admin-reports.html
    │   ├── attendance-summary.html
    │   ├── dashboard.html
    │   ├── finance-summary.html
    │   ├── reports.html
    │   └── student-summary.html
    └── shared/
        ├── tahap3-lab.html
        └── tahap4-lab.html
```

## Arsitektur JavaScript

Kode JavaScript dipisahkan berdasarkan tanggung jawab agar lebih mudah dirawat.

| Direktori / File | Tanggung jawab |
|---|---|
| `config/env.js` | Konfigurasi dasar aplikasi dan helper URL |
| `constants/roles.js` | Definisi role, urutan role, navigasi, dan status |
| `constants/theme.js` | Konstanta tema |
| `data/mockData.js` | Data contoh dan state awal |
| `services/authService.js` | Login demo, sesi, logout, dan pemeriksaan role |
| `services/storageService.js` | Membaca, menyimpan, dan mengelola data browser |
| `services/stateStore.js` | Pengelolaan state aplikasi |
| `services/syncQueue.js` | Simulasi antrean sinkronisasi |
| `services/notificationService.js` | Pengelolaan notifikasi pada sisi aplikasi |
| `components/` | Komponen antarmuka, ikon, layout, dan navigasi |
| `pages/` | Logika halaman berdasarkan role |
| `utils/` | Format data, keamanan URL, grafik SVG, dan ekspor CSV |

Halaman HTML memuat file JavaScript yang diperlukan melalui tag `<script>`. Modul-modul tersebut menggunakan namespace global `window.IHSANKU`.

## Penyimpanan Data

Versi demo menggunakan `localStorage` pada browser. Data simulasi yang diubah pengguna dapat tetap tersedia ketika halaman dimuat ulang pada browser dan perangkat yang sama.

Hal-hal yang perlu diperhatikan:
- Data lokal pada satu browser tidak otomatis tersedia pada browser atau perangkat lain.
- Menghapus data situs/browser dapat menghapus data simulasi.
- Mode privat/incognito dapat memiliki perilaku penyimpanan berbeda.
- Mekanisme antrean sinkronisasi pada versi ini merupakan simulasi, bukan integrasi server.

### Reset data demo

Halaman Akun Demo menyediakan kontrol **Reset Data Demo**. Gunakan kontrol tersebut untuk mengembalikan data simulasi ke kondisi awal. Tindakan reset dapat menghapus perubahan yang sebelumnya dilakukan pada browser.

## Konfigurasi

File `.env.example` disediakan sebagai contoh variabel untuk rencana integrasi API. Namun, file `.env` tidak dibaca langsung oleh browser dan tidak otomatis mengubah konfigurasi aplikasi statis ini.

Konfigurasi runtime saat ini berada di:

```text
assets/js/config/env.js
```

Nilai konfigurasi yang digunakan pada versi demo antara lain:
- `APP_NAME`: nama aplikasi.
- `APP_SUBTITLE`: deskripsi singkat aplikasi.
- `VERSION`: versi aplikasi web.
- `USE_MOCK_API`: penanda penggunaan data simulasi.
- `STORAGE_PREFIX`: awalan key penyimpanan pada localStorage.
- `BASE_PATH`: dasar path untuk resolusi URL.
- `OFFLINE_SYNC_SIMULATION`: penanda simulasi sinkronisasi offline.

Untuk mengubah perilaku aplikasi, sesuaikan file konfigurasi JavaScript tersebut. Jangan menaruh password, token rahasia, atau kredensial layanan privat di kode frontend karena nilai JavaScript dapat dilihat pengguna browser.

## Batasan Versi Demo

- Aplikasi menggunakan data contoh/mock data.
- Belum terdapat backend dan basis data server yang terhubung.
- Login merupakan autentikasi demonstrasi, bukan autentikasi produksi.
- Data perubahan disimpan secara lokal di browser.
- Fitur pembayaran, cashless, QR, dan alur transaksi merupakan simulasi; bukan pemrosesan pembayaran nyata.
- Antrean sinkronisasi offline merupakan simulasi.
- Data dan akses belum dirancang untuk menangani kebutuhan keamanan, audit, dan privasi operasional pesantren sesungguhnya.

## Pengembangan Lanjutan

Sebelum digunakan secara operasional, pengembangan yang disarankan:

1. Menyediakan backend API dan basis data terpusat.
2. Mengganti autentikasi demo dengan autentikasi server yang aman.
3. Menerapkan otorisasi role di backend, bukan hanya menyembunyikan menu di frontend.
4. Menambahkan validasi input dan pencatatan audit aktivitas.
5. Mengintegrasikan layanan pembayaran resmi jika diperlukan.
6. Mengatur perlindungan data pribadi santri dan wali.
7. Menambahkan pengujian, backup, dan pemulihan data.
8. Menyiapkan konfigurasi build Tailwind dan `package.json` apabila proses kompilasi CSS ingin dikelola melalui npm.

---

**INSANKU-Pondok**  
Sistem Informasi Manajemen Pondok Pesantren  
Dokumentasi untuk versi web demonstrasi.