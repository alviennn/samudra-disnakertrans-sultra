# Pemeriksaan motion

## Unit MOT: Interaksi prototipe HTML

- **Files:** `prototype/index.html`, `prototype/js/app.js`, `prototype/js/store.js`, `prototype/styles/motion.css`.

| Bolt | Criteria | Status | Verification Evidence |
| --- | --- | --- | --- |
| MOT-01 | AC-01, AC-02, AC-03 | done | PASS: Playwright Chromium lokal, 19 layar pada 1440 dan 375 px tanpa perubahan dimensi akibat motion. Interaksi desktop normal dan reduce lulus. |

- 2026-12-16. Playwright melalui Node, file lokal tanpa font jaringan. Beranda menghasilkan 5 animasi, pencarian 1, pilihan lowongan baru 1, notifikasi 1, dialog 2. Pilihan ulang, alasan laporan, Escape dan filter tidak memicu animasi masuk. Mode reduce menghasilkan 0 animasi baru dan kedua jalur Job Fair bergulir langsung.
- Efek geser halaman sempat menambah tinggi 8 px. Uji ulang dengan efek pudar 200 ms menunjukkan selisih 0 px. Tinjauan kode terhadap standar dan spesifikasi selesai.
- `node --check` untuk app.js dan store.js lulus. `node --test tests/national-locations.test.cjs` lulus 4/4.
- Batasan lama pada 375 px, navbar membutuhkan 1117 px dengan atau tanpa motion.css. Pengujian perangkat fisik dan browser lain belum dilakukan.
