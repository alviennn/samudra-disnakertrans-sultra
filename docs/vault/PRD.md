# PRD: SAMUDRA (Semua Mudah Dapat Kerja) - Disnakertrans Sultra

- **Owner:** Disnakertrans Provinsi Sulawesi Tenggara | **Status:** `Gate 1 Approved (Rev v4)` | **Tracks:** `[x] Web [ ] Mobile [ ] ML/AI` | **Rev:** `v4 (2026-12-13)`
- **Sumber Acuan:** FigJam `SAMUDRA-DISNAKER-SULTRA (rancangan)` (`obtEidkRS8vrfrFFJexquO`), referensi portal pemda (`etamkerja.kaltimprov.go.id`, `karir.jakarta.go.id`, `nyarigawe.com`, `SIAPkerja/KarirHub`), referensi UX/UI internasional (`wellfound.com`, `welcometothejungle.com`, `indeed.com`), BPS Sultra (Mei 2026), Kode Wilayah Kemendagri `74.01`-`74.72`, UU PDP No. 27/2022, dan keputusan user.
- **Vault Links:** [INTENT.md](file:///d:/Project/samudera/docs/vault/INTENT.md) · `docs/vault/UNITS.md` *(Stage 2)*

> **Aturan Pipeline:** Bangun `P0 → P1 → P2`. Jangan bangun item di **Explicit Non-Goals**. Canonical `AC-XX` berada di [INTENT.md](file:///d:/Project/samudera/docs/vault/INTENT.md).

## 1. Problem, Evidence & Personas
- **Problem:** Informasi pencari kerja dan lowongan di Sulawesi Tenggara tersebar (AK-1 Kab/Kota, SIAPkerja, Glints, Google Form), sementara banyak pencari kerja lokal (termasuk pekerja informal dan lulusan SMA/SMK) kesulitan menyusun CV serta rentan terhadap loker fiktif/pungli. Di sisi lain, Disnakertrans butuh data terpusat untuk verifikasi perusahaan dan pelaporan ketenagakerjaan lintas 17 Kab/Kota.
- **Evidence / Trigger:**
  - **BPS Sultra (Mei 2026):** 1,45185 juta angkatan kerja (1,40148 juta bekerja; TPT 3,47% / ±50.443 pengangguran; **834,16 ribu pekerja informal = 59,52%**). Sektor terbesar: Pertanian/Kehutanan/Perikanan (34,32%), Perdagangan (16,15%), Administrasi Pemerintahan (8,68%), ditambah industri lokal Sultra (pertambangan/pengolahan, konstruksi, jasa/UMKM). Perencanaan awal: **10.000-25.000 akun** (skalabel 50.000+ akun).
  - **Benchmark Portal Pemda (`Etam Kerja` Kaltim, `KarirJakarta`, `SIAPkerja`):** Nilai tambah utama portal pemerintah dibanding portal komersial adalah **kurasi/verifikasi legalitas perusahaan (NIB/NPWP)** untuk mencegah penipuan/calo, **100% gratis tanpa pungutan**, filter inklusif (kab/kota, jenjang pendidikan, disabilitas), serta pelaporan penempatan untuk dinas.
- **Personas (4 Role):**
  - **Pencari Kerja (Job Seeker):** Warga ber-NIK prefix `74` atau berdomisili di 17 Kab/Kota Sultra yang mencari lowongan (bisa browsing sebelum login), melengkapi profil terstruktur/CV, dan melamar (kelanjutan seleksi terjadi di luar website).
  - **Perusahaan:** Pemberi kerja (Sultra maupun nasional) yang mendaftar dengan legalitas usaha (NIB/NPWP/dokumen pendukung), mempublikasikan lowongan setelah terverifikasi, meninjau profil/CV pelamar & menandai triase internal (`Dilanjutkan` / `Tidak Dilanjutkan`), atau mengisi rekap opsional untuk lowongan eksternal.
  - **Admin Disnakertrans:** Petugas dinas yang memverifikasi perusahaan, memoderasi lowongan & menindak laporan loker mencurigakan, mengimpor data AK-1/eksternal (CSV/Excel), menjaga kualitas data, dan mengekspor laporan terpadu per periode & Kab/Kota.
  - **Super Admin:** Pengelola sistem yang mengatur akun admin, RBAC, audit log, konfigurasi sistem terbatas, dan monitoring operasional.

## 2. Success Metrics & Guardrails
| Type | Metric | Baseline | Target | How Measured |
| --- | --- | --- | --- | --- |
| KPI | Kapasitas akun terpusat | Data terpisah (AK-1/SIAPkerja/Glints/Form) | 10.000-25.000 akun (siap scale 50.000+) | Query agregat DB & uji kapasitas |
| KPI | Alur end-to-end Pencari Kerja (browsing → OTP + OCR NIK → profil/CV → kirim lamaran) | Proses manual/tersebar | 100% flow MVP lulus UAT (termasuk pelamar tanpa file PDF via Profil SAMUDRA) | E2E Playwright (`1440px` & `375px`) + UAT |
| KPI | Kualitas & keamanan pasar kerja (anti-loker fiktif) | Belum terkurasi provinsi | 100% lowongan tayang berasal dari perusahaan `Terverifikasi` + kanal lapor loker bermasalah | Tes rule publikasi & moderasi admin |
| KPI | Transparansi laporan Disnakertrans (Internal vs Eksternal) | Rekap manual | Terpisah otomatis: lamaran internal + triase (`Dilanjutkan`/`Tidak Dilanjutkan`) vs klik redirect + rekap opsional | Integration test laporan & ekspor PDF/Excel |
| Guardrail | Kepatuhan PII (UU PDP No. 27/2022) & RBAC | N/A (greenfield) | Consent eksplisit; foto KTP dihapus pasca-OCR; NIK terenkripsi; 0 akses lintas tenant/CV privat | Security audit + tes RBAC 4 role + cek storage |
| Guardrail | Ketahanan data & pemulihan | N/A | Backup & restore teruji sebelum Go-Live | Uji restore ke lingkungan staging |

## 3. Scope, Explicit Non-Goals & Phasing
- **In-Scope (Phase 1 / MVP):**
  - Aplikasi web responsif & ramah koneksi seluler (SSR/ringan untuk halaman publik, `Next.js + NestJS + PostgreSQL + Redis`).
  - **Pencari Kerja:**
    - Eksplorasi & pencarian lowongan publik **tanpa wajib login**: kolom pencarian dual-field (*Apa* / *Di mana*), strip filter pill interaktif + *removable active filter chips* (17 Kab/Kota Sultra `74.01`-`74.72` & seluruh Indonesia dengan prioritas Sultra, sektor industri, pendidikan, tipe kerja, rentang gaji, tag ramah disabilitas/fresh graduate), mode tampilan *Daftar Lowongan* (split-pane) maupun *Per Perusahaan* (grup lowongan bersarang per perusahaan + profil ringkas perusahaan terverifikasi), badge `Terverifikasi Disnakertrans`, serta label `Gratis tanpa pungutan`.
    - Registrasi memakai email + password dengan OTP Email (Resend); login memakai **Email + password**; reset password memakai OTP Email + **persetujuan UU PDP (consent)**.
    - **OCR lokal baca NIK 16 digit dari foto KTP** (+ validasi format NIK Kemendagri `PPKKCC-DDMMYY-XXXX` & fallback koreksi manual) + validasi wilayah **prefix NIK `74` (`7401`-`7415`, `7471`, `7472`) atau domisili Sultra**; foto KTP langsung dihapus pasca-verifikasi, hanya simpan NIK terenkripsi + hash anti-duplikat.
    - Profil terstruktur (No. HP, pendidikan, pengalaman, keterampilan, preferensi, status kerja) + **CV PDF opsional maks. 3 file @ 2 MB (storage privat)** + **Profil SAMUDRA terstruktur siap cetak/unduh** agar pelamar tanpa PDF tetap dapat melamar.
    - Rekomendasi rule-based (`SUP-02`), ajukan lamaran internal hingga **konfirmasi berhasil mengirim lamaran** (tampilkan ID referensi lamaran & kontak tindak lanjut di luar web; kartu berubah menjadi `Sudah Dilamar`; cegah duplikat), redirect eksternal (catat `Klik Redirect Eksternal`), serta tombol **Laporkan Lowongan Bermasalah**.
  - **Perusahaan:** Registrasi + verifikasi email, login, ajukan verifikasi legalitas (**wajib NIB OSS + NPWP Perusahaan + data/kontak PIC resmi**), profil, tambah/kelola lowongan (wajib `Terverifikasi`; internal/eksternal; wajib cantumkan info kontak tindak lanjut untuk proses di luar web), lihat daftar pelamar & unduh CV/Profil Kandidat, ubah status internal (`Dilanjutkan` / `Tidak Dilanjutkan` memakai **Unified Gap Taxonomy**, tanpa notifikasi status ke pelamar), serta isi **Rekap Agregat Terstruktur** pada lowongan eksternal (total pelamar, dilanjutkan, tidak dilanjutkan per kategori alasan gap + tag skill kurang, dengan pengingat saat menutup/mengarsipkan lowongan).
  - **Admin Disnakertrans:** Login, dashboard ringkasan & antrean, verifikasi perusahaan (`Setujui` / `Perlu Perbaikan` / `Tolak`, anti self-approval), kelola/cek data pencari kerja, moderasi lowongan & tindak lanjut laporan loker bermasalah, impor Excel/CSV asinkron dengan template standar AK-1 & pemetaan 17 Kab/Kota Sultra, audit kualitas data/duplikat, monitoring integrasi, statistik & ekspor PDF/Excel (memisahkan sumber `Internal`, `Klik & Pre-Redirect Gap Otomatis`, dan `Rekap Eksternal Perusahaan`, plus analisis gabungan *skill gap* per Kab/Kota & sektor).
  - **Super Admin:** Login, manajemen akun admin (buat, ubah, nonaktifkan), RBAC, audit log, konfigurasi sistem terbatas, monitoring status sistem.
- **Explicit Non-Goals (Do Not Build di MVP):**
  - **Pantau status lamaran / progres seleksi di role Pencari Kerja (`ACT-JS07`)** dan notifikasi status seleksi ke pelamar.
  - **Penerbitan resmi Kartu Kuning AK-1 digital bernomor dinas** (kecuali impor/rekonsiliasi data AK-1 via CSV/Excel oleh Admin Disnakertrans).
  - **Integrasi langsung API Dukcapil, API SIAPkerja/Glints/LinkedIn, WhatsApp Business API / SMS OTP, Google Maps API, dan AI/NLP parsing isi CV.**
  - **Penyimpanan permanen foto KTP** pasca-verifikasi NIK.
- **Fast-Follow (Phase 2+):**
  - Integrasi resmi API Dukcapil (`SUP-01` penuh), sinkronisasi SIAPkerja/KarirHub, penerbitan/integrasi AK-1 online provinsi, modul Job Fair & pelatihan vokasi (mengadopsi *KarirJakarta*/*Etam Kerja*), notifikasi WhatsApp, dan Maps API.

## 4. Core User Journeys & Recovery Flows
1. **Pencari Kerja (Happy Path):** Buka portal publik dan cari/filter lowongan tanpa login; lihat detail; daftar/login dengan email + password (OTP saat daftar/reset) dan persetujuan privasi; **verifikasi KTP dahulu** (OCR NIK 16 digit, koreksi manual jika perlu, prefix 74 atau domisili Sultra, foto dihapus setelah selesai/batal); setelah berhasil, **lengkapi profil** (Profil SAMUDRA atau opsional hingga 3 CV PDF, masing-masing maksimal 2 MB); lanjutkan lamaran:
   - *Internal SAMUDRA:* pilih CV PDF atau Profil SAMUDRA, tinjau ringkasan, kirim → tampil **konfirmasi berhasil mengirim lamaran** beserta ID referensi dan informasi tindak lanjut di luar website. **Selesai.**
   - *Eksternal:* sistem mencatat `Klik Redirect Eksternal` sekaligus menghitung **Pre-Redirect Profile Gap** (perbandingan terstruktur profil pelamar login vs syarat lowongan eksternal) sebagai indikator kesenjangan awal, lalu mengarahkan ke URL sumber lowongan.
2. **Perusahaan (Happy Path):** Daftar & verifikasi email → Login → Lengkapi profil & unggah dokumen legalitas (NIB/NPWP/PIC) → Setelah disetujui Admin Disnakertrans (`Terverifikasi`), buat & publikasikan lowongan (Internal/Eksternal, cantumkan kanal kontak tindak lanjut) → Untuk lowongan internal: lihat pelamar, unduh CV/Profil Kandidat, tandai `Dilanjutkan` atau `Tidak Dilanjutkan` (memilih kategori alasan dari **Unified Gap Taxonomy** + tag skill kurang) → Untuk lowongan eksternal: isi **Rekap Agregat Terstruktur** (total pelamar, dilanjutkan, tidak dilanjutkan per kategori alasan gap; disertai pengingat ringan saat menutup/mengarsipkan lowongan).
3. **Admin Disnakertrans & Super Admin:** Admin verifikasi perusahaan (anti self-approval), moderasi lowongan & laporan penyalahgunaan, impor CSV/Excel AK-1 sesuai template 17 Kab/Kota Sultra, cek kualitas data, ekspor laporan PDF/Excel terpisah (internal vs eksternal). Super Admin kelola akun admin, RBAC, audit log, dan monitoring.
4. **Error & Recovery Flows:**
   - *OCR gagal/buram atau NIK salah digit:* tampilkan form koreksi manual NIK 16 digit dengan validasi format Kemendagri (kode wilayah + tanggal lahir) sebelum submit; batalkan & hapus foto KTP sementara jika gagal/dibatalkan.
   - *Perusahaan belum terverifikasi:* blokir publikasi, tampilkan status & catatan Admin, arahkan ke unggah ulang dokumen.
   - *Lowongan ditutup / sudah dilamar / file CV >2 MB atau non-PDF:* tolak aksi dengan pesan spesifik sambil menjaga input form tetap utuh.
   - *Laporan lowongan fiktif/pungli:* user dapat mengirim laporan dengan alasan terstruktur; Admin dapat menonaktifkan lowongan secara instan dengan audit trail.

## 5. Functional Requirements (`REQ-XX` → `AC-XX`)
| ID | Priority | Requirement (What, not how) | Linked AC | Verification |
| --- | --- | --- | --- | --- |
| REQ-01 | `P0` | Pencari Kerja dapat mendaftar (dengan persetujuan UU PDP), login via Email + password (OTP Email Resend saat daftar/reset), dan reset password via OTP Email. | `AC-01`, `AC-02` | Integration test + E2E auth |
| REQ-02 | `P0` | Sistem menyediakan OCR lokal baca NIK 16 digit dari foto KTP (validasi struktur NIK Kemendagri & fallback koreksi manual), cek prefix NIK `74` (`7401`-`7415`, `7471`, `7472`) atau domisili Sultra sebagai syarat sebelum melengkapi profil dan melamar pertama kali, simpan NIK terenkripsi/hash, dan hapus foto KTP pasca-verifikasi. | `AC-03`, `AC-06` | OCR worker test + format validator + storage cleanup check |
| REQ-03 | `P0` | Pencari Kerja dapat mengelola profil terstruktur (No. HP, pendidikan, pengalaman, keterampilan, preferensi, status kerja) dan opsional maks. 3 CV PDF (≤2 MB/file) di storage privat, dengan Profil SAMUDRA otomatis siap dilihat/diunduh Perusahaan saat melamar. | `AC-04` | API test + E2E upload & profile CV fallback test |
| REQ-04 | `P0` | Publik & Pencari Kerja dapat mencari/memfilter lowongan aktif tanpa wajib login (17 Kab/Kota Sultra sebagai prioritas + seluruh Indonesia, sektor, pendidikan, disabilitas/fresh graduate, badge terverifikasi) serta melihat rekomendasi `SUP-02` saat login. | `AC-05` | SSR/API filter & scoring test + E2E |
| REQ-05 | `P0` | Pencari Kerja dapat melamar lowongan internal hingga konfirmasi **berhasil mengirim lamaran** (ID referensi + info tindak lanjut di luar web; tanpa pantau status seleksi; cegah duplikat; tolak lowongan ditutup), diarahkan keluar pada lowongan eksternal (mencatat klik redirect + **Pre-Redirect Profile Gap** otomatis bagi user login), serta melaporkan lowongan bermasalah. | `AC-06`, `AC-07` | E2E apply/redirect/report flow + gap snapshot test |
| REQ-06 | `P0` | Perusahaan dapat mendaftar (verifikasi email), login, dan mengelola profil perusahaan. | `AC-08` | Integration test + E2E |
| REQ-07 | `P0` | Perusahaan dapat mengajukan dokumen legalitas wajib (**NIB OSS + NPWP Perusahaan + data/kontak PIC resmi**) ke Admin Disnakertrans dan melihat status (`Menunggu`, `Perlu Perbaikan`, `Terverifikasi`, `Ditolak`). | `AC-09` | State transition test + E2E |
| REQ-08 | `P0` | Hanya perusahaan `Terverifikasi` yang dapat membuat/mempublikasikan lowongan (Internal/Eksternal) serta mengedit/menutup/mengarsipkan lowongan miliknya sendiri. | `AC-10`, `AC-11` | RBAC & business rule test + E2E |
| REQ-09 | `P0` | Pada lowongan internal, Perusahaan dapat melihat daftar pelamar, unduh CV PDF atau Profil SAMUDRA kandidat miliknya sendiri, serta menandai `Dilanjutkan` / `Tidak Dilanjutkan` memakai **Unified Gap Taxonomy** (tanpa notifikasi ke pelamar). Pada lowongan eksternal, Perusahaan dapat mengisi **Rekap Agregat Terstruktur** (pelamar, dilanjutkan, tidak dilanjutkan per kategori alasan gap + tag skill kurang) dengan pengingat saat tutup/arsip lowongan. | `AC-12`, `AC-13` | Cross-tenant isolation test + E2E recap & reminder |
| REQ-10 | `P0` | Admin Disnakertrans dapat login dan melihat dashboard ringkasan statistik serta antrean tindak lanjut (verifikasi perusahaan, moderasi, laporan loker). | `AC-14` | RBAC test + E2E |
| REQ-11 | `P0` | Admin Disnakertrans dapat memverifikasi perusahaan (anti self-approval) serta memoderasi lowongan dan menindak laporan penyalahgunaan beserta riwayatnya. | `AC-09`, `AC-15` | API & audit trail test |
| REQ-12 | `P1` | Admin Disnakertrans dapat mencari data pencari kerja, meninjau kualitas data & duplikat, serta memantau status sumber integrasi. | `AC-16` | API & E2E admin data tools |
| REQ-13 | `P1` | Admin Disnakertrans dapat mengunduh template standar & mengimpor data eksternal/AK-1 (Excel/CSV) secara asinkron dengan validasi wilayah/format dan laporan baris berhasil/gagal. | `AC-17` | Worker integration test |
| REQ-14 | `P1` | Admin Disnakertrans dapat memfilter statistik per periode & Kab/Kota Sultra dan mengekspor laporan PDF/Excel yang memisahkan sumber (`Internal`, `Klik & Pre-Redirect Gap Otomatis`, `Rekap Eksternal Perusahaan`) serta menyajikan telaah gabungan *skill gap* (alasan `Tidak Dilanjutkan` & skill kurang). | `AC-18` | Export & gap aggregation integration test |
| REQ-15 | `P0` | Super Admin dapat membuat, mengubah, menonaktifkan akun Admin Disnakertrans serta mengatur role dan hak aksesnya. | `AC-19` | RBAC & session revocation test |
| REQ-16 | `P1` | Super Admin dapat melihat/memfilter audit log, mengubah konfigurasi sistem terbatas, dan memantau kesehatan sistem. | `AC-20` | Audit log & monitoring test |
| REQ-17 | `P0` | Sistem menegakkan autentikasi, RBAC 4 role di backend, Turnstile, rate limiting, enkripsi NIK, pembersihan foto KTP, dan private file access. | `AC-01`, `AC-03`, `AC-12`, `AC-19` | Security & negative RBAC suite |

## 6. Non-Functional Guardrails (Invariants)
- **Arsitektur & Stack:** `Next.js + TypeScript + Tailwind CSS` (FE); `NestJS + TypeScript` modular monolith (BE); `PostgreSQL`; `Redis`; Private File Storage; `Resend` (Email); `Cloudflare Turnstile`; worker OCR lokal (`Tesseract`/`PaddleOCR` diisolasi via queue); `Docker Compose + Nginx`.
- **Aksesibilitas & Low-Bandwidth:** Desain mobile-first (`375px` & `1440px`), halaman pencarian publik ringan/SSR tanpa login, kontras WCAG AA, bahasa Indonesia yang lugas bagi pencari kerja daerah.
- **Performa & Kapasitas:** Acuan 10.000-25.000 akun; target load test MVP **50 / 100 / 200 pengguna simultan** (stress test 300-500), pagination, index terukur (`EXPLAIN ANALYZE`), worker asinkron untuk OCR, impor CSV/Excel, dan email.
- **Keamanan & UU PDP:** Persetujuan pemrosesan data pribadi eksplisit; NIK terenkripsi + hash unik; **foto KTP otomatis dihapus setelah verifikasi NIK** (dan auto-purge file yatim); RBAC ketat (anti-IDOR); private download untuk CV/legalitas; 0 isu kritis/tinggi sebelum Go-Live; backup & uji restore wajib lulus.

## 7. Risks, Dependencies & Open Questions
- **Dependencies / Risks:** Subdomain `.go.id` Diskominfo, upgrade kuota Resend Pro untuk aktivasi massal, alokasi CPU/RAM worker OCR lokal di VPS 4 vCPU / 16 GB RAM, serta kejelasan kebijakan internal Disnakertrans soal dokumen wajib legalitas perusahaan (NIB/NPWP).
- **Open Questions:** *(Seluruh blocker & klarifikasi Gate 1 telah terjawab; tidak ada Open Question tersisa.)*

## 8. Decision Log
| Date | Decision | Rejected Alternatives | Rationale |
| --- | --- | --- | --- |
| 2026-12-13 | Menghapus `ACT-JS07` (pantau progres seleksi) di role Pencari Kerja; alur berhenti di konfirmasi lamaran terkirim atau redirect eksternal. | Pelacakan status 5 tahap di sisi Pencari Kerja. | Tindak lanjut seleksi terjadi di luar website. |
| 2026-12-13 | Triase Perusahaan pada lowongan internal memakai `Dilanjutkan` / `Tidak Dilanjutkan` tanpa notifikasi status ke pelamar; lowongan eksternal memakai `Klik Redirect` + rekap opsional. | Menyamakan klik redirect dengan lamaran terkirim atau menghapus pencatatan triase. | Menjaga keakuratan pelaporan Disnakertrans. |
| 2026-12-13 | Auth/OTP Pencari Kerja pakai Email + Resend; OCR lokal baca NIK 16 digit (+ fallback manual & validasi struktur NIK Kemendagri `74.01`-`74.72` / domisili Sultra), foto KTP dihapus pasca-verifikasi. | OTP WA/SMS atau menyimpan foto KTP permanen. | Hemat biaya & patuh prinsip minimisasi data UU PDP. |
| 2026-12-13 | Mengadopsi praktik baik `Etam Kerja` & `KarirJakarta`: browsing lowongan publik tanpa login, Profil SAMUDRA sebagai alternatif CV PDF, badge `Terverifikasi Disnakertrans`, serta fitur lapor loker bermasalah. | Mewajibkan login untuk melihat lowongan atau wajib unggah PDF saja. | Mengakomodasi 59,52% pekerja informal Sultra dan mencegah loker fiktif/calo. |
| 2026-12-13 | *(Digantikan oleh koreksi urutan 2026-12-13 di bawah: onboarding menjadi daftar/login → verifikasi KTP berhasil → lengkapi profil → lamaran).* Verifikasi perusahaan mewajibkan NIB + NPWP + PIC resmi; triase `Tidak Dilanjutkan` menyediakan kategori alasan opsional internal untuk analitik *skill gap*. | Dokumen legalitas bebas atau tanpa alasan triase. | Mencegah lowongan fiktif dan memberi data evaluasi pelatihan/skill gap bagi Disnakertrans tanpa mengirim notifikasi ke pelamar. |
| 2026-12-13 | Mengunci **Unified Gap Taxonomy**, **Rekap Agregat Terstruktur** lowongan eksternal (+ pengingat tutup/arsip), dan **Pre-Redirect Profile Gap** otomatis untuk laporan *skill gap* Disnakertrans (`Gate 1 Approved`). | Hanya mencatat jumlah total pelamar/diterima di eksternal tanpa alasan gap. | Memungkinkan Disnakertrans menelaah kesenjangan kompetensi pelamar vs syarat perusahaan lintas lowongan internal maupun eksternal tanpa membebani HR mengunggah data individu pelamar luar. |

- **Klarifikasi auth disetujui 2026-12-13:** user memilih login Email + password; OTP Email hanya saat daftar/reset, sesuai AC-01/02.

- **Koreksi urutan disetujui 2026-12-13:** daftar/login -> verifikasi KTP berhasil -> lengkapi profil -> lamaran. Urutan ini menggantikan profil sebelum verifikasi KTP.

## 9. Status pelaksanaan (sinkronisasi 2026-12-14)
- Gate 1 Rev v4 dan seluruh REQ/AC tetap berlaku; pembaruan ini hanya menyelaraskan catatan pelaksanaan.
- DESIGN v2.4 merujuk katalog Figma 18 bagian dan `05 · Web Elements Kit` (`18:7`, Grup 1 s.d. Grup 8 lengkap untuk seluruh 15 layar `S-01` s.d. `S-15` tanpa template halaman penuh) yang mengombinasikan pola UX/UI `Indeed.com`, `Wellfound.com`, dan `Welcome to the Jungle` (audit Anti-Slop, label template netral pada header/footer, 0 emoticon, 0 strip panjang); logo/app icon resmi belum terverifikasi. Gate 2 belum disetujui dan UNITS belum disusun. Implementasi aplikasi belum dimulai.
- Tracker `changes/actor-flow-v4/tasks.md` mencatat FLOW-02 done dengan bukti historis koreksi KTP sebelum profil; FLOW-01 masih in-progress. Selesaikan revisi flow sesuai keputusan user sebelum melanjutkan Units/desain aplikasi.
- Pemeriksaan lokal pada pembaruan SDD bukan verifikasi ulang FigJam, sumber statistik, atau kepatuhan hukum. Referensi dan bukti historis tetap dipertahankan.
