# APP-Ihsanku pondok — Web Edition (HTML, Tailwind CSS Lokal & JavaScript)

Rekonstruksi versi web dari struktur aplikasi **APP-Ihsanku pondok** menggunakan **HTML5**, **Tailwind CSS v3 lokal (TANPA CDN)**, dan **Vanilla JavaScript modular** dengan pemisahan folder yang rapi.

> **Catatan Sumber & Data:** Karena arsip `APP-Ihsanku pondok.zip` yang diberikan berupa metadata dan daftar struktur direktori (tanpa isi file sumber seperti `constants/colors.ts` atau `data/mockData.ts`), palet warna, teks antarmuka, dan data contoh di versi web ini menggunakan *mock data* representatif yang memetakan seluruh role dan layar asli. Anda dapat mengganti token warna di `tailwind.config.js` dan data dummy di `assets/js/data/mockData.js`.

## Cara Menjalankan

### 1. Pratinjau Langsung (Tanpa Install Node.js)
File `assets/css/output.css` sudah dibundel secara lokal (berisi seluruh class utility yang digunakan di proyek ini tanpa CDN). Anda cukup membuka `index.html` langsung di browser atau melalui VS Code **Live Server**.

### 2. Build Ulang Tailwind CSS Secara Lokal (Tanpa CDN)
Pastikan Node.js dan npm sudah terpasang, lalu jalankan perintah berikut di root folder proyek:

```bash
npm install
npm run build:css
```

Untuk mode pengembangan (auto-rebuild setiap kali HTML/JS/CSS berubah):

```bash
npm run watch:css
```

## Akun Demo Setiap Role

Buka `pages/auth/demo-accounts.html` untuk masuk sekali klik atau menyalin kredensial.

| Role | Nama Persona | ID / Login | Email | Password |
| :--- | :--- | :--- | :--- | :--- |
| **Santri** | Muhammad Raihan Saputra | NIS: `20261001` | `santri@ihsanku.sch.id` | `Password123!` |
| **Wali Santri** | Hendra Saputra | ID: `WL-2026-001` | `wali@ihsanku.sch.id` | `Password123!` |
| **Ustadz** | Ustadz Ahmad Fauzi, S.Pd.I. | NIP: `UST-2019-014` | `ustadz@ihsanku.sch.id` | `Password123!` |
| **Musyrif** | Ustadz Ridwan Hakim | ID: `MSR-2021-007` | `musyrif@ihsanku.sch.id` | `Password123!` |
| **Pimpinan** | K.H. Dr. Hasanuddin Mansur | Kode: `PMP-2015-001` | `pimpinan@ihsanku.sch.id` | `Password123!` |

## Struktur Folder

```text
ihsanku-web/
├── package.json              # Script build Tailwind CSS CLI lokal (tanpa CDN)
├── tailwind.config.js        # Konfigurasi token warna, font, shadow
├── postcss.config.js         # Konfigurasi PostCSS
├── .env.example
├── .gitignore
├── README.md
├── index.html                # Landing page & onboarding interaktif
├── src/
│   └── css/
│       └── input.css         # Sumber @tailwind directives & komponen CSS
├── assets/
│   ├── css/
│   │   └── output.css        # CSS hasil build lokal (offline-ready)
│   ├── img/
│   │   └── logo-ihsanku.svg  # Logo vektor lokal
│   └── js/
│       ├── config/env.js
│       ├── constants/        # roles.js, theme.js
│       ├── data/             # mockData.js
│       ├── utils/            # formatters, urlSafety, csvExport, svgCharts
│       ├── services/         # storage, auth, syncQueue, stateStore, notification
│       ├── components/       # icons, ui, layout (Sidebar, Header, BottomNav)
│       └── pages/            # Controller per role (index, auth, santri, wali, ustadz, musyrif, pimpinan, sharedLab)
└── pages/
    ├── auth/                 # login, forgot-password, demo-accounts (3)
    ├── santri/               # dashboard, cashless, identity-card, library (4)
    ├── wali/                 # dashboard, child-profile, academic, tahfidz, discipline, health, notifications, payments, payment-detail, payment-history (10)
    ├── ustadz/               # dashboard, students, student-detail, attendance, attendance-history, grades, tahfidz, tahfidz-history, history (9)
    ├── musyrif/              # dashboard, students, student-detail, patrol-lbs, permissions, permission-request, permission-history, violations (8)
    ├── pimpinan/             # dashboard, reports, academic-reports, admin-reports, attendance-summary, finance-summary, student-summary (7)
    └── shared/               # tahap3-lab, tahap4-lab (2)
```

## Catatan Keamanan & Fitur Lokal
- **Zero CDN:** Tidak memuat `cdn.tailwindcss.com`, Google Fonts eksternal, CDN ikon, CDN grafik, maupun API eksternal.
- **Berfungsi di `file://` dan `http://`:** Seluruh skrip menggunakan path relatif dan namespace global `window.IHSANKU` sehingga tidak terkena blokir CORS ES Module saat dibuka langsung.
- **Persistensi Lokal:** Perubahan presensi, nilai, tahfidz, perizinan, pelanggaran, peminjaman buku, cashless, dan pembayaran tersimpan di `localStorage` dan dapat di-reset melalui tombol **Reset Data Demo** di halaman Akun Demo.
