# Portfolio Hisyam — Junior Web Developer

Struktur proyek ini sudah dipisah agar lebih mudah diedit di VS Code.

## Struktur Folder

```
portfolio-project/
├── index.html      → Struktur halaman (HTML) + konfigurasi Tailwind
├── css/
│   └── style.css   → Semua animasi & style custom
├── js/
│   └── main.js     → Semua interaktivitas (scrollspy, magnetic button, dll)
└── assets/         → Taruh gambar/foto kamu di sini (kosong untuk sekarang)
```

## Cara Menjalankan

Karena proyek ini pakai Tailwind CDN (bukan build process), kamu tidak perlu install apa pun. Cukup:

1. Buka folder ini di VS Code (`File > Open Folder...`)
2. Install extension **Live Server** (by Ritwick Dey) dari Extensions Marketplace
3. Klik kanan pada `index.html` → **Open with Live Server**

Situs akan terbuka otomatis di browser dan auto-reload setiap kali kamu simpan perubahan.

## Catatan

- Tailwind config (warna, font, spacing) masih ada di dalam `<script id="tailwind-config">` pada `index.html`, karena itu bagian dari setup Tailwind CDN, bukan CSS biasa.
- Google Fonts & Material Symbols masih dimuat lewat CDN di `<head>`.
- Semua animasi custom (hero portrait, pinned skills, wipe reveal, dll) ada di `css/style.css` dan `js/main.js` — cari komentar `/* ---------- Nama Bagian ---------- */` untuk navigasi cepat.

## Fitur Baru: Dark Mode

- Tombol toggle (ikon matahari/bulan) ada di navbar, kelasnya `#theme-toggle`.
- Preferensi tersimpan di `localStorage` (key `theme`), dan otomatis mengikuti preferensi sistem (`prefers-color-scheme`) jika belum pernah dipilih manual.
- Warna dark mode ditambahkan lewat token baru di `tailwind-config`: `dark-bg`, `dark-surface-alt`, `dark-text`, `dark-text-secondary`, `dark-primary`, `dark-primary-container`. Kalau mau ubah palet dark mode, edit nilai hex-nya di sana.
- Ada script kecil di `<head>` (sebelum CSS dimuat) yang set class `dark` di awal supaya tidak ada "flash" warna terang sebelum halaman siap.

## Fitur Baru: Circuit Canvas (Hero)

- Elemen `<canvas id="circuit-canvas">` di section Hero menampilkan grid titik-titik yang saling terhubung seperti sirkuit/blueprint — cocok dengan tema "DEV_ARCHIVE".
- Titik-titik bergerak halus dan menjauh dari kursor saat mouse digerakkan di area hero (efek magnetik ringan).
- Otomatis nonaktif jika pengguna mengaktifkan `prefers-reduced-motion`.
- Logikanya ada di `js/main.js`, cari komentar `/* ---------------- Hero circuit canvas ---------------- */`.

## Fitur Baru: 3D Tilt Effect pada Card

Semua "card container" di situs ini sekarang punya efek 3D interaktif saat kursor digerakkan di atasnya:

- **Foto profil hero** (bingkai foto)
- **Kartu identitas** di section About (NAME/STATUS/EDUCATION/FOCUS)
- **3 kartu skill** (Frontend/Backend/Database)
- **3 gambar project** di section Projects

Efeknya meliputi:
- Rotasi 3D (`rotateX`/`rotateY`) mengikuti posisi kursor terhadap card, dengan sedikit efek "terangkat" (`translateZ`).
- Sorotan cahaya (glare) lembut yang mengikuti posisi kursor, warnanya menyesuaikan light/dark mode.
- Bayangan dinamis yang muncul saat card di-hover, membuat card terasa "melayang".
- Transisi kembali ke posisi normal yang halus (spring-like) saat kursor menjauh.
- Otomatis nonaktif untuk pengguna dengan `prefers-reduced-motion`.

Cara menambah efek ini ke elemen baru: tambahkan class `tilt-3d` + atribut `data-tilt` (dan opsional `data-tilt-max="10"` untuk mengatur sudut kemiringan maksimum) pada elemen tersebut. Logikanya ada di `js/main.js`, cari komentar `/* ---------------- 3D Tilt Cards ---------------- */`, dan CSS-nya di `css/style.css` pada bagian `/* ---------- 3D Tilt Cards ---------- */`.
