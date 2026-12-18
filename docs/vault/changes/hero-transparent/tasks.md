# Foto hero transparan

## Unit HERO: Beranda S-00

- **Files:** `prototype/assets/hero-trio-sultra.png`, `prototype/js/screens/home.js`, `prototype/styles/home.css`, `prototype/index.html`.

| Bolt | Criteria | Status | Verification Evidence |
| --- | --- | --- | --- |
| HERO-01 | AC-01, AC-02 | done | PASS: PNG 1254 x 1254 dengan sampel alpha 0 di sela pekerja dan pita. Playwright Chromium pada 1440, 1150 dan 375 px mencatat jarak bawah 0 px, judul tetap, Cari Lowongan membuka 04a. |
| HERO-02 | AC-03 | done | PASS: Playwright Chromium pada 1521 x 738 CSS px dengan skala 1,25. Jarak gambar ke bawah layar dari 22,11 px menjadi 0 px. Panel berikutnya mulai 8 px di luar layar dan muncul saat digulir. |

Koreksi desktop memakai tinggi viewport dikurangi header beranda 110 px. Delapan ukuran desktop dari 1150 x 720 hingga 1920 x 1080 lulus. Cek animasi dan reduced motion pada 1521 x 738 lulus. Pada 375 px susunan vertikal tetap dapat digulir. Tinggi header perlu disesuaikan jika ukuran masthead atau navbar berubah.

Pemeriksaan visual desktop dan mobile dilakukan dengan font lokal. Animasi desktop diukur pada 80 ms dan setelah selesai. Pada 375 px gerakan dikurangi. PNG hasil penyuntingan generatif dapat berbeda detail dari JPG sumber yang tetap disimpan. `node --check prototype/js/screens/home.js` lulus, `node --test tests/national-locations.test.cjs` lulus 4/4.
