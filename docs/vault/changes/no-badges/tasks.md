# Penerapan tanpa badge

## Unit NB: Status dan metadata inline

- **Files:** `prototype/`, `DESIGN.md`, Figma SAMUDERA-DESIGN.

| Bolt | Criteria | Status | Verification Evidence |
| --- | --- | --- | --- |
| NB-01 | AC-01, AC-02 | done | PASS: node --check seluruh prototype/js/**/*.js; pencarian badge/badgeClass/nav-verified-pill/frosted-pill pada prototype menghasilkan 0 hasil. Status-text tanpa latar/border/radius/padding; metadata hero dan referensi lamaran berupa teks; cache aset v60. |
| NB-02 | AC-01, AC-02, AC-03 | done | PASS: Figma Plugin API mengubah 324 target status/metadata termasuk contoh dan instance; audit akhir 5 halaman menghasilkan 0 nama badge, 0 wadah berdekorasi dan 0 teks kosong pada 285 target bernama yang diperiksa ulang. Library StatusInline dan Web/ExternalPlatformText diperbarui. Screenshot library, pencarian, Perusahaan, Admin dan Super Admin ditinjau. |
| NB-03 | AC-03 | done | PASS: audit Chrome via playwright-core pada localhost:8765, 19 layar x 2 viewport (1440/375), 252 kemunculan status tanpa wadah/dekorasi badge, 0 runtime error; pemilihan lowongan dan dialog redirect/report/event diperiksa. DESIGN disinkronkan. |

- Metode browser: skrip Node inline memakai playwright-core yang sudah terpasang dan Chrome lokal; tidak menginstal dependency. Playwright CLI terhalang cache AppData, jalur langsung berhasil. Screenshot web lokal di `.playwright-cache/no-badge-*.png`; aset Figma tidak disalin ke source.
- Batas: pengujian lokal hanya prototipe Pencari Kerja yang tersedia; role lain diperiksa di Figma. Overflow navbar mobile sebelumnya masih ada dan bukan klaim lulus layout responsif penuh. Pemeriksaan screenshot Figma memakai sampel tiap role, bukan seluruh layar pada setiap state. Gate 2/3 proyek tetap belum disetujui.
