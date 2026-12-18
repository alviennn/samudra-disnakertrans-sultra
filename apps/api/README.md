# `@samudera/api` (Backend)

Backend **NestJS + TypeScript** (modular monolith) dengan **PostgreSQL** dan **Redis**.

## Modul Domain (`src/modules/`)
- `auth/`: Daftar, OTP Email (Resend), login Email + password, reset password, RBAC 4 peran, Cloudflare Turnstile.
- `ktp-ocr/`: Worker OCR NIK 16 digit lokal + validasi wilayah Sultra (foto KTP dihapus otomatis pasca-verifikasi).
- `profiles/`: Profil CV SAMUDRA & unggah CV PDF privat (maks 3 file).
- `companies/`: Registrasi & verifikasi legalitas NIB (OSS), NPWP, PIC, dan sampul perusahaan.
- `jobs/`: Manajemen lowongan internal & eksternal (LinkedIn, Glints, SIAPkerja, Situs Perusahaan) cakupan nasional dengan prioritas Sultra.
- `applications/`: Lamaran internal (berhenti di ID Referensi, tanpa `ACT-JS07`) & triase HR (`Dilanjutkan` / `Tidak Dilanjutkan` + Unified Gap Taxonomy).
- `redirects/`: Pencatatan Klik Redirect Eksternal, Pre-Redirect Profile Gap, dan rekap agregat HR.
- `reports/`: Moderasi laporan lowongan bermasalah (`ACT-JS09`).
- `ak1-import/`: Impor AK-1 CSV/Excel asinkron via Redis queue.
- `analytics/`: Statistik & laporan Skill Gap 3 sumber terpisah untuk Disnakertrans.
- `admin/` & `audit/`: Antrean verifikasi, manajemen akun admin (anti self-approval), dan audit log immutable.
